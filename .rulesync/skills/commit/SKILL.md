---
name: commit
description: "Conventional Commits 規約に従ってコミットを作成する"
targets: ["*"]
---

以下の Conventional Commits 規約に従ってコミットを作成してください。

# Conventional Commits

## コミットメッセージ形式

```
type(scope): description

[optional body]

[optional footer]
Co-Authored-By: <実際に支援したエージェント名> <ベンダーが案内するメールアドレス>
```

## Type 一覧

| Type     | 用途                                                 |
| -------- | ---------------------------------------------------- |
| feat     | 新機能追加                                           |
| fix      | バグ修正                                             |
| docs     | ドキュメントのみ変更                                 |
| style    | コードの意味に影響しない変更（空白、フォーマット等） |
| refactor | バグ修正でも機能追加でもないコード変更               |
| test     | テスト追加・修正                                     |
| chore    | ビルドプロセスや補助ツールの変更                     |
| ci       | CI設定の変更                                         |
| perf     | パフォーマンス改善                                   |
| build    | ビルドシステムや外部依存関係の変更                   |

## コミットルール

1. **Subject line は英語で書く**（72文字以内）
2. **Body は日本語でも英語でもよい**
3. **AI が支援したコミットには、そのセッションで実際に支援したエージェントに対応する `Co-Authored-By` をフッターに付ける。

   よく使う組み合わせの例（製品の更新で変わることがあるため、各ツールの公式案内やコミット時に挿入される表記を優先する）:

   | 支援元の例                        | `Co-Authored-By` の例                              |
   | --------------------------------- | -------------------------------------------------- |
   | Claude / Claude Code（Anthropic） | `Co-Authored-By: Claude <noreply@anthropic.com>`   |
   | Cursor                            | `Co-Authored-By: Cursor <cursoragent@cursor.com>`  |
   | その他                            | その製品・エージェントが推奨するトレーラー行に従う |

   Cursor では、設定によりコミット本文末尾に `Made-with: Cursor` など別形式の帰属が付く場合がある。その場合は製品が付与した表記に従う。

4. **Breaking change がある場合:** type の後に `!` を付ける（例: `feat(reserve)!: change API response format`）

## コミットメッセージ例

```
feat: add search form

検索フォームを追加

Co-Authored-By: Claude <noreply@anthropic.com>
```

```
fix: correct date validation for weekend bookings

Co-Authored-By: Claude <noreply@anthropic.com>
```

```
chore: update ESLint to v9 flat config

Co-Authored-By: Cursor <cursoragent@cursor.com>
```
