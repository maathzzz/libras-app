import { isAuthError, isAuthRetryableFetchError } from '@supabase/supabase-js';

import { getSupabase } from '@/shared/api/supabase';

export type Credentials = {
  email: string;
  password: string;
};

export type AuthFailureReason =
  | 'invalidCredentials'
  | 'confirmationRequired'
  | 'emailInUse'
  | 'emailTaken'
  | 'sameEmail'
  | 'invalidCode'
  | 'weakPassword'
  | 'samePassword'
  | 'rateLimited'
  | 'offline'
  | 'operatorAccount'
  | 'unknown';

/** An expected Supabase Auth failure, already told apart so the screens can explain it. */
export class AuthFailure extends Error {
  constructor(readonly reason: AuthFailureReason) {
    super(reason);
    this.name = 'AuthFailure';
  }
}

// https://supabase.com/docs/guides/auth/debugging/error-codes
const reasonsByCode: Partial<Record<string, AuthFailureReason>> = {
  invalid_credentials: 'invalidCredentials',
  user_already_exists: 'emailInUse',
  email_exists: 'emailInUse',
  // Supabase answers a wrong code and an expired one alike.
  otp_expired: 'invalidCode',
  weak_password: 'weakPassword',
  same_password: 'samePassword',
  over_email_send_rate_limit: 'rateLimited',
  over_request_rate_limit: 'rateLimited',
};

function toFailure(error: unknown): AuthFailure {
  if (error instanceof AuthFailure) return error;
  // Without network fetch rejects with a TypeError, which Supabase wraps in a retryable error.
  if (isAuthRetryableFetchError(error) || error instanceof TypeError) {
    return new AuthFailure('offline');
  }
  if (isAuthError(error) && error.code)
    return new AuthFailure(reasonsByCode[error.code] ?? 'unknown');
  return new AuthFailure('unknown');
}

// Every call throws an AuthFailure, so callers handle a single error type.
async function run<T>(call: () => Promise<T>): Promise<T> {
  try {
    return await call();
  } catch (error) {
    throw toFailure(error);
  }
}

const auth = () => getSupabase().auth;

// CMS operators have their own accounts, marked with this role by the BFF. They are not
// learners, so the app does not let them in (the BFF refuses them too).
const OPERATOR_ROLE = 'admin';

export function signInWithPassword(credentials: Credentials): Promise<void> {
  return run(async () => {
    const { data, error } = await auth().signInWithPassword(credentials);
    if (error) throw error;
    if (data.user?.app_metadata.role === OPERATOR_ROLE) {
      await auth().signOut({ scope: 'local' });
      throw new AuthFailure('operatorAccount');
    }
  });
}

// The project does not ask for an e-mail confirmation (Confirm email is off in Supabase), so a
// new account comes with a session. Without one the setting was turned back on: the account
// exists but cannot be used until confirmed, which the app has no screen for.
export function signUpWithPassword(credentials: Credentials): Promise<void> {
  return run(async () => {
    const { data, error } = await auth().signUp(credentials);
    if (error) throw error;
    if (!data.session) throw new AuthFailure('confirmationRequired');
  });
}

// Supabase answers the same whether the e-mail has an account or not, so nobody can use the
// form to find out who is signed up.
export function requestPasswordReset(email: string): Promise<void> {
  return run(async () => {
    const { error } = await auth().resetPasswordForEmail(email);
    if (error) throw error;
  });
}

/** Checks the reset code. A valid one opens a session that can change the password. */
export function verifyResetCode(email: string, code: string): Promise<void> {
  return run(async () => {
    const { error } = await auth().verifyOtp({ email, token: code, type: 'recovery' });
    if (error) throw error;
  });
}

export function updatePassword(password: string): Promise<void> {
  return run(async () => {
    const { error } = await auth().updateUser({ password });
    if (error) throw error;
  });
}

/** The e-mail of the signed-in account, read from the session on the device. */
export function getAccountEmail(): Promise<string | null> {
  return run(async () => {
    const { data, error } = await auth().getSession();
    if (error) throw error;
    return data.session?.user.email ?? null;
  });
}

// Supabase sends a code to the new address and, with "Secure email change" on, another one to
// the current address. The e-mail only changes once every code it sent was confirmed.
export function requestEmailChange(email: string): Promise<void> {
  return run(async () => {
    try {
      const { error } = await auth().updateUser({ email });
      if (error) throw error;
    } catch (error) {
      // Here the address belongs to someone else: there is no account to sign in to.
      const failure = toFailure(error);
      throw failure.reason === 'emailInUse' ? new AuthFailure('emailTaken') : failure;
    }
  });
}

export function resendEmailChange(newEmail: string): Promise<void> {
  return run(async () => {
    const { error } = await auth().resend({ type: 'email_change', email: newEmail });
    if (error) throw error;
  });
}

/** `waitingOtherCode`: the code was right, and the code sent to the other address is missing. */
export type EmailChangeOutcome = 'changed' | 'waitingOtherCode';

/** `email` is the address that received this code. */
export function verifyEmailChange(email: string, code: string): Promise<EmailChangeOutcome> {
  return run(async () => {
    const { data, error } = await auth().verifyOtp({ email, token: code, type: 'email_change' });
    if (error) throw error;
    // The first of two confirmations answers with neither a user nor a session.
    return data.user || data.session ? 'changed' : 'waitingOtherCode';
  });
}
