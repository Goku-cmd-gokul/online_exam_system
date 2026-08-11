/**
 * Consistent API envelope shared by every server function (controller layer)
 * and consumed by the client service layer.
 */
export type ApiResponse<T> =
  | { success: true; message: string; data: T; status: number }
  | { success: false; message: string; data: null; status: number };

export function ok<T>(data: T, message = "OK", status = 200): ApiResponse<T> {
  return { success: true, message, data, status };
}

export function fail(message: string, status = 500): ApiResponse<never> {
  return { success: false, message, data: null, status };
}