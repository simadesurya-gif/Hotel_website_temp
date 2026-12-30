#!/usr/bin/env bash
# Deploy Node.js di shared hosting cPanel yang build-nya dijalankan di server
# (dipakai oleh deploy/cpanel-git/.cpanel.yml atau hook git pull manual).
#
# Untuk shared hosting umum, metode yang DIREKOMENDASIKAN adalah build di GitHub
# Actions lalu upload standalone (lihat .github/workflows/deploy-cpanel.yml),
# karena `npm run build` di shared hosting bisa kena limit RAM/CPU.
#
# Penggunaan:
#   bash scripts/cpanel-git-deploy.sh /home/USERNAME/aranya-app
set -euo pipefail

TARGET_DIR="${1:-}"
REPO_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)"

if [ -z "$TARGET_DIR" ] || [ "$TARGET_DIR" = "/" ]; then
  echo "Error: berikan path Application Root tujuan, mis. bash scripts/cpanel-git-deploy.sh /home/USER/aranya-app" >&2
  exit 1
fi

# Bila cPanel memakai CloudLinux Node.js Selector, binary node ada di /opt/alt/.
for NODE_BIN in /opt/alt/nodejs22/bin /opt/alt/nodejs24/bin /opt/alt/nodejs20/bin; do
  if [ -d "$NODE_BIN" ]; then
    export PATH="$NODE_BIN:$PATH"
    break
  fi
done

cd "$REPO_DIR"

NODE_MAJOR="$(node -p 'process.versions.node.split(".")[0]')"
if [ "$NODE_MAJOR" -lt 20 ]; then
  echo "Error: Node.js yang terdeteksi adalah $(node -v). Next.js 16 membutuhkan Node.js >= 20.9. Pilih Node 22 di cPanel." >&2
  exit 1
fi

echo "[cpanel-git] Build di $REPO_DIR dengan Node $(node -v) ..."
npm ci
npm run build
node scripts/package-standalone.mjs

mkdir -p "$TARGET_DIR"
echo "[cpanel-git] Menyalin hasil standalone ke $TARGET_DIR (mengabaikan .env, .htaccess, cache) ..."

EXCLUDES=(
  --exclude='.env'
  --exclude='.env.local'
  --exclude='.env.production'
  --exclude='.htaccess'
  --exclude='.htaccess.*'
  --exclude='.user.ini'
  --exclude='.well-known'
  --exclude='.next/cache'
  --exclude='node_modules/.cache'
)

if command -v rsync >/dev/null 2>&1; then
  rsync -a --delete "${EXCLUDES[@]}" "$REPO_DIR/release/cpanel/" "$TARGET_DIR/"
else
  # Fallback untuk shared hosting tanpa rsync: salin pakai tar (tidak menghapus file lama di luar paket).
  tar -C "$REPO_DIR/release/cpanel" "${EXCLUDES[@]}" -cf - . | tar -C "$TARGET_DIR" -xf -
fi

mkdir -p "$TARGET_DIR/tmp" "$TARGET_DIR/.next/cache"
touch "$TARGET_DIR/tmp/restart.txt"

echo "[cpanel-git] Selesai. Phusion Passenger akan restart pada request berikutnya."
