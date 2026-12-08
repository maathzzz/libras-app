import { render, screen } from '@testing-library/react-native';

import { setSignsMirrored } from '@/shared/lib/signMirror';
import { storage } from '@/shared/lib/storage';

import { SignImage } from './SignImage';

const image = { url: 'https://cdn.example/a.png', alt: 'mão fechada' };

beforeEach(() => storage.clearAll());

test('shows the picture as it is by default', async () => {
  await render(<SignImage image={image} size={100} />);

  expect(JSON.stringify(screen.toJSON())).not.toContain('"scaleX":-1');
});

test('left-handed mode mirrors the picture', async () => {
  setSignsMirrored(true);
  await render(<SignImage image={image} size={100} />);

  // The flip lives on the picture's style; the alt text stays the same.
  expect(JSON.stringify(screen.toJSON())).toContain('"scaleX":-1');
});
