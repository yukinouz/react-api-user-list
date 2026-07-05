import type { FetchUsersError, User } from "../../types/user.ts";
import { Section } from "../Section/Section.tsx";
import styles from "./_styles/_UserTable.module.css";
import { clsx } from "clsx";

interface UserTableProps {
  users: User[];
  isLoading: boolean;
  error: FetchUsersError | null;
}

interface UserTableMessageComponentProps {
  children: string;
  isError?: boolean;
  isLoading?: boolean;
}

const LOADING_MESSAGE = "読み込み中...";
const EMPTY_MESSAGE = "ユーザーが見つかりませんでした";

/**
 * ローディング・エラー・空状態のメッセージを表示する
 */
const UserTableMessageComponent = ({
  children,
  isError = false,
  isLoading = false,
}: UserTableMessageComponentProps) => {
  return (
    <p
      className={clsx(isError ? styles.errorMessage : styles.message)}
      aria-busy={isLoading || undefined}
      role={isError ? "alert" : undefined}
    >
      {children}
    </p>
  );
};

const UserTableMessages = ({ isLoading, error, users }: UserTableProps) => {
  if (isLoading) {
    return (
      <UserTableMessageComponent isLoading>
        {LOADING_MESSAGE}
      </UserTableMessageComponent>
    );
  }

  if (error) {
    return (
      <UserTableMessageComponent isError>
        {error.message}
      </UserTableMessageComponent>
    );
  }

  if (users.length === 0) {
    return (
      <UserTableMessageComponent>{EMPTY_MESSAGE}</UserTableMessageComponent>
    );
  }

  return null;
};

/**
 * ユーザーリストのテーブルを表示する
 */
const UserTableContent = ({ users }: Pick<UserTableProps, "users">) => {
  return (
    <table>
      <thead>
        <tr>
          <th scope="col" className={styles.th}>
            ID
          </th>
          <th scope="col" className={styles.th}>
            Name
          </th>
        </tr>
      </thead>
      <tbody>
        {users.map((user) => (
          <tr key={user.id}>
            <td className={styles.td}>{user.id}</td>
            <td className={styles.td}>{user.name}</td>
          </tr>
        ))}
      </tbody>
    </table>
  );
};

export const UserTable = ({ users, isLoading, error }: UserTableProps) => {
  const shouldShowTable = !isLoading && !error && users.length > 0;

  return (
    <Section>
      <UserTableMessages isLoading={isLoading} error={error} users={users} />
      {shouldShowTable && <UserTableContent users={users} />}
    </Section>
  );
};
