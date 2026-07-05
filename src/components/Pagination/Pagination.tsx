import { clsx } from "clsx";
import { DEFAULT_PAGE_NUMBER } from "../../types/user.ts";
import styles from "./_styles/_Pagination.module.css";

interface PaginationProps {
  currentPage: number;
  totalPages: number;
  isLoading: boolean;
  onFirst: () => void;
  onPrevious: () => void;
  onNext: () => void;
  onLast: () => void;
  onGoToPage: (page: number) => void;
}

interface ButtonClassNameOptions {
  isDisabled?: boolean;
  isCurrent?: boolean;
}

export const Pagination = ({
  currentPage,
  totalPages,
  isLoading,
  onFirst,
  onPrevious,
  onNext,
  onLast,
  onGoToPage,
}: PaginationProps) => {
  const isFirstPage = currentPage === DEFAULT_PAGE_NUMBER;
  const isLastPage = currentPage >= totalPages;
  const pageNumbers = Array.from(
    { length: totalPages },
    (_, index) => index + 1,
  );

  /**
   * ボタン種別に応じた className を返す。
   * 現在地は `isCurrent`、無効時（先頭/末尾/ローディング）は `isDisabled`。
   */
  const getButtonClassName = ({
    isDisabled = false,
    isCurrent = false,
  }: ButtonClassNameOptions) =>
    clsx(styles.button, {
      [styles.isCurrent]: isCurrent,
      [styles.isDisabled]: !isCurrent && (isDisabled || isLoading),
    });

  return (
    <nav className={styles.pagination} aria-label="ページネーション">
      <button
        type="button"
        className={getButtonClassName({ isDisabled: isFirstPage })}
        data-pagination="first"
        onClick={onFirst}
        disabled={isFirstPage || isLoading}
      >
        First
      </button>
      <button
        type="button"
        className={getButtonClassName({ isDisabled: isFirstPage })}
        data-pagination="previous"
        onClick={onPrevious}
        disabled={isFirstPage || isLoading}
      >
        Previous
      </button>
      {pageNumbers.map((page) => {
        const isCurrent = page === currentPage;

        return (
          <button
            key={page}
            type="button"
            className={getButtonClassName({ isCurrent })}
            data-pagination={page}
            onClick={() => onGoToPage(page)}
            disabled={isCurrent || isLoading}
            aria-current={isCurrent ? "page" : undefined}
          >
            {page}
          </button>
        );
      })}
      <button
        type="button"
        className={getButtonClassName({ isDisabled: isLastPage })}
        data-pagination="next"
        onClick={onNext}
        disabled={isLastPage || isLoading}
      >
        Next
      </button>
      <button
        type="button"
        className={getButtonClassName({ isDisabled: isLastPage })}
        data-pagination="last"
        onClick={onLast}
        disabled={isLastPage || isLoading}
      >
        Last
      </button>
    </nav>
  );
};
