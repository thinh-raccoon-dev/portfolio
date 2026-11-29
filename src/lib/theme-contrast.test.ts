import { describe, it, expect } from 'vitest';
import fs from 'node:fs';
import path from 'node:path';

function hexToRgb(hex: string): [number, number, number] {
  const clean = hex.replace('#', '').trim();
  const num = parseInt(clean, 16);
  return [(num >> 16) & 255, (num >> 8) & 255, num & 255];
}

function relativeLuminance(hex: string): number {
  const [r, g, b] = hexToRgb(hex).map((c) => {
    const s = c / 255;
    return s <= 0.03928 ? s / 12.92 : Math.pow((s + 0.055) / 1.055, 2.4);
  });
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}

function contrastRatio(hexA: string, hexB: string): number {
  const l1 = relativeLuminance(hexA);
  const l2 = relativeLuminance(hexB);
  const lighter = Math.max(l1, l2);
  const darker = Math.min(l1, l2);
  return (lighter + 0.05) / (darker + 0.05);
}

function readLightToken(css: string, tokenName: string): string {
  const lightBlockMatch = css.match(/\[data-theme="light"\]\s*\{([\s\S]*?)\}/);
  expect(lightBlockMatch).not.toBeNull();
  const tokenMatch = lightBlockMatch![1].match(
    new RegExp(`${tokenName}:\\s*(#[0-9a-fA-F]{6})`)
  );
  expect(tokenMatch).not.toBeNull();
  return tokenMatch![1];
}

describe('Light mode WCAG 2.2 AA contrast tokens', () => {
  it('ensures Light Mode accent-primary and accent-live meet >= 4.5:1 contrast across surfaces', () => {
    const css = fs.readFileSync(path.resolve(process.cwd(), 'src/index.css'), 'utf8');
    const accentPrimary = readLightToken(css, '--accent-primary');
    const accentPrimaryInk = readLightToken(css, '--accent-primary-ink');
    const accentLive = readLightToken(css, '--accent-live');
    const bgBase = readLightToken(css, '--bg-base');
    const bgElevated = readLightToken(css, '--bg-elevated');

    expect(contrastRatio(accentPrimary, accentPrimaryInk)).toBeGreaterThanOrEqual(4.5);
    expect(contrastRatio(accentPrimary, bgBase)).toBeGreaterThanOrEqual(4.5);
    expect(contrastRatio(accentPrimary, bgElevated)).toBeGreaterThanOrEqual(4.5);
    expect(contrastRatio(accentLive, bgElevated)).toBeGreaterThanOrEqual(4.5);
  });
});
