import { DEFAULT_PAGE_NUMBER } from "../types/user.ts";

const PAGE_QUERY_KEY = "page";

/**
 * URL の search 文字列から PAGE_QUERY_KEY を取得する。
 * 未指定のときは DEFAULT_PAGE_NUMBER を返す。
 * 指定ありのときは Number() の結果をそのまま返す（無効値の判定は API 応答に委ねる）。
 */
export const parsePageFromUrl = (search: string): number => {
  const pageParam = new URLSearchParams(search).get(PAGE_QUERY_KEY);

  if (pageParam === null) {
    return DEFAULT_PAGE_NUMBER;
  }

  return Number(pageParam);
};

/**
 * page 番号から URL の search 文字列を生成する。
 * 1 ページ目（DEFAULT_PAGE_NUMBER）のときはクエリを省略する。
 */
export const buildPageSearchString = (page: number): string => {
  if (page === DEFAULT_PAGE_NUMBER) {
    return "";
  }

  const searchParams = new URLSearchParams();
  searchParams.set(PAGE_QUERY_KEY, String(page));

  return `?${searchParams.toString()}`;
};
