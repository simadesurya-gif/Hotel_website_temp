import fs from 'node:fs';
import path from 'node:path';

/**
 * Menyalin direktori sumber ke target secara rekursif.
 * Menggunakan fs.cpSync bawaan Node.js (Node 20.9+).
 */
export function copyDir(source, target) {
  if (!fs.existsSync(source)) return;
  fs.mkdirSync(path.dirname(target), { recursive: true });
  fs.cpSync(source, target, { recursive: true, force: true });
}

/**
 * Menyiapkan folder `.next/standalone` agar bisa langsung dijalankan:
 * Next.js standalone tidak menyalin `public/` dan `.next/static/` secara otomatis.
 */
export function syncStandaloneAssets(projectRoot) {
  const standaloneDir = path.join(projectRoot, '.next', 'standalone');
  const serverFile = path.join(standaloneDir, 'server.js');

  if (!fs.existsSync(serverFile)) {
    throw new Error(
      `File standalone tidak ditemukan di ${serverFile}.\n` +
        'Jalankan `npm run build` terlebih dahulu dan pastikan `output: "standalone"` aktif di next.config.ts.',
    );
  }

  copyDir(path.join(projectRoot, 'public'), path.join(standaloneDir, 'public'));
  copyDir(path.join(projectRoot, '.next', 'static'), path.join(standaloneDir, '.next', 'static'));
  fs.mkdirSync(path.join(standaloneDir, '.next', 'cache'), { recursive: true });

  return standaloneDir;
}
