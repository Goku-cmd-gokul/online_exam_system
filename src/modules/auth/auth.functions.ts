import {
  backendApi,
  setToken,
} from "@/lib/backend-api";

export type AuthUser = {
  id: string;
  name: string;
  email: string;
  role: "ADMIN" | "STUDENT";
};

export type LoginResponse = {
  user: AuthUser;
  token: string;
};

export async function login(input: {
  email: string;
  password: string;
}): Promise<LoginResponse> {
  const result = await backendApi.post<LoginResponse>(
    "/auth/login",
    {
      email: input.email,
      password: input.password,
    },
  );

  setToken(result.token);

  localStorage.setItem(
    "exam_user",
    JSON.stringify(result.user),
  );

  return result;
}

export async function getMe(): Promise<{
  user: AuthUser;
}> {
  return backendApi.get<{
    user: AuthUser;
  }>("/auth/me");
}

export async function register(input: {
  name: string;
  email: string;
  password: string;
  role?: "ADMIN" | "STUDENT";
}) {
  return backendApi.post(
    "/auth/register",
    input,
  );
}