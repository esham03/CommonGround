import React from "react";
import "@testing-library/jest-dom/vitest";
import { beforeEach, describe, expect, it, vi } from "vitest";
import { fireEvent, render, screen, waitFor } from "@testing-library/react";
import { ApiError } from "@/lib/api";
import { AuthProvider } from "@/lib/AuthContext";
import LoginPage from "@/app/login/page";
import RegisterPage from "@/app/register/page";
import DashboardPage from "@/app/dashboard/page";

const replaceMock = vi.fn();
const pushMock = vi.fn();
let searchParamMap: Record<string, string> = {};

vi.mock("next/navigation", () => ({
  useRouter: () => ({
    replace: replaceMock,
    push: pushMock,
  }),
  usePathname: () => "/dashboard",
  useSearchParams: () => ({
    get: (key: string) => searchParamMap[key] ?? null,
  }),
}));

const registerUserMock = vi.fn();
const loginUserMock = vi.fn();
const fetchCurrentUserMock = vi.fn();
const logoutUserMock = vi.fn();
const getAuthTokenMock = vi.fn();
const isTokenExpiredMock = vi.fn();

vi.mock("@/lib/auth", () => ({
  registerUser: (...args: unknown[]) => registerUserMock(...args),
  loginUser: (...args: unknown[]) => loginUserMock(...args),
  fetchCurrentUser: (...args: unknown[]) => fetchCurrentUserMock(...args),
  logoutUser: (...args: unknown[]) => logoutUserMock(...args),
  getAuthToken: () => getAuthTokenMock(),
  isTokenExpired: (token: string) => isTokenExpiredMock(token),
}));

vi.mock("@/lib/teams", () => ({
  listTeams: vi.fn().mockRejectedValue(new ApiError("Not Found", 404, "NOT_FOUND")),
}));

vi.mock("@/lib/projects", () => ({
  listProjects: vi.fn().mockRejectedValue(new ApiError("Not Found", 404, "NOT_FOUND")),
}));

describe("Authentication flows", () => {
  beforeEach(() => {
    vi.clearAllMocks();
    searchParamMap = {};
    getAuthTokenMock.mockReturnValue(null);
    isTokenExpiredMock.mockReturnValue(false);
  });

  it("validates empty login fields", async () => {
    render(
      <AuthProvider>
        <LoginPage />
      </AuthProvider>
    );

    const submit = await screen.findByRole("button", { name: /sign in/i });
    fireEvent.click(submit);

    expect(await screen.findByText("Email is required.")).toBeInTheDocument();
    expect(screen.getByText("Password is required.")).toBeInTheDocument();
    expect(loginUserMock).not.toHaveBeenCalled();
  });

  it("shows invalid credentials error on failed login", async () => {
    loginUserMock.mockRejectedValueOnce(
      new ApiError("Invalid email or password", 401, "UNAUTHORIZED")
    );

    render(
      <AuthProvider>
        <LoginPage />
      </AuthProvider>
    );

    fireEvent.change(await screen.findByLabelText(/email/i), {
      target: { value: "user@example.com" },
    });
    fireEvent.change(screen.getByLabelText(/password/i), {
      target: { value: "wrongpass" },
    });
    fireEvent.click(screen.getByRole("button", { name: /sign in/i }));

    expect(await screen.findByText("Invalid email or password")).toBeInTheDocument();
  });

  it("logs in and redirects to /dashboard", async () => {
    loginUserMock.mockResolvedValueOnce({
      access_token: "jwt-token",
      token_type: "bearer",
    });
    fetchCurrentUserMock.mockResolvedValueOnce({
      id: 1,
      name: "Alice",
      email: "alice@example.com",
      is_active: true,
    });

    render(
      <AuthProvider>
        <LoginPage />
      </AuthProvider>
    );

    fireEvent.change(await screen.findByLabelText(/email/i), {
      target: { value: "alice@example.com" },
    });
    fireEvent.change(screen.getByLabelText(/password/i), {
      target: { value: "Password123!" },
    });
    fireEvent.click(screen.getByRole("button", { name: /sign in/i }));

    await waitFor(() => {
      expect(replaceMock).toHaveBeenCalledWith("/dashboard");
    });
  });

  it("validates password confirmation mismatch and duplicate email on registration", async () => {
    registerUserMock.mockRejectedValueOnce(
      new ApiError("Email already registered", 400, "BAD_REQUEST")
    );

    render(
      <AuthProvider>
        <RegisterPage />
      </AuthProvider>
    );

    fireEvent.change(await screen.findByLabelText(/^name/i), {
      target: { value: "Alice" },
    });
    fireEvent.change(screen.getByLabelText(/email/i), {
      target: { value: "alice@example.com" },
    });
    fireEvent.change(screen.getByLabelText(/^password$/i), {
      target: { value: "Password123!" },
    });
    fireEvent.change(screen.getByLabelText(/confirm password/i), {
      target: { value: "Mismatch123!" },
    });
    fireEvent.click(screen.getByRole("button", { name: /create account/i }));

    expect(await screen.findByText("Passwords do not match.")).toBeInTheDocument();

    fireEvent.change(screen.getByLabelText(/confirm password/i), {
      target: { value: "Password123!" },
    });
    fireEvent.click(screen.getByRole("button", { name: /create account/i }));

    expect(await screen.findByText("Email already registered")).toBeInTheDocument();
  });

  it("redirects unauthenticated users away from /dashboard", async () => {
    getAuthTokenMock.mockReturnValue(null);

    render(
      <AuthProvider>
        <DashboardPage />
      </AuthProvider>
    );

    await waitFor(() => {
      expect(replaceMock).toHaveBeenCalledWith("/login");
    });
  });

  it("restores authenticated session on /dashboard and supports logout", async () => {
    getAuthTokenMock.mockReturnValue("valid-token");
    isTokenExpiredMock.mockReturnValue(false);
    fetchCurrentUserMock.mockResolvedValueOnce({
      id: 1,
      name: "Alice",
      email: "alice@example.com",
      is_active: true,
    });

    render(
      <AuthProvider>
        <DashboardPage />
      </AuthProvider>
    );

    expect(await screen.findByText("Welcome back, Alice")).toBeInTheDocument();

    fireEvent.click(screen.getByRole("button", { name: /logout/i }));
    expect(logoutUserMock).toHaveBeenCalled();
    expect(replaceMock).toHaveBeenCalledWith("/login");
  });
});
