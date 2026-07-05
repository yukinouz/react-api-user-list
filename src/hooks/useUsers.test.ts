import { act, renderHook, waitFor } from "@testing-library/react";
import { http, HttpResponse } from "msw";
import { afterEach, beforeEach, describe, expect, it } from "vitest";
import { USERS_API_URL } from "../config/api.ts";
import { mockUsers } from "../data/mockUsers.ts";
import { stableUsersHandler } from "../test/helpers/stableUsersHandler.ts";
import { server } from "../test/setupTests.ts";
import { useUsers } from "./useUsers.ts";

const setLocation = (search: string) => {
  window.history.replaceState(null, "", `/${search}`);
};

describe("useUsers", () => {
  beforeEach(() => {
    setLocation("");
    server.use(stableUsersHandler);
  });

  afterEach(() => {
    setLocation("");
  });

  it("初回読み込みで1ページ目のユーザーを取得する", async () => {
    const { result } = renderHook(() => useUsers());

    await waitFor(() => {
      expect(result.current.isLoading).toBe(false);
    });

    expect(result.current.users).toHaveLength(10);
    expect(result.current.users[0]).toEqual(mockUsers[0]);
    expect(result.current.totalCount).toBe(mockUsers.length);
    expect(result.current.error).toBeNull();
  });

  it("goToNextPage で2ページ目のデータに更新される", async () => {
    const { result } = renderHook(() => useUsers());

    await waitFor(() => {
      expect(result.current.isLoading).toBe(false);
    });

    act(() => {
      result.current.goToNextPage();
    });

    await waitFor(() => {
      expect(result.current.currentPage).toBe(2);
      expect(result.current.isLoading).toBe(false);
    });

    expect(result.current.users).toHaveLength(10);
    expect(result.current.users[0]).toEqual(mockUsers[10]);
    expect(window.location.search).toBe("?page=2");
  });

  it("?page=2 で初回から2ページ目を取得する", async () => {
    setLocation("?page=2");

    const { result } = renderHook(() => useUsers());

    await waitFor(() => {
      expect(result.current.isLoading).toBe(false);
      expect(result.current.currentPage).toBe(2);
    });

    expect(window.location.search).toBe("?page=2");
  });

  it("存在しない（範囲外のページ番号・無効なパラメータを含む）URLでは404エラーになる", async () => {
    const expected404 = {
      status: 404,
      message: "ユーザーが見つかりませんでした",
    };

    setLocation("?page=6");

    const { result: outOfRangeResult } = renderHook(() => useUsers());

    await waitFor(() => {
      expect(outOfRangeResult.current.isLoading).toBe(false);
      expect(outOfRangeResult.current.error).toEqual(expected404);
    });

    expect(outOfRangeResult.current.users).toHaveLength(0);
    expect(window.location.search).toBe("?page=6");

    setLocation("?page=abc");

    const { result: invalidPageResult } = renderHook(() => useUsers());

    await waitFor(() => {
      expect(invalidPageResult.current.isLoading).toBe(false);
      expect(invalidPageResult.current.error).toEqual(expected404);
    });

    expect(invalidPageResult.current.users).toHaveLength(0);
    expect(window.location.search).toBe("?page=abc");
  });

  it("500エラー時はエラーメッセージを保持する", async () => {
    server.use(
      http.get(USERS_API_URL, () => HttpResponse.json(null, { status: 500 })),
    );

    const { result } = renderHook(() => useUsers());

    await waitFor(() => {
      expect(result.current.isLoading).toBe(false);
      expect(result.current.error).toEqual({
        status: 500,
        message: "サーバーエラーが発生しました",
      });
    });

    expect(result.current.users).toHaveLength(0);
  });
});
