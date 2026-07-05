/** API が返す 1 件のユーザー */
export interface User {
  id: string;
  name: string;
}

/** GET /users のレスポンス */
export interface UsersResponse {
  totalCount: number;
  users: User[];
}

/** fetchUsers のクエリパラメータ */
export interface FetchUsersParams {
  page?: number;
  pageSize?: number;
}

/** 1 ページあたりの表示件数 */
export const DEFAULT_PAGE_SIZE = 10;

/** 初期ページ */
export const DEFAULT_PAGE_NUMBER = 1;

/** fetchUsers が throw するエラー */
export interface FetchUsersError {
  status: number;
  message: string;
}

/**
 * fetchUsers が throw する { status, message } 形式のエラーかどうかを判定する。
 * catch の値は unknown のため、実行時に型を確認してから FetchUsersError として扱う。
 */
export const isFetchUsersError = (error: unknown): error is FetchUsersError => {
  return (
    typeof error === "object" &&
    error !== null &&
    "status" in error &&
    typeof error.status === "number" &&
    "message" in error &&
    typeof error.message === "string"
  );
};
