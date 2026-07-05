import { http, HttpResponse } from "msw";
import { USERS_API_URL } from "../config/api.ts";
import { mockUsers } from "../data/mockUsers.ts";

export const handlers = [
  http.get(USERS_API_URL, ({ request }) => {
    if (Math.random() < 0.01) {
      return HttpResponse.json(null, {
        status: 500,
      });
    }
    const url = new URL(request.url);
    const page = Number(url.searchParams.get("page") || "1");
    const pageSize = Number(url.searchParams.get("pageSize") || "10");
    const users = mockUsers.slice((page - 1) * pageSize, page * pageSize);

    if (users.length === 0) {
      return HttpResponse.json(
        {
          totalCount: mockUsers.length,
          users: [],
        },
        {
          status: 404,
        },
      );
    }

    return HttpResponse.json({
      totalCount: mockUsers.length,
      users,
    });
  }),
];
