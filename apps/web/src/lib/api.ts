import axios, { AxiosError, AxiosInstance, InternalAxiosRequestConfig } from "axios";

const TOKEN_STORAGE_KEY = "commonground_access_token";

export type ApiErrorCode =
  | "NETWORK_ERROR"
  | "TIMEOUT"
  | "BAD_REQUEST"
  | "UNAUTHORIZED"
  | "FORBIDDEN"
  | "NOT_FOUND"
  | "CONFLICT"
  | "VALIDATION_ERROR"
  | "SERVER_ERROR"
  | "UNKNOWN_ERROR";

export class ApiError extends Error {
  public readonly status: number;
  public readonly code: ApiErrorCode;
  public readonly details?: unknown;

  constructor(
    message: string,
    status: number,
    code: ApiErrorCode,
    details?: unknown
  ) {
    super(message);
    this.name = "ApiError";
    this.status = status;
    this.code = code;
    this.details = details;
  }
}

export function isApiError(error: unknown): error is ApiError {
  return error instanceof ApiError;
}

export function getStoredToken(): string | null {
  if (typeof window === "undefined") {
    return null;
  }
  try {
    return window.localStorage.getItem(TOKEN_STORAGE_KEY);
  } catch {
    return null;
  }
}

export function setStoredToken(token: string): void {
  if (typeof window === "undefined") {
    return;
  }
  try {
    window.localStorage.setItem(TOKEN_STORAGE_KEY, token);
  } catch {
    // Ignore storage quota or privacy-mode errors
  }
}

export function clearStoredToken(): void {
  if (typeof window === "undefined") {
    return;
  }
  try {
    window.localStorage.removeItem(TOKEN_STORAGE_KEY);
  } catch {
    // Ignore storage errors
  }
}

type UnauthorizedHandler = () => void;
let unauthorizedHandler: UnauthorizedHandler | null = null;

export function registerUnauthorizedHandler(handler: UnauthorizedHandler | null): void {
  unauthorizedHandler = handler;
}

interface FastApiValidationItem {
  loc?: Array<string | number>;
  msg?: string;
}

interface FastApiErrorPayload {
  detail?: string | FastApiValidationItem[];
  message?: string;
}

function extractErrorMessage(data: unknown, fallback: string): string {
  if (!data || typeof data !== "object") {
    return fallback;
  }
  const payload = data as FastApiErrorPayload;
  if (typeof payload.detail === "string" && payload.detail.trim().length > 0) {
    return payload.detail;
  }
  if (Array.isArray(payload.detail) && payload.detail.length > 0) {
    const messages = payload.detail
      .map((item) => {
        const field =
          Array.isArray(item.loc) && item.loc.length > 0
            ? String(item.loc[item.loc.length - 1])
            : "";
        if (field && item.msg) {
          return `${field}: ${item.msg}`;
        }
        return item.msg ?? "";
      })
      .filter((msg) => msg.length > 0);
    if (messages.length > 0) {
      return messages.join("; ");
    }
  }
  if (typeof payload.message === "string" && payload.message.trim().length > 0) {
    return payload.message;
  }
  return fallback;
}

function mapStatusToError(status: number, data: unknown): ApiError {
  switch (status) {
    case 400:
      return new ApiError(
        extractErrorMessage(data, "Bad request. Please check your input."),
        400,
        "BAD_REQUEST",
        data
      );
    case 401:
      return new ApiError(
        extractErrorMessage(data, "Authentication required or session expired."),
        401,
        "UNAUTHORIZED",
        data
      );
    case 403:
      return new ApiError(
        extractErrorMessage(data, "You do not have permission to perform this action."),
        403,
        "FORBIDDEN",
        data
      );
    case 404:
      return new ApiError(
        extractErrorMessage(data, "The requested resource was not found."),
        404,
        "NOT_FOUND",
        data
      );
    case 409:
      return new ApiError(
        extractErrorMessage(data, "This resource already exists."),
        409,
        "CONFLICT",
        data
      );
    case 422:
      return new ApiError(
        extractErrorMessage(data, "Validation failed. Please check the submitted fields."),
        422,
        "VALIDATION_ERROR",
        data
      );
    default:
      if (status >= 500) {
        return new ApiError(
          extractErrorMessage(data, "Server error. Please try again later."),
          status,
          "SERVER_ERROR",
          data
        );
      }
      return new ApiError(
        extractErrorMessage(data, "An unexpected error occurred."),
        status,
        "UNKNOWN_ERROR",
        data
      );
  }
}

export function getApiBaseUrl(): string {
  return process.env.NEXT_PUBLIC_API_URL || "http://localhost:8000";
}

export const apiClient: AxiosInstance = axios.create({
  baseURL: getApiBaseUrl(),
  timeout: 15000,
  headers: {
    "Content-Type": "application/json",
  },
});

apiClient.interceptors.request.use((config: InternalAxiosRequestConfig) => {
  const token = getStoredToken();
  if (token) {
    config.headers.set("Authorization", `Bearer ${token}`);
  }
  return config;
});

apiClient.interceptors.response.use(
  (response) => response,
  (error: AxiosError) => {
    if (!error.response) {
      if (error.code === "ECONNABORTED") {
        return Promise.reject(
          new ApiError(
            "Request timed out. Please check your connection and try again.",
            0,
            "TIMEOUT"
          )
        );
      }
      return Promise.reject(
        new ApiError(
          "Unable to reach the CommonGround backend server. Please verify it is running.",
          0,
          "NETWORK_ERROR"
        )
      );
    }

    const { status, data } = error.response;
    const requestUrl = error.config?.url ?? "";
    const isAuthEndpoint =
      requestUrl.includes("/auth/login") || requestUrl.includes("/auth/register");

    if (status === 401 && !isAuthEndpoint && unauthorizedHandler) {
      clearStoredToken();
      unauthorizedHandler();
    }

    return Promise.reject(mapStatusToError(status, data));
  }
);
