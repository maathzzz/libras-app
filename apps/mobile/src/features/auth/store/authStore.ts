import { create } from 'zustand';

import { endSession, hasSavedSession, onSessionEnded } from '@/shared/api/session';

import * as authApi from '../api/authApi';
import { AuthFailure, type Credentials } from '../api/authApi';
import { authErrorMessage } from '../messages';

// `restoring` lasts only while the saved session is read at startup; the splash covers it.
export type AuthStatus = 'restoring' | 'signedOut' | 'signedIn';

/** Which code the e-mail change waits for: the new address's, then maybe the current one's. */
export type EmailChangeStep = 'newCode' | 'currentCode' | 'done';

const sameAddress = (a: string, b: string) => a.trim().toLowerCase() === b.trim().toLowerCase();

type AuthState = {
  status: AuthStatus;
  submitting: boolean;
  error: string | null;
  /** E-mail waiting for the password reset code. */
  resetEmail: string | null;
  /** The reset code was accepted: the session it opened only serves to set the new password. */
  resetVerified: boolean;
  /** E-mail of the signed-in account; null until loaded. */
  accountEmail: string | null;
  /** New e-mail waiting for its confirmation codes. */
  pendingEmail: string | null;
  emailChangeStep: EmailChangeStep;
  restore: () => Promise<void>;
  /** Resolves to false when the learner could not sign in. */
  signIn: (credentials: Credentials) => Promise<boolean>;
  /**
   * `onAccountCreated` runs before the app switches to the signed-in screens, so the
   * onboarding choices reach the profile before the home asks for it. Resolves to false when
   * the account was not created or did not open a session.
   */
  signUp: (credentials: Credentials, onAccountCreated?: () => Promise<unknown>) => Promise<boolean>;
  requestPasswordReset: (email: string) => Promise<boolean>;
  resendResetCode: () => Promise<boolean>;
  verifyResetCode: (code: string) => Promise<boolean>;
  setNewPassword: (password: string) => Promise<boolean>;
  /** Ends the session a reset code opened when the learner leaves without a new password. */
  cancelPasswordReset: () => Promise<void>;
  loadAccountEmail: () => Promise<void>;
  /** Signed in: sends the reset code to the account's e-mail, as "Esqueci minha senha" does. */
  startPasswordChange: () => Promise<boolean>;
  /** Signed in: saves the new password after the code was accepted. */
  changePassword: (password: string) => Promise<boolean>;
  /** Signed in: leaving the password change keeps the session, unlike cancelPasswordReset. */
  cancelPasswordChange: () => void;
  requestEmailChange: (email: string) => Promise<boolean>;
  resendEmailChange: () => Promise<boolean>;
  /** Checks the code of the current step; emailChangeStep says what comes next. */
  verifyEmailChangeCode: (code: string) => Promise<boolean>;
  signOut: () => Promise<void>;
  clearError: () => void;
};

let watchingSession = false;

export const useAuthStore = create<AuthState>()((set, get) => {
  // Runs an auth call under the shared busy flag and turns its failure into the message on
  // screen. Resolves to false when it failed (or another call was still running).
  const attempt = async (call: () => Promise<void>): Promise<boolean> => {
    if (get().submitting) return false;
    set({ submitting: true, error: null });

    try {
      await call();
      return true;
    } catch (error) {
      set({ error: authErrorMessage(error) });
      return false;
    } finally {
      set({ submitting: false });
    }
  };

  return {
    status: 'restoring',
    submitting: false,
    error: null,
    resetEmail: null,
    resetVerified: false,
    accountEmail: null,
    pendingEmail: null,
    emailChangeStep: 'newCode',

    restore: async () => {
      try {
        // A session can also end outside the store, e.g. when the API client cannot renew it.
        if (!watchingSession) {
          onSessionEnded(() =>
            set({
              status: 'signedOut',
              resetVerified: false,
              accountEmail: null,
              pendingEmail: null,
            }),
          );
          watchingSession = true;
        }
        set({ status: (await hasSavedSession()) ? 'signedIn' : 'signedOut' });
      } catch {
        set({ status: 'signedOut' });
      }
    },

    signIn: (credentials) =>
      attempt(async () => {
        await authApi.signInWithPassword(credentials);
        set({ status: 'signedIn' });
      }),

    signUp: (credentials, onAccountCreated) =>
      attempt(async () => {
        await authApi.signUpWithPassword(credentials);
        // The account already exists at this point: if the choices fail to save, the learner
        // still gets in, with the default goal, and can change it in the settings.
        await onAccountCreated?.().catch(() => undefined);
        set({ status: 'signedIn' });
      }),

    requestPasswordReset: (email) =>
      attempt(async () => {
        await authApi.requestPasswordReset(email);
        set({ resetEmail: email, resetVerified: false });
      }),

    resendResetCode: () =>
      attempt(async () => {
        const email = get().resetEmail;
        if (!email) throw new AuthFailure('unknown');
        await authApi.requestPasswordReset(email);
      }),

    // The session opened by the code is not a sign-in yet: the auth screens stay until the
    // new password is saved.
    verifyResetCode: (code) =>
      attempt(async () => {
        const email = get().resetEmail;
        if (!email) throw new AuthFailure('unknown');
        await authApi.verifyResetCode(email, code);
        set({ resetVerified: true });
      }),

    setNewPassword: (password) =>
      attempt(async () => {
        await authApi.updatePassword(password);
        set({ status: 'signedIn', resetEmail: null, resetVerified: false });
      }),

    cancelPasswordReset: async () => {
      if (!get().resetVerified) return;
      set({ resetVerified: false });
      await endSession().catch(() => undefined);
    },

    loadAccountEmail: async () => {
      try {
        set({ accountEmail: await authApi.getAccountEmail() });
      } catch {
        // The screen keeps the last e-mail it showed, or none.
      }
    },

    startPasswordChange: () =>
      attempt(async () => {
        const email = get().accountEmail ?? (await authApi.getAccountEmail());
        if (!email) throw new AuthFailure('unknown');
        await authApi.requestPasswordReset(email);
        set({ resetEmail: email, resetVerified: false });
      }),

    // The code opened a new session for the same account, so the learner stays signed in.
    changePassword: (password) =>
      attempt(async () => {
        await authApi.updatePassword(password);
        set({ resetEmail: null, resetVerified: false });
      }),

    cancelPasswordChange: () => set({ resetEmail: null, resetVerified: false }),

    requestEmailChange: (email) =>
      attempt(async () => {
        const current = get().accountEmail ?? (await authApi.getAccountEmail());
        if (current && sameAddress(current, email)) throw new AuthFailure('sameEmail');
        await authApi.requestEmailChange(email);
        set({ accountEmail: current, pendingEmail: email, emailChangeStep: 'newCode' });
      }),

    resendEmailChange: () =>
      attempt(async () => {
        const email = get().pendingEmail;
        if (!email) throw new AuthFailure('unknown');
        await authApi.resendEmailChange(email);
      }),

    verifyEmailChangeCode: (code) =>
      attempt(async () => {
        const { pendingEmail, accountEmail, emailChangeStep } = get();
        const email = emailChangeStep === 'newCode' ? pendingEmail : accountEmail;
        if (!pendingEmail || !email) throw new AuthFailure('unknown');
        const outcome = await authApi.verifyEmailChange(email, code);
        if (outcome === 'waitingOtherCode') {
          set({ emailChangeStep: 'currentCode' });
          return;
        }
        set({ accountEmail: pendingEmail, pendingEmail: null, emailChangeStep: 'done' });
      }),

    signOut: async () => {
      // Supabase forgets the session on the device even when the network call fails.
      await endSession().catch(() => undefined);
      set({ status: 'signedOut', error: null, accountEmail: null, pendingEmail: null });
    },

    clearError: () => set({ error: null }),
  };
});
