import { USERS_API_URL } from "../config/api.ts";
import type {
  FetchUsersError,
  FetchUsersParams,
  UsersResponse,
} from "../types/user.ts";
import { DEFAULT_PAGE_NUMBER, DEFAULT_PAGE_SIZE } from "../types/user.ts";

const ErrorMessages = {
  notFound: "ユーザーが見つかりませんでした",
  serverError: "サーバーエラーが発生しました",
  default: "データの取得に失敗しました",
};

/**
 * HTTP ステータスに応じたエラーメッセージを返す
 */
const getErrorMessage = (status: number): string => {
  if (status === 404) {
    return ErrorMessages.notFound;
  }
  if (status === 500) {
    return ErrorMessages.serverError;
  }
  return ErrorMessages.default;
};

/**
 * ユーザーリストをページ単位で取得する
 * @param params - page / pageSize（省略時は 1 / 10）
 * @returns ユーザー一覧と総件数
 * @throws {FetchUsersError} 404, 500 など HTTP エラー時
 */
export const fetchUsers = async (
  params: FetchUsersParams = {},
): Promise<UsersResponse> => {
  const page = params.page ?? DEFAULT_PAGE_NUMBER;
  const pageSize = params.pageSize ?? DEFAULT_PAGE_SIZE;

  const searchParams = new URLSearchParams({
    page: String(page),
    pageSize: String(pageSize),
  });

  const response = await fetch(`${USERS_API_URL}?${searchParams.toString()}`);

  if (!response.ok) {
    const error: FetchUsersError = {
      status: response.status,
      message: getErrorMessage(response.status),
    };
    throw error;
  }

  const data: UsersResponse = await response.json();
  return data;
};
