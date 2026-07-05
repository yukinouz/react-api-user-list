import { useEffect, useState } from "react";
import { fetchUsers } from "../api/fetchUsers.ts";
import type { FetchUsersError, User } from "../types/user.ts";
import {
  DEFAULT_PAGE_NUMBER,
  DEFAULT_PAGE_SIZE,
  isFetchUsersError,
} from "../types/user.ts";
import { usePageQuery } from "./usePageQuery.ts";

/** useUsers フックの戻り値 */
export interface UseUsersReturn {
  users: User[];
  totalCount: number;
  currentPage: number;
  isLoading: boolean;
  error: FetchUsersError | null;
  totalPages: number;
  setCurrentPage: (page: number) => void;
  goToFirstPage: () => void;
  goToPreviousPage: () => void;
  goToNextPage: () => void;
  goToLastPage: () => void;
}

const UNEXPECTED_ERROR_MESSAGE = "予期しないエラーが発生しました";

/**
 * ユーザーリストの取得とページ状態を管理する
 */
export const useUsers = (): UseUsersReturn => {
  const { page: currentPage, setPage } = usePageQuery();
  const [users, setUsers] = useState<User[]>([]);
  const [totalCount, setTotalCount] = useState(0);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<FetchUsersError | null>(null);

  const totalPages = Math.max(1, Math.ceil(totalCount / DEFAULT_PAGE_SIZE));

  useEffect(() => {
    // race condition 対策
    // ページ変更後に返ってきた古い fetch の結果で state を上書きしないためのフラグ
    let isCancelled = false;

    const loadUsers = async () => {
      setIsLoading(true);
      setError(null);

      try {
        const data = await fetchUsers({
          page: currentPage,
          pageSize: DEFAULT_PAGE_SIZE,
        });

        if (isCancelled) {
          return;
        }

        setUsers(data.users);
        setTotalCount(data.totalCount);
      } catch (caughtError) {
        if (isCancelled) {
          return;
        }

        if (isFetchUsersError(caughtError)) {
          setError(caughtError);
        } else {
          setError({
            status: 0,
            message: UNEXPECTED_ERROR_MESSAGE,
          });
        }

        setUsers([]);
      } finally {
        if (!isCancelled) {
          setIsLoading(false);
        }
      }
    };

    void loadUsers();

    // cleanup
    return () => {
      isCancelled = true;
    };
  }, [currentPage]);

  const goToFirstPage = () => {
    setPage(DEFAULT_PAGE_NUMBER);
  };

  const goToPreviousPage = () => {
    if (currentPage > DEFAULT_PAGE_NUMBER) {
      setPage(currentPage - 1);
    }
  };

  const goToNextPage = () => {
    if (currentPage < totalPages) {
      setPage(currentPage + 1);
    }
  };

  const goToLastPage = () => {
    setPage(totalPages);
  };

  return {
    users,
    totalCount,
    currentPage,
    isLoading,
    error,
    totalPages,
    setCurrentPage: setPage,
    goToFirstPage,
    goToPreviousPage,
    goToNextPage,
    goToLastPage,
  };
};
