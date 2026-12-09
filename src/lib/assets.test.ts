import { describe, it, expect } from 'vitest';
import fs from 'node:fs';
import path from 'node:path';
import { assetUrl, PROJECT_SCREENSHOT_SLUGS } from './assets';

describe('assetUrl and public media manifest', () => {
  it('resolves relative paths cleanly for both root and GitHub Pages subpaths', () => {
    expect(assetUrl('images/raccoon-portrait.jpg', '/')).toBe('/images/raccoon-portrait.jpg');
    expect(assetUrl('/images/raccoon-portrait.jpg', './')).toBe('./images/raccoon-portrait.jpg');
    expect(assetUrl('images/projects/alba-34.png', '/Portfolio/')).toBe('/Portfolio/images/projects/alba-34.png');
    expect(assetUrl('/images/projects/kobo.png', '/Portfolio')).toBe('/Portfolio/images/projects/kobo.png');
  });

  it('has portrait and all 10 live project screenshots present on disk', () => {
    const publicDir = path.resolve(process.cwd(), 'public');
    expect(fs.existsSync(path.join(publicDir, 'images/raccoon-portrait.jpg'))).toBe(true);
    expect(PROJECT_SCREENSHOT_SLUGS).toHaveLength(10);
    for (const slug of PROJECT_SCREENSHOT_SLUGS) {
      const filePath = path.join(publicDir, `images/projects/${slug}.png`);
      expect(fs.existsSync(filePath)).toBe(true);
      expect(fs.statSync(filePath).size).toBeGreaterThan(10_000);
    }
    for (const cvFile of ['cv/Lai-Van-Thinh-CV-EN.pdf', 'cv/Lai-Van-Thinh-CV-VI.pdf']) {
      const filePath = path.join(publicDir, cvFile);
      expect(fs.existsSync(filePath)).toBe(true);
      expect(fs.statSync(filePath).size).toBeGreaterThan(20_000);
    }
  });
});
