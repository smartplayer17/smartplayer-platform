#!/bin/bash
set -euo pipefail

BASE_DIR="/volume1/Smartmedia/_SmartPlayer"
KEY_SRC="$BASE_DIR/synology_backup_key"
DEST_DIR="$BASE_DIR/data"
LOG_FILE="$BASE_DIR/backup.log"
REMOTE_HOST="spbackup@5.222.96.205"
REMOTE_DIR="/var/backups/smartplayer/"

mkdir -p "$DEST_DIR"

if [ ! -f "$KEY_SRC" ]; then
  echo "[$(date '+%Y-%m-%d %H:%M:%S')] ERROR: Key file not found: $KEY_SRC" | tee -a "$LOG_FILE"
  exit 1
fi

TMP_KEY="/tmp/sp_backup_key_$$"
cp "$KEY_SRC" "$TMP_KEY"
chmod 600 "$TMP_KEY"
trap 'rm -f "$TMP_KEY"' EXIT

echo "[$(date '+%Y-%m-%d %H:%M:%S')] Starting SmartPlayer.ge backup sync from Hetzner..." | tee -a "$LOG_FILE"

rsync -avz --delete \
  -e "ssh -i $TMP_KEY -o BatchMode=yes -o StrictHostKeyChecking=no -o UserKnownHostsFile=/dev/null -o ConnectTimeout=20" \
  "$REMOTE_HOST:$REMOTE_DIR" \
  "$DEST_DIR/" 2>&1 | tee -a "$LOG_FILE"

echo "[$(date '+%Y-%m-%d %H:%M:%S')] Backup sync completed successfully!" | tee -a "$LOG_FILE"
