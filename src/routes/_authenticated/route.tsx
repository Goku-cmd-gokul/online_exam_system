import {
  createFileRoute,
  Outlet,
  redirect,
} from "@tanstack/react-router";

import { backendApi, getToken } from "@/lib/backend-api";

export const Route = createFileRoute("/_authenticated")({
  ssr: false,

  beforeLoad: async () => {
    const token = getToken();

    if (!token) {
      throw redirect({
        to: "/",
      });
    }

    try {
      const result = await backendApi.get<{
        user: {
          id: string;
          name: string;
          email: string;
          role: "ADMIN" | "STUDENT";
        };
      }>("/auth/me");

      return {
        user: result.user,
      };
    } catch {
      localStorage.removeItem("exam_token");
      localStorage.removeItem("exam_user");

      throw redirect({
        to: "/",
      });
    }
  },

  component: () => <Outlet />,
});