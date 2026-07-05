#!/bin/bash

# PostToolUse hook: Write/Edit 後に自動フォーマット
# stdin から JSON を受け取り、編集されたファイルに適切なフォーマッタを実行する

hook_input=$(cat)
file_path=$(echo "$hook_input" | jq -r '.tool_input.file_path')

# ファイルが存在しない場合は終了
[ -f "$file_path" ] || exit 0

# 拡張子を取得
ext="${file_path##*.}"

case "$ext" in
  js|ts|tsx)
    npx eslint --fix "$file_path" 2>/dev/null
    npx prettier --write "$file_path" 2>/dev/null
    ;;
  md|json)
    npx prettier --write "$file_path" 2>/dev/null
    ;;
esac
