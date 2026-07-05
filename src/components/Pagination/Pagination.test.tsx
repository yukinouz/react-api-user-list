import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";
import { Pagination } from "./Pagination.tsx";

interface RenderPaginationOptions {
  currentPage?: number;
  totalPages?: number;
  isLoading?: boolean;
}

const renderPagination = ({
  currentPage = 2,
  totalPages = 5,
  isLoading = false,
}: RenderPaginationOptions = {}) => {
  const onFirst = vi.fn();
  const onPrevious = vi.fn();
  const onNext = vi.fn();
  const onLast = vi.fn();
  const onGoToPage = vi.fn();

  render(
    <Pagination
      currentPage={currentPage}
      totalPages={totalPages}
      isLoading={isLoading}
      onFirst={onFirst}
      onPrevious={onPrevious}
      onNext={onNext}
      onLast={onLast}
      onGoToPage={onGoToPage}
    />,
  );

  return { onFirst, onPrevious, onNext, onLast, onGoToPage };
};

describe("Pagination", () => {
  describe("First / Previous / Next / Last", () => {
    it("4つのボタンが表示され、それぞれ data-pagination 属性を持つ", () => {
      renderPagination();

      const firstButton = screen.getByRole("button", { name: "First" });
      const previousButton = screen.getByRole("button", { name: "Previous" });
      const nextButton = screen.getByRole("button", { name: "Next" });
      const lastButton = screen.getByRole("button", { name: "Last" });

      expect(firstButton).toHaveAttribute("data-pagination", "first");
      expect(previousButton).toHaveAttribute("data-pagination", "previous");
      expect(nextButton).toHaveAttribute("data-pagination", "next");
      expect(lastButton).toHaveAttribute("data-pagination", "last");
    });

    it("Next クリックで onNext が呼ばれる", async () => {
      const user = userEvent.setup();
      const { onNext } = renderPagination();

      await user.click(screen.getByRole("button", { name: "Next" }));

      expect(onNext).toHaveBeenCalledOnce();
    });

    it("1ページ目では First と Previous が無効、Next と Last が有効", () => {
      renderPagination({ currentPage: 1, totalPages: 5 });

      expect(screen.getByRole("button", { name: "First" })).toBeDisabled();
      expect(screen.getByRole("button", { name: "Previous" })).toBeDisabled();
      expect(screen.getByRole("button", { name: "Next" })).toBeEnabled();
      expect(screen.getByRole("button", { name: "Last" })).toBeEnabled();
    });

    it("最終ページでは Next と Last が無効、First と Previous が有効", () => {
      renderPagination({ currentPage: 5, totalPages: 5 });

      expect(screen.getByRole("button", { name: "Next" })).toBeDisabled();
      expect(screen.getByRole("button", { name: "Last" })).toBeDisabled();
      expect(screen.getByRole("button", { name: "First" })).toBeEnabled();
      expect(screen.getByRole("button", { name: "Previous" })).toBeEnabled();
    });

    it("ローディング中は4つのボタンすべてが無効", () => {
      renderPagination({ isLoading: true });

      expect(screen.getByRole("button", { name: "First" })).toBeDisabled();
      expect(screen.getByRole("button", { name: "Previous" })).toBeDisabled();
      expect(screen.getByRole("button", { name: "Next" })).toBeDisabled();
      expect(screen.getByRole("button", { name: "Last" })).toBeDisabled();
    });
  });

  describe("ページ番号ボタン", () => {
    it("totalPages 分のページ番号ボタンが表示され、data-pagination 属性を持つ", () => {
      renderPagination({ currentPage: 2, totalPages: 5 });

      expect(screen.getByRole("button", { name: "1" })).toHaveAttribute(
        "data-pagination",
        "1",
      );
      expect(screen.getByRole("button", { name: "2" })).toHaveAttribute(
        "data-pagination",
        "2",
      );
      expect(screen.getByRole("button", { name: "3" })).toHaveAttribute(
        "data-pagination",
        "3",
      );
      expect(screen.getByRole("button", { name: "4" })).toHaveAttribute(
        "data-pagination",
        "4",
      );
      expect(screen.getByRole("button", { name: "5" })).toHaveAttribute(
        "data-pagination",
        "5",
      );
    });

    it("現在地のボタンは aria-current を持ち disabled になる", () => {
      renderPagination({ currentPage: 2, totalPages: 5 });

      expect(screen.getByRole("button", { name: "2" })).toHaveAttribute(
        "aria-current",
        "page",
      );
      expect(screen.getByRole("button", { name: "2" })).toBeDisabled();
      expect(screen.getByRole("button", { name: "3" })).toBeEnabled();
    });

    it("ページ番号クリックで onGoToPage が呼ばれる", async () => {
      const user = userEvent.setup();
      const { onGoToPage } = renderPagination({
        currentPage: 2,
        totalPages: 5,
      });

      await user.click(screen.getByRole("button", { name: "3" }));

      expect(onGoToPage).toHaveBeenCalledOnce();
      expect(onGoToPage).toHaveBeenCalledWith(3);
    });

    it("ローディング中はページ番号ボタンも無効", () => {
      renderPagination({ isLoading: true, currentPage: 2, totalPages: 5 });

      expect(screen.getByRole("button", { name: "1" })).toBeDisabled();
      expect(screen.getByRole("button", { name: "2" })).toBeDisabled();
      expect(screen.getByRole("button", { name: "3" })).toBeDisabled();
      expect(screen.getByRole("button", { name: "4" })).toBeDisabled();
      expect(screen.getByRole("button", { name: "5" })).toBeDisabled();
    });
  });
});
