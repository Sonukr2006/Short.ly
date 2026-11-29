const BASE62_ALPHABET =
  '0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz';
const BASE = 62n;

export function encodeBase62(value: bigint): string {
  if (value < 0n) {
    throw new RangeError('Base62 cannot encode negative values');
  }

  if (value === 0n) {
    return BASE62_ALPHABET.charAt(0);
  }

  let encoded = '';
  let remaining = value;

  while (remaining > 0n) {
    const digit = Number(remaining % BASE);
    encoded = BASE62_ALPHABET.charAt(digit) + encoded;
    remaining /= BASE;
  }

  return encoded;
}

export function decodeBase62(value: string): bigint {
  if (value.length === 0) {
    throw new RangeError('Base62 value cannot be empty');
  }

  let decoded = 0n;

  for (const character of value) {
    const digit = BASE62_ALPHABET.indexOf(character);
    if (digit === -1) {
      throw new RangeError(`Invalid Base62 character: ${character}`);
    }

    decoded = decoded * BASE + BigInt(digit);
  }

  return decoded;
}
