/**
 * Konfigurasi PM2 untuk menjalankan server Node.js standalone di belakang Nginx/Apache.
 * Pakai `app.js` agar .env ikut dimuat dan server standalone terdeteksi otomatis.
 *
 * Catatan: instances = 1 (fork mode) disengaja karena rate-limit formulir dan cache
 * lokal aplikasi ini disimpan di memori/disk satu proses Node.js.
 */
module.exports = {
  apps: [
    {
      name: 'aranya-ubud',
      script: './app.js',
      cwd: __dirname,
      exec_mode: 'fork',
      instances: 1,
      autorestart: true,
      watch: false,
      max_memory_restart: '768M',
      env: {
        NODE_ENV: 'production',
        PORT: 3000,
        HOSTNAME: '0.0.0.0',
      },
    },
  ],
};
