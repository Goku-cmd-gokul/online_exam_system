const API_URL = "http://localhost:5000/api";

export type ApiResponse<T> = {
  success: boolean;
  message?: string;
  data: T;
};

function getToken(): string | null {
  if (typeof window === "undefined") {
    return null;
  }

  return localStorage.getItem("exam_token");
}

export function setToken(token: string): void {
  localStorage.setItem("exam_token", token);
}

export function removeToken(): void {
  if (typeof window !== "undefined") {
    localStorage.removeItem("exam_token");
    localStorage.removeItem("exam_user");
  }
}

async function request<T>(
  endpoint: string,
  options: RequestInit = {},
): Promise<T> {
  const token = getToken();

  const headers = new Headers(options.headers);

  headers.set("Content-Type", "application/json");

  if (token) {
    headers.set("Authorization", `Bearer ${token}`);
  }

  const response = await fetch(`${API_URL}${endpoint}`, {
    ...options,
    headers,
  });

  let result: ApiResponse<T>;

  try {
    result = await response.json();
  } catch {
    throw new Error("Invalid response from server");
  }

  if (!response.ok || !result.success) {
    if (response.status === 401) {
      removeToken();
    }

    throw new Error(result.message || "Request failed");
  }

  return result.data;
}

export const backendApi = {
  get<T>(endpoint: string): Promise<T> {
    return request<T>(endpoint, {
      method: "GET",
    });
  },

  post<T>(endpoint: string, body?: unknown): Promise<T> {
    const options: RequestInit = {
      method: "POST",
    };

    if (body !== undefined) {
      options.body = JSON.stringify(body);
    }

    return request<T>(endpoint, options);
  },

  put<T>(endpoint: string, body?: unknown): Promise<T> {
    const options: RequestInit = {
      method: "PUT",
    };

    if (body !== undefined) {
      options.body = JSON.stringify(body);
    }

    return request<T>(endpoint, options);
  },

  delete<T>(endpoint: string): Promise<T> {
    return request<T>(endpoint, {
      method: "DELETE",
    });
  },
};

export { getToken };