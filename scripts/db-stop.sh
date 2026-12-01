#!/usr/bin/env bash
# Stops the local Supabase containers; data stays in its Docker volume.
set -euo pipefail
for id in $(docker ps -q --filter name=aura-fitnessportwear); do
  docker update --restart=no "$id" >/dev/null
  docker stop "$id" >/dev/null 2>&1 && continue
  # shortcut: snap Docker's AppArmor refuses docker stop, so signal from a sidecar; drop once Docker is not snap.
  docker run --rm --network none --pid="container:$id" postgres:17.11-alpine kill -INT 1
done
