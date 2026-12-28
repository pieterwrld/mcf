#!/usr/bin/env bash
# Manual deploy to Hostinger over SSH (alternative to the GitHub Action).
#
# Usage:
#   SSH_HOST=123.45.67.89 SSH_USER=u123456789 SSH_PORT=65002 \
#   DEPLOY_PATH='domains/marcafashion.nl/public_html/wp-content/themes/marca-fashion/' \
#   ./deploy.sh
#
# Requires an SSH key already added in Hostinger (hPanel > Advanced > SSH Access).
set -euo pipefail

: "${SSH_HOST:?set SSH_HOST}"
: "${SSH_USER:?set SSH_USER}"
: "${SSH_PORT:=65002}"
: "${DEPLOY_PATH:?set DEPLOY_PATH (theme folder on the server, with trailing slash)}"

HERE="$(cd "$(dirname "$0")" && pwd)"

rsync -avz --delete \
  --exclude '.git' \
  --exclude '.github' \
  --exclude 'node_modules' \
  --exclude '.gitignore' \
  --exclude 'deploy.sh' \
  --exclude '*.md' \
  -e "ssh -p ${SSH_PORT}" \
  "${HERE}/" "${SSH_USER}@${SSH_HOST}:${DEPLOY_PATH}"

echo "Deployed to ${DEPLOY_PATH} on ${SSH_HOST}"
