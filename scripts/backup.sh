#!/usr/bin/env bash
set -euo pipefail

BACKUP_DIR="${BACKUP_DIR:-/var/backups/smartplayer}"
TIMESTAMP="$(date +%Y%m%d_%H%M%S)"
mkdir -p "$BACKUP_DIR"

echo "მიმდინარეობს PostgreSQL მონაცემთა ბაზის სარეზერვო ასლის შექმნა..."
docker exec smartplayer-postgres pg_dump -U "${POSTGRES_USER:-smartplayer}" "${POSTGRES_DB:-smartplayer_ge}" | gzip > "$BACKUP_DIR/db_${TIMESTAMP}.sql.gz"

echo "იშლება 14 დღეზე ძველი სარეზერვო ასლები..."
find "$BACKUP_DIR" -type f -name "db_*.sql.gz" -mtime +14 -delete

echo "სარეზერვო ასლი წარმატებით შეინახა: $BACKUP_DIR/db_${TIMESTAMP}.sql.gz"
