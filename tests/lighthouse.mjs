// Four notes for a page, on a phone and on a computer: npm run lighthouse [-- /path/ ...]
// The site must be built and open: npm run build, then npm run preview.
import { spawnSync } from 'node:child_process';
import { mkdtempSync, readFileSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';

const base = process.env.BASE_URL ?? 'http://127.0.0.1:4321', least = 95;
const paths = process.argv.slice(2).filter((a) => a.startsWith('/')), dir = mkdtempSync(join(tmpdir(), 'lighthouse-'));
let low = false;
for (const path of paths.length ? paths : ['/', '/fr/', '/work/blaugrana/'])
  for (const kind of ['phone', 'computer']) {
    const file = join(dir, 'report.json');
    const run = spawnSync(process.execPath, ['node_modules/lighthouse/cli/index.js', base + path, '--quiet', '--output=json', `--output-path=${file}`, '--chrome-flags=--headless=new', ...(kind === 'computer' ? ['--preset=desktop'] : [])], { stdio: 'inherit' });
    if (run.status) process.exit(run.status);
    const r = JSON.parse(readFileSync(file, 'utf8')), notes = Object.values(r.categories).filter((c) => c.score !== null).map((c) => [c.title, Math.round(c.score * 100)]);
    const at = (id) => r.audits[id].displayValue;
    console.log(`${path} ${kind}: ${notes.map(([t, n]) => `${t} ${n}`).join(', ')}; LCP ${at('largest-contentful-paint')}, CLS ${at('cumulative-layout-shift')}, TBT ${at('total-blocking-time')}, ${at('total-byte-weight')}`);
    for (const a of Object.values(r.audits)) if (a.score !== null && a.score < 0.9 && !['informative', 'manual', 'notApplicable'].includes(a.scoreDisplayMode)) console.log(`   ${a.id}: ${a.displayValue ?? a.title}`);
    low ||= notes.some(([, n]) => n < least);
  }
rmSync(dir, { recursive: true, force: true });
if (low) { console.error(`A note is under ${least}.`); process.exit(1); }
