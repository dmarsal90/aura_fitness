#!/usr/bin/env bash
# Applies migrations and seed to a throwaway PostgreSQL container and runs the SQL assertions.
set -euo pipefail
cd "$(dirname "$0")/../.."
name="aura-db-test-$$"
docker run -d --rm --name "$name" --network none -e POSTGRES_PASSWORD=local-test-only postgres:17.11-alpine >/dev/null
# Stopping from inside: snap Docker's AppArmor profile can refuse docker stop/rm.
trap 'docker exec -u postgres "$name" pg_ctl stop -m immediate -D /var/lib/postgresql/data >/dev/null 2>&1 || true' EXIT
# The image restarts once after initialising; TCP only opens on the final start.
for _ in $(seq 60); do docker exec "$name" pg_isready -q -h 127.0.0.1 && break; sleep 0.5; done
run() { echo "== $1"; docker exec -i "$name" psql -q -h 127.0.0.1 -U postgres -v ON_ERROR_STOP=1 -o /dev/null < "$1"; }
run tests/db/bootstrap.sql
for migration in supabase/migrations/*.sql; do run "$migration"; done
run supabase/seed.sql
run supabase/seed.sql # must be safe to repeat
run tests/db/rls.sql
run supabase/seed-demo.sql
run supabase/seed-demo.sql # must be safe to repeat
docker exec "$name" psql -h 127.0.0.1 -U postgres -Atc "select status, count(*) from public.products group by 1 order by 1"
echo "db tests passed"
