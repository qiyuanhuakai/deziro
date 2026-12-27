// Run in the website checkout. No JavaScript is loaded from products.js.
import {spawnSync} from 'node:child_process';
import {readFile,lstat} from 'node:fs/promises';
import {join} from 'node:path';
import {confirmCanvas} from './canvas-downloads.mjs';

const [out = '_site', ...flags] = process.argv.slice(2);
const exists = async path => lstat(path).then(() => true, e => {
  if (e.code === 'ENOENT') return false;
  throw e;
});
if (flags.includes('--static-only')) {
  // Bootstrap of a marketing-only site. No feed is read, evaluated or copied.
  const registry = JSON.parse(await readFile('update-products.json','utf8'));
  if (flags.length !== 1 || !Array.isArray(registry.products) || !registry.products.length ||
      registry.schema !== 1 || !registry.products.every(p => p.state === 'pending') ||
      await exists('updates') || await exists(join(out,'updates'))) {
    console.error('Static-only build refused. Use the pinned dz verifier.');
    process.exitCode = 3;
  } else {
    console.log('Marketing only. No update catalogs requested or staged.');
  }
} else {
  const dz = process.env.DZ_BIN || 'dz';
  const args = ['verify', '--workspace', '.', '--out', out, '--profile', 'release', ...flags];
  const result = spawnSync(dz, args, {stdio: 'inherit', windowsHide: true});
  if (result.error) {
    console.error('Cannot run the pinned dz verifier. Check DZ_BIN.');
    process.exitCode = 3;
  } else {
    process.exitCode = result.status ?? 3;
    if (result.status === 0) {
      const pos = flags.indexOf('--report');
      if (pos < 0 || !flags[pos + 1]) throw new Error('Expected a fresh dz release report');
      await confirmCanvas(out, flags[pos + 1]);
    }
  }
}
