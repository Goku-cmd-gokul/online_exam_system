/**
 * Application level error with an HTTP status code attached.
 * Services throw these; controllers translate them into API responses.
 */
export class AppError extends Error {
  public readonly status: number;

  constructor(message: string, status = 500) {
    super(message);
    this.name = "AppError";
    this.status = status;
  }
}

export const badRequest = (m = "Invalid request") => new AppError(m, 400);
export const unauthorized = (m = "Authentication required") => new AppError(m, 401);
export const forbidden = (m = "You are not allowed to perform this action") => new AppError(m, 403);
export const notFound = (m = "Resource not found") => new AppError(m, 404);
export const conflict = (m = "Resource already exists") => new AppError(m, 409);

/** Maps a raw postgres/RPC error message to a safe, user facing AppError. */
export function mapDatabaseError(message: string | undefined): AppError {
  const raw = message ?? "";
  if (raw.includes("FORBIDDEN")) return forbidden("You do not have access to this exam");
  if (raw.includes("UNAUTHENTICATED")) return unauthorized();
  if (raw.includes("ALREADY_SUBMITTED")) return conflict("This attempt has already been submitted");
  if (raw.includes("ATTEMPT_NOT_FOUND")) return notFound("Attempt not found");
  if (raw.includes("EXAM_NOT_AVAILABLE")) return forbidden("This exam is not available");
  if (raw.includes("EXAM_HAS_NO_QUESTIONS")) return badRequest("This exam has no questions yet");
  if (raw.includes("duplicate key")) return conflict("This record already exists");
  return new AppError("Something went wrong. Please try again.", 500);
}