import { execFileSync } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';

const CHROME_CANDIDATES = [
  'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe',
  'C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe',
  'C:\\Program Files\\Microsoft\\Edge\\Application\\msedge.exe',
];

const chromePath = CHROME_CANDIDATES.find((p) => fs.existsSync(p));
if (!chromePath) {
  console.error('No local Chrome/Edge binary found for screenshot capture.');
  process.exit(1);
}

const outDir = path.resolve(process.cwd(), 'public/images/projects');
fs.mkdirSync(outDir, { recursive: true });

const TARGETS = [
  { slug: 'alba-34', url: 'https://thinh-raccoon-dev.github.io/TheBuild/' },
  { slug: 'kobo', url: 'https://thinh-raccoon-dev.github.io/KOBO/' },
  { slug: 'dtst-passport', url: 'https://dongthapgo.com' },
  { slug: 'law-office', url: 'https://law-office-alpha.vercel.app/' },
  { slug: 'nailplus', url: 'https://nailplus.vercel.app/', webgl: true },
  { slug: 'kamigo', url: 'https://thinh-raccoon-dev.github.io/kamigo/' },
  { slug: 'gymday', url: 'https://gymday-alpha.vercel.app/' },
  { slug: 'prm393-studio', url: 'https://thinh-raccoon-dev.github.io/-nPRM393/' },
  { slug: 'dtst-landing', url: 'https://dtst-landing-page.vercel.app' },
  { slug: 'raccoon-phim', url: 'https://raccoon-phim-v1-0-0.vercel.app' },
  { slug: 'rimberio-coffee', url: 'https://thinh-raccoon-dev.github.io/RimberioCoffee/' },
];

for (const target of TARGETS) {
  const dest = path.join(outDir, `${target.slug}.png`);
  console.log(`Capturing ${target.slug} from ${target.url}...`);
  try {
    const args = target.webgl
      ? [
          '--headless=new',
          '--enable-webgl',
          '--use-gl=angle',
          '--use-angle=swiftshader',
          '--enable-unsafe-swiftshader',
          '--ignore-gpu-blocklist',
          '--hide-scrollbars',
          '--window-size=1440,900',
          '--virtual-time-budget=12000',
          `--screenshot=${dest}`,
          target.url,
        ]
      : [
          '--headless=new',
          '--disable-gpu',
          '--hide-scrollbars',
          '--window-size=1440,900',
          '--virtual-time-budget=9000',
          `--screenshot=${dest}`,
          target.url,
        ];
    execFileSync(chromePath, args, { stdio: 'pipe', timeout: 60_000 });
    const size = fs.existsSync(dest) ? fs.statSync(dest).size : 0;
    console.log(`  OK: ${target.slug}.png (${Math.round(size / 1024)} KB)`);
  } catch (err) {
    console.error(`  FAILED ${target.slug}:`, err instanceof Error ? err.message : err);
  }
}
