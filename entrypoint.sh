#!/usr/bin/env bash
set -e

# Read DB info from env
host="${DB_HOST:-db}"
port="${DB_PORT:-3306}"
user="${DB_USER:-root}"
password="${DB_PASS:-}"
cmd="$@"

echo "⏳ Waiting for MySQL at $host:$port..."

# Wait for MySQL to accept connections
until mysql -h "$host" -P "$port" -u "$user" -p"$password" -e "SELECT 1;" &> /dev/null; do
  echo "⏳ MySQL not ready yet, retrying in 2s..."
  sleep 2
done

echo "✅ MySQL is ready"

# Run the appropriate command based on NODE_ENV
if [ "$NODE_ENV" = "production" ]; then
  npm run migration:run:prod
  npm run start
elif [ "$NODE_ENV" = "development" ]; then
  npm run dev
else
  npm run test-dev
fi
