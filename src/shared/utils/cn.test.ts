import { expect, test } from 'vitest';
import { cn } from './cn';

test('merges tailwind classes correctly', () => {
  expect(cn('px-2 py-1', 'p-4')).toBe('p-4');
});
