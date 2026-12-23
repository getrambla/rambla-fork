#!/usr/bin/env bash

default_dev_rambla_root() {
  git rev-parse --show-toplevel 2>/dev/null || pwd
}

seed_worktree_rambla_home() {
  local script_dir
  script_dir="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
  node "$script_dir/seed-dev-home.mjs" "${RAMBLA_DEV_SEED_HOME:-$HOME/.rambla}" "$1"
}

configure_dev_daemon_config() {
  if [ -z "${RAMBLA_LISTEN:-}" ]; then
    return
  fi

  mkdir -p "$RAMBLA_HOME"
  node -e '
const fs = require("fs");
const [path, listen] = [process.argv[1], process.argv[2]];
let cfg = {};
try { cfg = JSON.parse(fs.readFileSync(path, "utf8")); } catch {}
cfg.version = cfg.version || 1;
cfg.daemon = cfg.daemon || {};
cfg.daemon.listen = listen;
cfg.daemon.cors = cfg.daemon.cors || {};
cfg.daemon.cors.allowedOrigins = ["*"];
fs.writeFileSync(path, JSON.stringify(cfg, null, 2));
' "$RAMBLA_HOME/config.json" "$RAMBLA_LISTEN"
}

resolve_dev_daemon_endpoint() {
  if [ -n "${RAMBLA_DEV_DAEMON_ENDPOINT:-}" ]; then
    echo "$RAMBLA_DEV_DAEMON_ENDPOINT"
    return
  fi

  case "${RAMBLA_LISTEN:-127.0.0.1:6768}" in
    0.0.0.0:*) echo "localhost:${RAMBLA_LISTEN#0.0.0.0:}" ;;
    127.0.0.1:*) echo "localhost:${RAMBLA_LISTEN#127.0.0.1:}" ;;
    *) echo "$RAMBLA_LISTEN" ;;
  esac
}

configure_dev_rambla_home() {
  # A blank value counts as unset, as it does in the daemon's home resolver.
  if [[ "${RAMBLA_HOME:-}" =~ [^[:space:]] ]]; then
    export RAMBLA_HOME
    if [ -n "${RAMBLA_DEV_SEED_HOME:-}" ]; then
      seed_worktree_rambla_home "$RAMBLA_HOME"
    fi
    mkdir -p "$RAMBLA_HOME"
    if [ "${RAMBLA_DEV_MANAGED_HOME:-0}" = "1" ] || [ -n "${RAMBLA_DEV_SEED_HOME:-}" ]; then
      configure_dev_daemon_config
    fi
    return
  fi

  export RAMBLA_HOME
  local dev_root
  dev_root="${RAMBLA_DEV_ROOT:-$(default_dev_rambla_root)}"
  RAMBLA_HOME="$dev_root/.dev/rambla-home"
  export RAMBLA_DEV_MANAGED_HOME=1

  if [ -n "${RAMBLA_DEV_SEED_HOME:-}" ]; then
    seed_worktree_rambla_home "$RAMBLA_HOME"
  fi

  mkdir -p "$RAMBLA_HOME"
  configure_dev_daemon_config
}

configure_dev_command_env() {
  if [ -z "${RAMBLA_LISTEN:-}" ]; then
    if [ -n "${RAMBLA_SERVICE_DAEMON_PORT:-}" ]; then
      export RAMBLA_LISTEN="0.0.0.0:${RAMBLA_SERVICE_DAEMON_PORT}"
    else
      export RAMBLA_LISTEN="127.0.0.1:6768"
    fi
  fi

  configure_dev_rambla_home
}

if [ "${BASH_SOURCE[0]}" = "$0" ]; then
  if [ "$#" -gt 0 ]; then
    configure_dev_command_env
    exec "$@"
  fi

  configure_dev_rambla_home
fi
