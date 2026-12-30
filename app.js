/**
 * Entry point Node.js untuk Phusion Passenger (cPanel "Setup Node.js App"),
 * PM2, atau `node app.js` langsung.
 *
 * Sengaja memakai CommonJS (require) agar selalu kompatibel dengan startup file
 * Passenger maupun output standalone Next.js tanpa memandang "type" package.json.
 *
 * File ini dipakai di dua skenario:
 * 1. Isi paket standalone di-upload langsung ke Application Root hosting
 *    (app.js berada satu folder dengan server.js hasil standalone).
 * 2. Repositori di-clone utuh di server lalu di-build (npm run build) di server,
 *    sehingga server standalone berada di .next/standalone/server.js.
 */
'use strict';

const fs = require('node:fs');
const http = require('node:http');
const path = require('node:path');

const appRoot = __dirname;

/** Membaca file .env sederhana tanpa dependency tambahan. */
function parseEnvContent(content) {
  const result = {};
  for (const rawLine of content.split(/\r?\n/)) {
    const line = rawLine.trim();
    if (!line || line.startsWith('#')) continue;

    const cleaned = line.startsWith('export ') ? line.slice(7).trim() : line;
    const eqIndex = cleaned.indexOf('=');
    if (eqIndex <= 0) continue;

    const key = cleaned.slice(0, eqIndex).trim().replace(/^['"]|['"]$/g, '');
    let value = cleaned.slice(eqIndex + 1).trim();

    if ((value.startsWith('"') && value.endsWith('"')) || (value.startsWith("'") && value.endsWith("'"))) {
      const quote = value[0];
      value = value.slice(1, -1);
      if (quote === '"') {
        value = value.replace(/\\n/g, '\n').replace(/\\r/g, '\r').replace(/\\"/g, '"');
      }
    } else {
      const hashIndex = value.indexOf(' #');
      if (hashIndex !== -1) value = value.slice(0, hashIndex).trim();
    }

    if (key) result[key] = value;
  }
  return result;
}

/**
 * Mengisi process.env dari file .env* tanpa menimpa variabel yang sudah di-set
 * di environment proses (variabel dari cPanel UI / GitHub Actions selalu menang).
 */
function loadEnvFiles(dirs) {
  const files = [];
  if (process.env.NODE_ENV === 'production') files.push('.env.production');
  files.push('.env', '.env.local');

  for (const dir of dirs) {
    for (const file of files) {
      const fullPath = path.join(dir, file);
      try {
        if (!fs.existsSync(fullPath)) continue;
        const parsed = parseEnvContent(fs.readFileSync(fullPath, 'utf8'));
        for (const [key, value] of Object.entries(parsed)) {
          if (process.env[key] === undefined) process.env[key] = value;
        }
      } catch (error) {
        console.warn(`[app] Gagal membaca ${fullPath}:`, error && error.message ? error.message : error);
      }
    }
  }
}

loadEnvFiles([appRoot]);

if (!process.env.NODE_ENV) process.env.NODE_ENV = 'production';

// Pada Linux, env HOSTNAME bawaan sistem berisi hostname mesin (mis. srv1.host.com).
// Binding ke hostname mesin sering menyebabkan EADDRNOTAVAIL di luar Passenger,
// sedangkan Phusion Passenger mencegat server.listen(...) dan mengabaikan host.
// BIND_HOST tersedia bila Anda ingin memaksa alamat bind tertentu.
process.env.HOSTNAME = process.env.BIND_HOST || '0.0.0.0';

const port = Number.parseInt(process.env.PORT || '3000', 10) || 3000;
process.env.PORT = String(port);

const standaloneCandidates = [
  path.join(appRoot, 'server.js'),
  path.join(appRoot, '.next', 'standalone', 'server.js'),
];
const standaloneServer = standaloneCandidates.find((candidate) => fs.existsSync(candidate));

if (standaloneServer) {
  const standaloneDir = path.dirname(standaloneServer);
  // Pastikan file statis wajib tersedia di dalam folder standalone.
  const staticTarget = path.join(standaloneDir, '.next', 'static');
  const staticSource = path.join(appRoot, '.next', 'static');
  if (!fs.existsSync(staticTarget) && fs.existsSync(staticSource)) {
    fs.cpSync(staticSource, staticTarget, { recursive: true });
  }
  const publicTarget = path.join(standaloneDir, 'public');
  const publicSource = path.join(appRoot, 'public');
  if (!fs.existsSync(publicTarget) && fs.existsSync(publicSource)) {
    fs.cpSync(publicSource, publicTarget, { recursive: true });
  }

  // Pastikan direktori cache ISR/fetch dapat ditulis oleh proses Node.
  fs.mkdirSync(path.join(standaloneDir, '.next', 'cache'), { recursive: true });

  loadEnvFiles([standaloneDir]);
  process.chdir(standaloneDir);

  console.log(
    `[app] Menjalankan Next.js standalone (Node ${process.version}, pid ${process.pid}, port ${port}, dir ${standaloneDir})`,
  );
  require(standaloneServer);
} else {
  // Fallback: server Next.js standar (memerlukan dependencies lengkap di server).
  process.chdir(appRoot);
  console.log(`[app] Mode standalone tidak ditemukan; menjalankan next custom server di ${appRoot}`);

  const next = require('next');
  const nextApp = next({ dev: false, dir: appRoot, hostname: process.env.HOSTNAME, port });
  const handle = nextApp.getRequestHandler();

  nextApp
    .prepare()
    .then(() => {
      http.createServer((req, res) => handle(req, res)).listen(port, process.env.HOSTNAME, () => {
        console.log(`[app] Next.js custom server siap di port ${port}`);
      });
    })
    .catch((error) => {
      console.error('[app] Gagal menjalankan Next.js:', error);
      process.exit(1);
    });
}
