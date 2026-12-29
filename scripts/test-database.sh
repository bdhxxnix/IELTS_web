#!/usr/bin/env bash
set -euo pipefail
# Never target a real database. Role creation and restore run in a disposable cluster.
exec pg_virtualenv bash -eu -o pipefail -c '
  work=$(mktemp -d)
  trap "rm -f \"$work/fixture.dump\"; rmdir \"$work\"" EXIT
  psql -X -q -v ON_ERROR_STOP=1 -f tests/classroom.sql -f tests/essay-budget.sql >/dev/null
  pg_dump --format=custom --file="$work/fixture.dump" postgres
  createdb restored
  pg_restore --exit-on-error --single-transaction --dbname=restored "$work/fixture.dump"
  psql -X -q -v ON_ERROR_STOP=1 -d restored -f tests/restored.sql
  echo "Classroom, quota and restore checks passed"
'
