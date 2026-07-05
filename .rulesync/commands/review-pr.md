---
description: "Review a pull request"
targets: ["*"]
---

target_pr = $ARGUMENTS

If target_pr is not provided, use the PR of the current branch.

Execute the following in parallel:

1. セルフレビューチェックリスト（/review-guideline の基準）に沿ってコードを確認
2. ESLint / Prettier のルールに違反していないか確認
3. セキュリティ問題の確認（秘密情報のハードコード、XSS、.env のコミット等）
4. レスポンシブ・アクセシビリティの基本事項を確認

結果を日本語で要約し、修正が必要な箇所は具体的なファイルと行番号を示すこと。
