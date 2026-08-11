import { toast } from "sonner";

import type { ApiResponse } from "@/modules/shared/apiResponse";

/**
 * Client side service helper: unwraps the API envelope and turns a failed
 * response into a thrown error so React Query can handle it.
 */
export async function unwrap<T>(promise: Promise<ApiResponse<T>>): Promise<T> {
  const response = await promise;
  if (!response.success) throw new Error(response.message);
  return response.data;
}

export function notifyError(error: unknown, fallback = "Something went wrong") {
  toast.error(error instanceof Error ? error.message : fallback);
}