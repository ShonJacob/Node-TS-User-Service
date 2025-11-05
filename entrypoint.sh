#!/usr/bin/env bash
set -e

host="${DB_HOST:-db}"
port="${DB_PORT:-3306}"
user="${DB_USER:-root}"
password="${DB_PASS:-}"

# echo "⏳ Waiting for MySQL at $host:$port..."

# until mysql -h "$host" -P "$port" -u "$user" -p"$password" -e "SELECT 1;" &> /dev/null; do
#   echo "⏳ MySQL not ready yet, retrying in 2s..."
#   echo "test : $host $port $user $password"
#   sleep 2
# done

# echo "✅ MySQL is ready"

# Start the right npm script based on NODE_ENV
if [ "$NODE_ENV" = "production" ]; then
    exec npm run migration:run:prod && npm run start
elif [ "$NODE_ENV" = "development" ]; then
    exec npm run dev
else
    exec npm run test-dev
fi
