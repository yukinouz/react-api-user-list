import "@testing-library/jest-dom/vitest";
import { cleanup } from "@testing-library/react";
import { setupServer } from "msw/node";
import { afterAll, afterEach, beforeAll } from "vitest";
import { handlers } from "../server/handler.ts";
import "../App.css";

// MSW サーバーインスタンスを作成
export const server = setupServer(...handlers);

// テスト前にサーバーを起動
beforeAll(() => server.listen());

// 各テスト後に DOM と MSW ハンドラーをリセット
afterEach(() => {
  cleanup();
  server.resetHandlers();
});

// 全テスト終了後にサーバーを停止
afterAll(() => server.close());
