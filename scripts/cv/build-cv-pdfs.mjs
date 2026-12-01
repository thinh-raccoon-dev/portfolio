import { execFileSync } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';
import { pathToFileURL } from 'node:url';

const CHROME_CANDIDATES = [
  'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe',
  'C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe',
  'C:\\Program Files\\Microsoft\\Edge\\Application\\msedge.exe',
];

const chromePath = CHROME_CANDIDATES.find((p) => fs.existsSync(p));
if (!chromePath) {
  console.error('No local Chrome/Edge binary found to render CV PDFs.');
  process.exit(1);
}

const outDir = path.resolve(process.cwd(), 'public/cv');
fs.mkdirSync(outDir, { recursive: true });

const JOBS = [
  {
    src: path.resolve(process.cwd(), 'scripts/cv/cv-en.html'),
    dest: path.join(outDir, 'Lai-Van-Thinh-CV-EN.pdf'),
  },
  {
    src: path.resolve(process.cwd(), 'scripts/cv/cv-vi.html'),
    dest: path.join(outDir, 'Lai-Van-Thinh-CV-VI.pdf'),
  },
];

for (const job of JOBS) {
  const fileUrl = pathToFileURL(job.src).href;
  execFileSync(
    chromePath,
    [
      '--headless=new',
      '--disable-gpu',
      '--no-pdf-header-footer',
      '--virtual-time-budget=6000',
      `--print-to-pdf=${job.dest}`,
      fileUrl,
    ],
    { stdio: 'pipe', timeout: 30_000 }
  );
  const size = fs.statSync(job.dest).size;
  console.log(`Built ${path.basename(job.dest)} (${Math.round(size / 1024)} KB)`);
}
