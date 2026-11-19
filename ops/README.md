# Ops: deck.kpit.pw

## DNS

- A-запись: `deck.kpit.pw` → `157.22.175.21`

## FastPanel

1. Создать сайт `deck.kpit.pw` (пользователь как у остальных kpit-сайтов, обычно `urbex_kpit_p_usr`).
2. Document root: `/var/www/urbex_kpit_p_usr/data/www/deck.kpit.pw`
3. В include сайта добавить SPA fallback из `nginx/spa.conf.example`.
4. Выпустить SSL (Let's Encrypt) в FastPanel.

## GitHub secrets

| Secret | Пример |
|--------|--------|
| `DEPLOY_HOST` | `157.22.175.21` |
| `DEPLOY_USER` | `root` (или пользователь с rsync/ssh) |
| `DEPLOY_PATH` | `/var/www/urbex_kpit_p_usr/data/www/deck.kpit.pw` |
| `DEPLOY_SSH_KEY` | приватный ключ для деплоя |

После первого пуша в `main` workflow зальёт `dist/`.
