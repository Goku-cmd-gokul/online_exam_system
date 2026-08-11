import { AppError, mapDatabaseError } from "./errors.server";
import { fail, type ApiResponse } from "./apiResponse";

/**
 * Wraps a controller body with centralized error handling so no stack trace,
 * SQL error or secret ever reaches the client.
 */
export async function handle<T>(run: () => Promise<ApiResponse<T>>): Promise<ApiResponse<T>> {
  try {
    return await run();
  } catch (error) {
    if (error instanceof AppError) return fail(error.message, error.status);
    const mapped = mapDatabaseError(error instanceof Error ? error.message : undefined);
    console.error("[api]", error);
    return fail(mapped.message, mapped.status);
  }
}