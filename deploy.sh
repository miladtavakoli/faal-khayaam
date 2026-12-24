#!/usr/bin/env bash
# Usage:
#   ./deploy.sh                       run on this machine
#   ./deploy.sh user@host [folder]    copy to a server over SSH and run there
#                                     (folder is relative to the login home; default: khayyam-fal)
set -euo pipefail
cd "$(dirname "${BASH_SOURCE[0]}")"

die() { echo "خطا: $*" >&2; exit 1; }

case "${1:-}" in -h|--help) sed -n '2,5s/^# \{0,1\}//p' "$0"; exit 0 ;; esac

if [ $# -gt 0 ]; then
  host=$1 dir=${2:-khayyam-fal}
  [[ $host != -* ]] || die "گزینهٔ ناشناخته: $host"
  [[ $dir =~ ^[A-Za-z0-9._/-]+$ && $dir != -* ]] || die "نام پوشه فقط حروف انگلیسی، عدد و . _ - / می‌پذیرد."
  echo "ارسال فایل‌ها به $host:$dir"
  # .env is not sent: each server keeps its own settings.
  tar -czf - public Caddyfile docker-compose.yml .env.example deploy.sh |
    ssh "$host" "mkdir -p '$dir' && tar -xzf - -C '$dir'"
  exec ssh "$host" "cd '$dir' && bash deploy.sh"
fi

command -v docker >/dev/null || die "داکر نصب نیست: https://docs.docker.com/engine/install/"
docker compose version >/dev/null 2>&1 || die "افزونهٔ docker compose نصب نیست."
docker info >/dev/null 2>&1 || die "داکر روشن نیست یا این کاربر به آن دسترسی ندارد."

if [ ! -f .env ]; then
  cp .env.example .env
  echo "فایل .env ساخته شد. برای دامنه و HTTPS مقدار SITE_ADDRESS را در آن تغییر بده."
fi

docker compose config -q
docker compose pull
# Recreate so that an edited Caddyfile or replaced files are always picked up.
if ! docker compose up -d --force-recreate --remove-orphans --wait --wait-timeout 90; then
  docker compose logs --tail 40 web >&2
  die "سرویس سالم بالا نیامد. گزارش بالا را ببین."
fi

docker compose ps
echo "فال خیام بالا آمد. نشانی: $(docker compose exec -T web printenv SITE_ADDRESS) (درگاه میزبان: $(docker compose port web 80))"
