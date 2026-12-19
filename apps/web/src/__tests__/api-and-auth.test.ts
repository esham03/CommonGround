import { beforeEach, describe, expect, it, vi } from "vitest";
import {
  ApiError,
  clearStoredToken,
  getStoredToken,
  isApiError,
  setStoredToken,
} from "@/lib/api";
import { isTokenExpired } from "@/lib/auth";
import {
  canCreateProjectInTeam,
  canEditResource,
  canManageTeam,
} from "@/lib/permissions";

function createFakeJwt(payload: Record<string, unknown>): string {
  const header = Buffer.from(JSON.stringify({ alg: "HS256", typ: "JWT" })).toString("base64url");
  const body = Buffer.from(JSON.stringify(payload)).toString("base64url");
  return `${header}.${body}.signature`;
}

describe("API error & token utilities", () => {
  beforeEach(() => {
    window.localStorage.clear();
    vi.restoreAllMocks();
  });

  it("identifies ApiError instances via isApiError", () => {
    const err = new ApiError("Bad request", 400, "BAD_REQUEST");
    expect(isApiError(err)).toBe(true);
    expect(isApiError(new Error("Other"))).toBe(false);
  });

  it("stores, retrieves, and clears JWT tokens in localStorage", () => {
    expect(getStoredToken()).toBeNull();
    setStoredToken("sample-token");
    expect(getStoredToken()).toBe("sample-token");
    clearStoredToken();
    expect(getStoredToken()).toBeNull();
  });

  it("detects valid, expired, and malformed JWT tokens", () => {
    const futureExp = Math.floor(Date.now() / 1000) + 3600;
    const pastExp = Math.floor(Date.now() / 1000) - 60;

    expect(isTokenExpired(createFakeJwt({ sub: "1", exp: futureExp }))).toBe(false);
    expect(isTokenExpired(createFakeJwt({ sub: "1", exp: pastExp }))).toBe(true);
    expect(isTokenExpired("not-a-jwt")).toBe(true);
  });
});

describe("Role permission helpers", () => {
  it("enforces owner, editor, member, and viewer UI capabilities", () => {
    expect(canManageTeam("owner")).toBe(true);
    expect(canManageTeam("editor")).toBe(false);
    expect(canManageTeam("member")).toBe(false);
    expect(canManageTeam("viewer")).toBe(false);

    expect(canEditResource("owner")).toBe(true);
    expect(canEditResource("editor")).toBe(true);
    expect(canEditResource("member")).toBe(false);
    expect(canEditResource("viewer")).toBe(false);

    expect(canCreateProjectInTeam("owner")).toBe(true);
    expect(canCreateProjectInTeam("editor")).toBe(true);
    expect(canCreateProjectInTeam("member")).toBe(true);
    expect(canCreateProjectInTeam("viewer")).toBe(false);
  });
});
