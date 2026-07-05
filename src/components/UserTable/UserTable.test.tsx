import { render, screen, within } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { mockUsersPage1 } from "../../data/mockUsers.ts";
import type { FetchUsersError } from "../../types/user.ts";
import { UserTable } from "./UserTable.tsx";

const mockError: FetchUsersError = {
  status: 404,
  message: "ユーザーが見つかりませんでした",
};

describe("UserTable", () => {
  it("ユーザーデータを10件表示する", () => {
    render(<UserTable users={mockUsersPage1} isLoading={false} error={null} />);

    const table = screen.getByRole("table");
    const rows = within(table).getAllByRole("row");

    // ヘッダー行1 + データ行10
    expect(rows).toHaveLength(11);
    expect(screen.getByText("1")).toBeInTheDocument();
    expect(screen.getByText(mockUsersPage1[0].name)).toBeInTheDocument();
  });

  it("ローディング中はメッセージを表示しテーブルは非表示", () => {
    render(<UserTable users={[]} isLoading={true} error={null} />);

    expect(screen.getByText("読み込み中...")).toBeInTheDocument();
    expect(screen.queryByRole("table")).not.toBeInTheDocument();
  });

  it("エラー時は alert でメッセージを表示しテーブルは非表示", () => {
    render(<UserTable users={[]} isLoading={false} error={mockError} />);

    expect(screen.getByRole("alert")).toHaveTextContent(
      "ユーザーが見つかりませんでした",
    );
    expect(screen.queryByRole("table")).not.toBeInTheDocument();
  });

  it("空状態ではメッセージを表示しテーブルは非表示", () => {
    render(<UserTable users={[]} isLoading={false} error={null} />);

    expect(
      screen.getByText("ユーザーが見つかりませんでした"),
    ).toBeInTheDocument();
    expect(screen.queryByRole("table")).not.toBeInTheDocument();
  });
});
