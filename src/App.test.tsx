import { render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { afterEach, beforeEach, describe, expect, it } from "vitest";
import App from "./App.tsx";
import { mockUsers } from "./data/mockUsers.ts";
import { stableUsersHandler } from "./test/helpers/stableUsersHandler.ts";
import { server } from "./test/setupTests.ts";

const setLocation = (search: string) => {
  window.history.replaceState(null, "", `/${search}`);
};

describe("App", () => {
  beforeEach(() => {
    setLocation("");
    server.use(stableUsersHandler);
  });

  afterEach(() => {
    setLocation("");
  });

  describe("ページ番号クリックと URL 連動", () => {
    it("ページ番号クリックで URL が ?page=N に更新される", async () => {
      const user = userEvent.setup();
      const page3FirstUser = mockUsers[20];

      render(<App />);

      await waitFor(() => {
        expect(screen.getByText(mockUsers[0].name)).toBeInTheDocument();
      });

      expect(window.location.search).toBe("");

      await user.click(screen.getByRole("button", { name: "3" }));

      await waitFor(() => {
        expect(window.location.search).toBe("?page=3");
        expect(screen.getByText(page3FirstUser.name)).toBeInTheDocument();
      });

      expect(screen.getByRole("button", { name: "3" })).toHaveAttribute(
        "aria-current",
        "page",
      );
    });
  });
});
