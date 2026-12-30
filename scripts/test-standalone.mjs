/**
 * Menguji paket standalone secara terisolasi lewat `app.js` lalu menjalankan
 * seluruh smoke test terhadap server yang hidup.
 *
 * Penggunaan:
 *   node scripts/test-standalone.mjs            # menguji .next/standalone lewat app.js root
 *   node scripts/test-standalone.mjs --release  # menguji release/cpanel secara mandiri
 */
import { spawn, spawnSync } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { syncStandaloneAssets } from './lib/standalone-assets.mjs';

const projectRoot = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const useRelease = process.argv.includes('--release');
const port = Number(process.env.TEST_PORT || 3199);
const baseUrl = `http://127.0.0.1:${port}`;

let cwd;
let entryFile;

if (useRelease) {
  // Jalankan dari release/cpanel tanpa mengakses file lain di luar folder itu.
  cwd = path.join(projectRoot, 'release', 'cpanel');
  entryFile = path.join(cwd, 'app.js');
  if (!fs.existsSync(entryFile)) {
    console.error('release/cpanel/app.js tidak ditemukan. Jalankan `npm run package:cpanel` dahulu.');
    process.exit(1);
  }
} else {
  syncStandaloneAssets(projectRoot);
  cwd = projectRoot;
  entryFile = path.join(projectRoot, 'app.js');
}

const server = spawn(process.execPath, [entryFile], {
  cwd,
  stdio: ['ignore', 'pipe', 'pipe'],
  env: {
    ...process.env,
    NODE_ENV: 'production',
    PORT: String(port),
    HOSTNAME: '0.0.0.0',
  },
});

let serverLog = '';
server.stdout.on('data', (chunk) => {
  serverLog += chunk.toString();
});
server.stderr.on('data', (chunk) => {
  serverLog += chunk.toString();
});

function stopServer() {
  return new Promise((resolve) => {
    if (server.exitCode !== null || server.signalCode !== null) {
      resolve();
      return;
    }
    server.once('exit', () => resolve());
    if (process.platform === 'win32') {
      spawnSync('taskkill', ['/pid', String(server.pid), '/T', '/F'], { stdio: 'ignore' });
    } else {
      try {
        server.kill('SIGTERM');
      } catch {
        // Sudah berhenti.
      }
    }
    setTimeout(() => {
      try {
        server.kill('SIGKILL');
      } catch {
        // Sudah berhenti.
      }
      resolve();
    }, 5000).unref();
  });
}

async function waitForReady(timeoutMs = 30000) {
  const deadline = Date.now() + timeoutMs;
  while (Date.now() < deadline) {
    if (server.exitCode !== null) {
      throw new Error(`Server berhenti prematur (exit ${server.exitCode}).\n${serverLog}`);
    }
    try {
      const res = await fetch(`${baseUrl}/api/health`);
      if (res.status === 200) return;
    } catch {
      // Server belum mendengarkan.
    }
    await new Promise((resolve) => setTimeout(resolve, 500));
  }
  throw new Error(`Server tidak siap dalam ${timeoutMs} ms.\nLog server:\n${serverLog}`);
}

let exitCode = 0;
try {
  await waitForReady();
  console.log(`[test-standalone] Server siap di ${baseUrl} (cwd: ${cwd})`);

  const result = spawnSync(process.execPath, [path.join(projectRoot, 'scripts', 'smoke.mjs'), baseUrl], {
    cwd: projectRoot,
    stdio: 'inherit',
    env: { ...process.env },
  });
  exitCode = result.status ?? 1;
} catch (error) {
  console.error(error instanceof Error ? error.message : error);
  exitCode = 1;
} finally {
  await stopServer();
}

process.exit(exitCode);
