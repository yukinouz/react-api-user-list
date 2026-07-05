import { useCallback, useEffect, useRef, useState } from "react";
import { buildPageSearchString, parsePageFromUrl } from "../utils/pageQuery.ts";

export interface UsePageQueryReturn {
  page: number;
  setPage: (page: number) => void;
}

const buildUrl = (page: number): string => {
  const search = buildPageSearchString(page);
  return `${window.location.pathname}${search}${window.location.hash}`;
};

/**
 * URL の `page` クエリとページ番号を双方向で同期する
 */
export const usePageQuery = (): UsePageQueryReturn => {
  const [page, setPageState] = useState(() =>
    parsePageFromUrl(window.location.search),
  );
  const pageRef = useRef(page);

  useEffect(() => {
    pageRef.current = page;
  }, [page]);

  const setPage = useCallback((nextPage: number) => {
    if (pageRef.current === nextPage) {
      return;
    }

    window.history.pushState(null, "", buildUrl(nextPage));
    pageRef.current = nextPage;
    setPageState(nextPage);
  }, []);

  useEffect(() => {
    const handlePopState = () => {
      const nextPage = parsePageFromUrl(window.location.search);
      pageRef.current = nextPage;
      setPageState(nextPage);
    };

    window.addEventListener("popstate", handlePopState);

    return () => {
      window.removeEventListener("popstate", handlePopState);
    };
  }, []);

  return { page, setPage };
};
