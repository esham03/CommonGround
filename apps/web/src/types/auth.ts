export type Role = "owner" | "editor" | "member" | "viewer";

export interface User {
  id: number;
  name: string;
  email: string;
  is_active: boolean;
}

export interface RegisterRequest {
  name: string;
  email: string;
  password: string;
}

export interface LoginRequest {
  email: string;
  password: string;
}

export interface TokenResponse {
  access_token: string;
  token_type: string;
}
