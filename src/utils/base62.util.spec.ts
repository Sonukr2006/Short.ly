import { decodeBase62, encodeBase62 } from './base62.util.js';

describe('Base62', () => {
  it('round-trips zero, alphabet boundaries, and large BigInt values', () => {
    const values = [0n, 1n, 61n, 62n, 9_223_372_036_854_775_807n];

    for (const value of values) {
      expect(decodeBase62(encodeBase62(value))).toBe(value);
    }
  });
});
