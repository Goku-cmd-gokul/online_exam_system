import { useQuery } from "@tanstack/react-query";

const API_URL = "http://localhost:5000/api";

export type CurrentUser = {
  id: string;
  name: string;
  email: string;
  role: "ADMIN" | "STUDENT";
};

type MeResponse = {
  success: boolean;
  data: {
    user: CurrentUser;
  };
};

export function useCurrentUser() {
  return useQuery<CurrentUser>({
    queryKey: ["me"],
    queryFn: async () => {
      const token = localStorage.getItem("examhub_token");

      if (!token) {
        throw new Error("Not authenticated");
      }

      const response = await fetch(`${API_URL}/auth/me`, {
        method: "GET",
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      const data = (await response.json()) as MeResponse;

      if (!response.ok || !data.success) {
        localStorage.removeItem("examhub_token");
        throw new Error("Authentication expired");
      }

      return data.data.user;
    },
    staleTime: 60_000,
    retry: false,
  });
}