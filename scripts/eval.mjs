// Runs the portfolio agent's retrieval eval and fails when accuracy falls below the bar.
import { build } from 'esbuild';
import { mkdtempSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { pathToFileURL } from 'node:url';

const dir = mkdtempSync(join(tmpdir(), 'agent-eval-'));
const out = join(dir, 'eval.mjs');
try {
  await build({ entryPoints: ['src/lib/eval.ts'], bundle: true, platform: 'node', format: 'esm', outfile: out, logLevel: 'warning' });
  const { runEval, PASS_BAR } = await import(pathToFileURL(out).href);
  const r = runEval();
  for (const f of r.failures) console.log(`  FAIL  "${f.q}"  expected ${f.expect ?? 'decline'}, got ${f.got ?? 'decline'}`);
  console.log(`Agent eval: ${r.passed}/${r.total} (${(r.accuracy * 100).toFixed(1)}%), bar ${PASS_BAR * 100}%`);
  if (r.accuracy < PASS_BAR) process.exitCode = 1;
} finally {
  rmSync(dir, { recursive: true, force: true });
}
