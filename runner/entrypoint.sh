#!/usr/bin/env bash
# 啟動時用 GITHUB_PAT 向 GitHub 取得註冊 token、註冊 runner，然後開始接工作。
# 容器停止時（docker compose down）會自動把 runner 從 GitHub 移除。
set -euo pipefail

: "${GITHUB_PAT:?請在 runner/.env 設定 GITHUB_PAT}"
: "${REPO:?請在 runner/.env 設定 REPO，例如 bjioljlo/Bill-Explosion-Lab}"
RUNNER_NAME="${RUNNER_NAME:-docker-runner}"
RUNNER_LABELS="${RUNNER_LABELS:-compose-runner}"
API="https://api.github.com/repos/${REPO}/actions/runners"

get_token() {
  local res
  if ! res=$(curl -fsS -X POST \
      -H "Authorization: Bearer ${GITHUB_PAT}" \
      -H "Accept: application/vnd.github+json" \
      "${API}/$1"); then
    echo "取得 token 失敗：請確認 GITHUB_PAT 正確、未過期，且有這個儲存庫的 Administration 讀寫權限。" >&2
    return 1
  fi
  jq -r .token <<<"$res"
}

cleanup() {
  echo "正在從 GitHub 移除 runner…"
  local token
  token=$(get_token remove-token) && ./config.sh remove --token "${token}" || true
}

if [ ! -f .runner ]; then
  echo "正在註冊 runner「${RUNNER_NAME}」到 ${REPO}…"
  token=$(get_token registration-token)
  ./config.sh --unattended --replace \
    --url "https://github.com/${REPO}" \
    --token "${token}" \
    --name "${RUNNER_NAME}" \
    --labels "${RUNNER_LABELS}" \
    --work _work
fi

trap 'cleanup; exit 0' TERM INT
./run.sh &
wait $!
