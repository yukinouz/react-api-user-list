import "./App.css";
import { Pagination } from "./components/Pagination/Pagination.tsx";
import { UserTable } from "./components/UserTable/UserTable.tsx";
import { useUsers } from "./hooks/useUsers.ts";
import { Inner } from "./components/Inner/Inner.tsx";

function App() {
  const {
    users,
    currentPage,
    isLoading,
    error,
    totalPages,
    goToFirstPage,
    goToPreviousPage,
    goToNextPage,
    goToLastPage,
    setCurrentPage,
  } = useUsers();

  return (
    <main>
      <Inner>
        <h1>ユーザーリスト</h1>
        <UserTable users={users} isLoading={isLoading} error={error} />
        <Pagination
          currentPage={currentPage}
          totalPages={totalPages}
          isLoading={isLoading}
          onFirst={goToFirstPage}
          onPrevious={goToPreviousPage}
          onNext={goToNextPage}
          onLast={goToLastPage}
          onGoToPage={setCurrentPage}
        />
      </Inner>
    </main>
  );
}

export default App;
