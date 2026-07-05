export const API_BASE_URL =
  import.meta.env.VITE_API_BASE_URL ?? "http://localhost:4000";

/** ユーザーリスト取得エンドポイント */
export const USERS_API_URL = `${API_BASE_URL}/users`;
