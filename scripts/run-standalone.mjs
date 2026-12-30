/**
 * Menjalankan build standalone lewat `app.js` (sama seperti Phusion Passenger).
 *
 * Contoh:
 *   npm run build
 *   npm run start:standalone                     # .next/standalone di port 3000 (atau PORT env)
 *   node scripts/run-standalone.mjs --release    # menjalankan release/cpanel/app.js
 */
import path from 'node:path';
import { spawn } from 'node:child_process';
import { fileURLToPath } from 'node:url';
import { syncStandaloneAssets } from './lib/standalone-assets.mjs';

const projectRoot = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const useRelease = process.argv.includes('--release');

let entryFile;
if (useRelease) {
  entryFile = path.join(projectRoot, 'release', 'cpanel', 'app.js');
} else {
  syncStandaloneAssets(projectRoot);
  entryFile = path.join(projectRoot, 'app.js');
}

const child = spawn(process.execPath, [entryFile], {
  cwd: projectRoot,
  stdio: 'inherit',
  env: {
    ...process.env,
    NODE_ENV: process.env.NODE_ENV || 'production',
    PORT: process.env.PORT || '3000',
    HOSTNAME: process.env.BIND_HOST || '0.0.0.0',
  },
});

child.on('exit', (code, signal) => {
  if (signal) {
    process.kill(process.pid, signal);
    return;
  }
  process.exit(code ?? 0);
});
