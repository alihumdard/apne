import type { ApiErrorBody } from "./types";

/**
 * Transport-level error carrying Laravel's response body, so forms can map
 * `errors` onto fields and screens can distinguish 403/404/422 from a crash.
 */
export class ApiError extends Error {
  readonly status: number;
  readonly errors?: Record<string, string[]>;

  constructor(status: number, body: ApiErrorBody) {
    super(body.message);
    this.name = "ApiError";
    this.status = status;
    this.errors = body.errors;
  }

  static async from(response: Response): Promise<ApiError> {
    let body: ApiErrorBody = { message: response.statusText };
    try {
      body = (await response.json()) as ApiErrorBody;
    } catch {
      // Non-JSON error response — keep the status text.
    }
    return new ApiError(response.status, body);
  }

  get isValidationError() {
    return this.status === 422;
  }

  get isForbidden() {
    return this.status === 403;
  }

  get isNotFound() {
    return this.status === 404;
  }
}
