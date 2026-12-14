import { describe, it, expect } from 'vitest';
import { hexToRgbCsv } from './color';

describe('hexToRgbCsv', () => {
  it('converts 6-digit hex codes with or without # and whitespace', () => {
    expect(hexToRgbCsv('#FF9640')).toBe('255, 150, 64');
    expect(hexToRgbCsv(' #38BDF8 ')).toBe('56, 189, 248');
    expect(hexToRgbCsv('34D399')).toBe('52, 211, 153');
  });

  it('expands 3-digit shorthand hex codes cleanly', () => {
    expect(hexToRgbCsv('#abc')).toBe('170, 187, 204');
    expect(hexToRgbCsv('f08')).toBe('255, 0, 136');
  });

  it('falls back safely to warm amber RGB on invalid input', () => {
    expect(hexToRgbCsv('')).toBe('255, 150, 64');
    expect(hexToRgbCsv('#ZZZZZZ')).toBe('255, 150, 64');
    expect(hexToRgbCsv('#12345')).toBe('255, 150, 64');
  });
});
