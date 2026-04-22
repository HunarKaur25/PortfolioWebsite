#!/usr/bin/env bash
set -euo pipefail

# ============================================================
#  deploy.sh — End-to-end deploy for hunarkaur.in
#  SSL: Cloudflare Full (Strict) with origin cert
#
#  Usage:
#    ./deploy.sh setup    # First-time server setup
#    ./deploy.sh deploy   # Push latest code & restart
#    ./deploy.sh logs     # Tail live server logs
#    ./deploy.sh status   # Check app & nginx status
# ============================================================

# ---- Configuration (edit these) ----
SERVER_USER="root"
SERVER_HOST="hunarkaur.in"
SERVER_PORT=22
APP_DIR="/var/www/hunarkaur.in"
DOMAIN="hunarkaur.in"
NODE_VERSION="20"
# ------------------------------------

SSH_CMD="ssh -p ${SERVER_PORT} ${SERVER_USER}@${SERVER_HOST}"

log()  { echo -e "\033[1;32m==>\033[0m \033[1m$*\033[0m"; }
err()  { echo -e "\033[1;31m==>\033[0m \033[1m$*\033[0m" >&2; exit 1; }

# ---- First-time server setup ----
cmd_setup() {
  log "Setting up server at ${SERVER_HOST}..."

  $SSH_CMD "bash -s" <<EOF
    set -euo pipefail

    echo ">>> Updating packages..."
    apt-get update -qq
    apt-get upgrade -y -qq

    echo ">>> Installing nginx, curl, git, rsync..."
    apt-get install -y -qq nginx curl git rsync

    echo ">>> Installing Node.js ${NODE_VERSION}..."
    if ! command -v node &>/dev/null; then
      curl -fsSL https://deb.nodesource.com/setup_${NODE_VERSION}.x | bash -
      apt-get install -y -qq nodejs
    fi
    echo "Node \$(node -v) installed"

    echo ">>> Installing PM2..."
    if ! command -v pm2 &>/dev/null; then
      npm install -g pm2
      pm2 startup systemd -u root --hp /root
    fi
    echo "PM2 \$(pm2 -v) installed"

    echo ">>> Creating directories..."
    mkdir -p ${APP_DIR}
    mkdir -p /etc/ssl/cloudflare

    echo ">>> Verifying Cloudflare SSL certs..."
    if [ -f /etc/ssl/cloudflare/cert.pem ] && [ -f /etc/ssl/cloudflare/key.pem ]; then
      echo "Cloudflare origin certs found."
    else
      echo "WARNING: Cloudflare certs not found at /etc/ssl/cloudflare/"
      echo "Place cert.pem and key.pem there before running deploy."
    fi

    echo ">>> Setup complete!"
EOF

  log "Server setup done. Ensure /etc/ssl/cloudflare/cert.pem and key.pem exist, then run: ./deploy.sh deploy"
}

# ---- Deploy latest code ----
cmd_deploy() {
  log "Deploying to ${SERVER_HOST}..."

  log "Syncing files..."
  rsync -avz --delete \
    --exclude 'node_modules' \
    --exclude '.git' \
    --exclude '.claude' \
    --exclude '.github' \
    --exclude '.playwright-mcp' \
    --exclude '.env' \
    --exclude 'design/' \
    --exclude 'docs/' \
    --exclude 'DESIGN.md' \
    --exclude 'AGENTS.md' \
    --exclude 'CLAUDE.md' \
    --exclude 'deploy.sh' \
    --exclude '.env.example' \
    --exclude '*.png' \
    --exclude '*.jpeg' \
    -e "ssh -p ${SERVER_PORT}" \
    ./ "${SERVER_USER}@${SERVER_HOST}:${APP_DIR}/"

  $SSH_CMD "bash -s" <<EOF
    set -euo pipefail
    cd ${APP_DIR}

    echo ">>> Installing dependencies..."
    npm install --omit=dev --quiet

    echo ">>> Deploying nginx config..."
    cp ${APP_DIR}/nginx.conf /etc/nginx/sites-available/${DOMAIN}
    ln -sf /etc/nginx/sites-available/${DOMAIN} /etc/nginx/sites-enabled/${DOMAIN}
    rm -f /etc/nginx/sites-enabled/default

    echo ">>> Testing nginx config..."
    nginx -t

    echo ">>> Reloading nginx..."
    systemctl reload nginx

    echo ">>> Starting/restarting app with PM2..."
    if pm2 describe hunar-portfolio &>/dev/null 2>&1; then
      pm2 restart hunar-portfolio
    else
      pm2 start server.js --name hunar-portfolio
    fi
    pm2 save

    echo ""
    echo ">>> Deploy complete!"
    echo "    App:   pm2 status hunar-portfolio"
    echo "    Nginx: systemctl status nginx"
    echo "    Site:  https://${DOMAIN}"
EOF

  log "Deployed to https://${DOMAIN}"
}

# ---- Tail logs ----
cmd_logs() {
  $SSH_CMD "pm2 logs hunar-portfolio --lines 100"
}

# ---- Status check ----
cmd_status() {
  $SSH_CMD "bash -s" <<'EOF'
    echo "=== PM2 ==="
    pm2 status
    echo ""
    echo "=== Nginx ==="
    systemctl is-active nginx
    echo ""
    echo "=== SSL Cert ==="
    if [ -f /etc/ssl/cloudflare/cert.pem ]; then
      openssl x509 -in /etc/ssl/cloudflare/cert.pem -noout -subject -dates 2>/dev/null || echo "Could not read cert"
    else
      echo "No cert found"
    fi
EOF
}

# ---- Main ----
case "${1:-help}" in
  setup)  cmd_setup  ;;
  deploy) cmd_deploy ;;
  logs)   cmd_logs   ;;
  status) cmd_status ;;
  *)
    echo "Usage: ./deploy.sh <command>"
    echo ""
    echo "Commands:"
    echo "  setup    First-time server setup (Node, nginx, PM2)"
    echo "  deploy   Push code, install deps, restart app & nginx"
    echo "  logs     Tail live application logs"
    echo "  status   Check app, nginx, and SSL cert status"
    echo ""
    echo "First-time deployment:"
    echo "  1. Edit SERVER_USER/SERVER_HOST at the top of this script"
    echo "  2. Ensure Cloudflare origin cert is at /etc/ssl/cloudflare/{cert,key}.pem"
    echo "  3. ./deploy.sh setup"
    echo "  4. ./deploy.sh deploy"
    ;;
esac
