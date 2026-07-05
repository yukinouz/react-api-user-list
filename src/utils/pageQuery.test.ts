import { describe, expect, it } from "vitest";
import { buildPageSearchString, parsePageFromUrl } from "./pageQuery.ts";

describe("parsePageFromUrl", () => {
  it("?page=2 のとき 2 を返す", () => {
    expect(parsePageFromUrl("?page=2")).toBe(2);
  });

  it("未指定のとき 1 を返す", () => {
    expect(parsePageFromUrl("")).toBe(1);
  });

  it("無効な値のとき NaN を返す", () => {
    expect(parsePageFromUrl("?page=abc")).toBeNaN();
  });
});

describe("buildPageSearchString", () => {
  it("1 ページ目のときクエリを省略する", () => {
    expect(buildPageSearchString(1)).toBe("");
  });

  it("2 ページ目のとき ?page=2 を返す", () => {
    expect(buildPageSearchString(2)).toBe("?page=2");
  });
});
