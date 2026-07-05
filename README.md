# WEB API 連携のユーザーリスト

Web API からユーザーデータを取得し、ページネーション付きのテーブルで表示する個人開発の Web アプリです。React と TypeScript で、API 連携・状態管理・テストを一通り扱っています。

## 技術スタック

| カテゴリ   | 技術                    |
| ---------- | ----------------------- |
| フロント   | React 19, TypeScript    |
| ビルド     | Vite 7                  |
| API モック | MSW 2                   |
| テスト     | Vitest, Testing Library |
| スタイル   | CSS Modules             |
| 品質       | ESLint, Prettier        |

## 主な機能

- Web API からユーザーリストを取得し、テーブル形式で表示（1 ページ 10 件）
- First / Previous / Next / Last およびページ番号ボタンによるページ遷移
- URL クエリ（`?page=N`）とページ番号の双方向同期（ブックマーク・戻る / 進むに対応）
- ローディング中のメッセージ表示と、ページネーションボタンの無効化
- 404 / 500 など HTTP エラー時のメッセージ表示
- ユーザーが見つからない場合の空状態表示
- 開発時は MSW によるモック API を使用（リクエストの約 1% の確率で **500** エラーを返す）

## セットアップ

```sh
yarn
cp .env.example .env.local
yarn dev
```

`.env.local` に API のベース URL を設定します（未設定時は `http://localhost:4000` が使われます）。

```env
VITE_API_BASE_URL=http://localhost:4000
```

開発サーバー起動後、ブラウザで `http://localhost:5173` を開いてください。

## スクリプト

| コマンド        | 説明                              |
| --------------- | --------------------------------- |
| `yarn dev`      | 開発サーバーを起動                |
| `yarn build`    | 本番ビルド                        |
| `yarn preview`  | ビルド結果のプレビュー            |
| `yarn start`    | `dist` を http-server で配信      |
| `yarn test`     | Vitest でテストを実行（watch）    |
| `yarn test:run` | テストを 1 回だけ実行（CI 向け）  |
| `yarn test:ui`  | Vitest UI を起動                  |
| `yarn lint`     | ESLint を実行                     |
| `yarn format`   | Prettier で整形                   |
| `yarn rulesync` | AI エージェント用設定の生成・同期 |

## API（MSW モック）

開発・テスト時は MSW が以下の API をモックします。ベース URL は `.env.local` の `VITE_API_BASE_URL` で指定し、`src/config/api.ts` からクライアントと MSW の両方が参照します。

**エンドポイント**

```
GET {VITE_API_BASE_URL}/users
```

例: `GET http://localhost:4000/users`

**クエリパラメータ**

| 名前       | デフォルト | 説明           |
| ---------- | ---------- | -------------- |
| `page`     | `1`        | 取得するページ |
| `pageSize` | `10`       | 1 ページの件数 |

**エラー**

| ステータス | 条件                                     |
| ---------- | ---------------------------------------- |
| 404        | 存在しないページを要求した場合           |
| 500        | リクエストの約 1% の確率でランダムに発生 |

## ディレクトリ構成

```
src/
├── api/          # API 呼び出し
├── components/   # UI コンポーネント
├── config/       # 環境変数由来の API URL など
├── data/         # MSW モック用のユーザーデータ
├── hooks/        # カスタムフック
├── server/       # MSW ハンドラー
├── test/         # テスト用ヘルパー
├── types/        # 型定義
└── utils/        # ユーティリティ
```

ルート直下の `.env.example` を `.env.local` にコピーして環境変数を設定します（`.env.local` は gitignore 対象）。

## 工夫した点

- **Single Source of Truth**: クエリパラメータ `page` を正とし、ページネーション操作・ブラウザの戻る / 進む・URL の直接編集のいずれでも表示が連動するようにした
- **責務の分離**: データ取得（`useUsers`）と 履歴管理（`usePageQuery`）をカスタムフックに分離
- **race condition 対策**: ページ切り替え時に、古い API レスポンスで state を上書きしないよう `useEffect` のクリーンアップを実装
- **ブラウザ履歴との連動**: `history.pushState` と `popstate` で、ページ番号とブラウザの戻る / 進むを連動
- **型安全な API 層**: レスポンス・エラー・ページネーション状態を TypeScript の interface で定義
- **環境変数による API URL 管理**: `VITE_API_BASE_URL` と `src/config/api.ts` で、fetch 先と MSW のインターセプト先を一元管理
- **MSW の活用**: 開発環境とテスト環境で同じ API 仕様を共有
- **アクセシビリティ**: `aria-current`、`role="alert"`、`aria-busy` などを必要箇所に付与

## 推奨環境

- Node.js（[`.node-version`](.node-version) を参照。nvm や nodenv 等の利用を想定）
- Yarn（[package.json](package.json) の `packageManager` を参照）

## rulesync（補足）

[rulesync](https://github.com/dyoshikawa/rulesync) は、`.rulesync` に置いた AI エージェント向けの設定を、Cursor や Claude Code 等が読む形式へ生成・同期する CLI です。アプリの動作には不要です。

```sh
npm install -g rulesync  # または brew install rulesync
yarn rulesync
```

`rulesync.jsonc` の `targets` にエージェント識別子を追加すると、生成対象を増やせます。詳細は [rulesync のドキュメント](https://github.com/dyoshikawa/rulesync) を参照してください。
