import { act, renderHook } from "@testing-library/react";
import { afterEach, describe, expect, it } from "vitest";
import { usePageQuery } from "./usePageQuery.ts";

const setLocation = (search: string) => {
  window.history.replaceState(null, "", `/${search}`);
};

describe("usePageQuery", () => {
  afterEach(() => {
    setLocation("");
  });

  it("初回は URL から page を読み取る", () => {
    setLocation("?page=3");

    const { result } = renderHook(() => usePageQuery());

    expect(result.current.page).toBe(3);
  });

  it("setPage(2) で URL が ?page=2 になる", () => {
    const { result } = renderHook(() => usePageQuery());

    act(() => {
      result.current.setPage(2);
    });

    expect(result.current.page).toBe(2);
    expect(window.location.search).toBe("?page=2");
  });

  it("popstate で URL から page が更新される", () => {
    const { result } = renderHook(() => usePageQuery());

    act(() => {
      result.current.setPage(2);
    });

    act(() => {
      // jsdom では history.back() 後の location 更新が不安定なため、
      // 戻った後の URL 変化を再現して popstate を発火する
      window.history.replaceState(null, "", "/");
      window.dispatchEvent(new PopStateEvent("popstate"));
    });

    expect(result.current.page).toBe(1);
    expect(window.location.search).toBe("");
  });

  it("同じ page を setPage しても URL は変わらない", () => {
    const { result } = renderHook(() => usePageQuery());

    act(() => {
      result.current.setPage(2);
    });

    const historyLengthAfterFirstSet = window.history.length;

    act(() => {
      result.current.setPage(2);
    });

    expect(result.current.page).toBe(2);
    expect(window.history.length).toBe(historyLengthAfterFirstSet);
  });
});
