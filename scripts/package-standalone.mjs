/**
 * Menyiapkan paket siap upload ke shared hosting cPanel (Phusion Passenger):
 *
 * - Menyalin public/ dan .next/static/ ke .next/standalone/
 * - Membuat folder staging `release/cpanel/` berisi server standalone +
 *   node_modules minimal + app.js (Passenger startup file)
 * - Menulis `public/deploy-version.json` berisi commit SHA agar bisa dicek via URL
 * - Menulis `tmp/restart.txt` berisi timestamp & SHA; perubahan file ini memicu
 *   Phusion Passenger melakukan restart aplikasi otomatis setelah upload FTP
 * - Membuat arsip `release/aranya-ubud-cpanel.tar.gz` untuk upload manual lewat
 *   cPanel File Manager (Extract)
 *
 * Jalankan setelah `npm run build`:
 *   node scripts/package-standalone.mjs
 */
import fs from 'node:fs';
import path from 'node:path';
import { execFileSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';
import { copyDir, syncStandaloneAssets } from './lib/standalone-assets.mjs';

const projectRoot = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const releaseDir = path.join(projectRoot, 'release');
const cpanelDir = path.join(releaseDir, 'cpanel');

function currentSha() {
  if (process.env.GITHUB_SHA) return process.env.GITHUB_SHA;
  try {
    return execFileSync('git', ['rev-parse', 'HEAD'], {
      cwd: projectRoot,
      encoding: 'utf8',
      stdio: ['ignore', 'pipe', 'ignore'],
    }).trim();
  } catch {
    return 'local-build';
  }
}

const sha = currentSha();
const shortSha = sha.slice(0, 12);
const builtAt = new Date().toISOString();

console.log('[package] Menyalin public/ dan .next/static ke .next/standalone ...');
const standaloneDir = syncStandaloneAssets(projectRoot);

// Bersihkan folder staging release/cpanel saja (jangan sentuh .next di luar release).
fs.rmSync(cpanelDir, { recursive: true, force: true });
fs.mkdirSync(cpanelDir, { recursive: true });

console.log('[package] Menyalin isi standalone ke release/cpanel ...');
copyDir(standaloneDir, cpanelDir);

// Entry point Phusion Passenger di root paket.
fs.copyFileSync(path.join(projectRoot, 'app.js'), path.join(cpanelDir, 'app.js'));

// Template referensi env di server (tanpa nilai rahasia).
const envExample = path.join(projectRoot, '.env.example');
if (fs.existsSync(envExample)) {
  fs.copyFileSync(envExample, path.join(cpanelDir, '.env.example'));
}

// Metadata versi deploy untuk verifikasi pasca-deploy (tanpa data sensitif).
const deployVersion = {
  name: 'aranya-ubud',
  sha,
  shortSha,
  builtAt,
  node: process.version,
};
fs.writeFileSync(
  path.join(cpanelDir, 'public', 'deploy-version.json'),
  JSON.stringify(deployVersion, null, 2) + '\n',
);
fs.writeFileSync(
  path.join(cpanelDir, 'deploy-version.json'),
  JSON.stringify(deployVersion, null, 2) + '\n',
);

// Passenger membaca tmp/restart.txt: setiap perubahan mtime memicu graceful restart.
// Isi file diubah tiap build supaya FTP-Deploy-Action ikut mengunggahnya.
const tmpDir = path.join(cpanelDir, 'tmp');
fs.mkdirSync(tmpDir, { recursive: true });
fs.writeFileSync(path.join(tmpDir, 'restart.txt'), `${sha} ${builtAt}\n`);

// Keamanan: jangan pernah bawa file .env berisi secret ke paket produksi.
// Secret runtime diisi lewat Environment Variables di cPanel (atau file .env
// yang dibuat manual di server, yang tidak pernah ditimpa saat deploy).
for (const envFile of ['.env', '.env.local', '.env.production', '.env.development', '.env.test']) {
  fs.rmSync(path.join(standaloneDir, envFile), { force: true });
  fs.rmSync(path.join(cpanelDir, envFile), { force: true });
}

// Pastikan file lock standalone build tidak ikut terbawa.
for (const lockFile of ['.next/standalone/BUILD_ID.lock', 'BUILD_ID.lock']) {
  fs.rmSync(path.join(cpanelDir, lockFile), { force: true });
}

// Arsip .tar.gz untuk upload manual via cPanel File Manager.
const archivePath = path.join(releaseDir, 'aranya-ubud-cpanel.tar.gz');
fs.rmSync(archivePath, { force: true });

try {
  execFileSync('tar', ['-czf', archivePath, '-C', cpanelDir, '.'], {
    stdio: 'pipe',
  });
  const sizeMb = (fs.statSync(archivePath).size / (1024 * 1024)).toFixed(1);
  console.log(`[package] Arsip siap upload: release/aranya-ubud-cpanel.tar.gz (${sizeMb} MB)`);
} catch (error) {
  console.warn(
    '[package] Gagal membuat arsip .tar.gz otomatis; folder release/cpanel tetap siap di-upload.',
    error && error.message ? error.message : error,
  );
}

console.log(`[package] Selesai. Commit: ${shortSha} · Waktu build: ${builtAt}`);
console.log(`[package] Folder siap upload: ${path.relative(projectRoot, cpanelDir)}/`);
