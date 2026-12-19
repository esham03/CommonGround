# CommonGround Frontend (`apps/web`)

Next.js (App Router) + TypeScript + Tailwind CSS frontend for **CommonGround** (Phase 1).

## Required Software

- **Node.js** 20+ and **npm** 10+
- **CommonGround FastAPI Backend** (`apps/api`) running locally or on a reachable host

## Installation

```powershell
cd apps/web
npm install
```

## Environment Variables

Copy `.env.example` to `.env.local` and set the backend URL:

```env
NEXT_PUBLIC_API_URL=http://localhost:8000
```

> `.env.local` is ignored by Git and must never be committed.

## Development & Production Commands

```powershell
# Start development server (http://localhost:3000)
npm run dev

# TypeScript check
npx tsc --noEmit

# Run unit & integration tests (Vitest + React Testing Library)
npm test

# Production build
npm run build

# Start production server
npm run start

# Dependency security audit
npm audit
```

## Authentication Workflow

1. **Register** (`/register`): Submits `POST /auth/register` with `{ name, email, password }`. Validates name, email format, password length (`>= 8`), and password confirmation.
2. **Login** (`/login`): Submits `POST /auth/login` with `{ email, password }`, receives `{ access_token, token_type }`, stores the bearer token in `localStorage` (`commonground_access_token`), and fetches the user profile via `GET /auth/me`.
3. **Session Restoration**: `AuthProvider` checks the stored token on mount, discards expired tokens client-side, and restores the user session from `GET /auth/me`.
4. **Protected Routes**: `ProtectedRoute` and `DashboardLayout` prevent protected content from flashing and redirect unauthenticated users to `/login`.
5. **Logout**: Clears local auth state and `localStorage` token, then redirects to `/login`.

## Folder Structure

```text
apps/web/src/
├── app/
│   ├── layout.tsx              # Root layout with AuthProvider
│   ├── page.tsx                # Landing page / auth redirect
│   ├── globals.css             # Tailwind CSS v4 styles
│   ├── login/page.tsx          # Login page
│   ├── register/page.tsx       # Registration page
│   ├── dashboard/page.tsx      # Protected dashboard overview
│   ├── teams/                  # Teams list, create, detail pages
│   └── projects/               # Projects list, create, detail pages
├── components/
│   ├── auth/ProtectedRoute.tsx
│   ├── layout/{DashboardLayout,Navbar,Sidebar}.tsx
│   └── ui/{AccessDenied,Button,EmptyState,ErrorMessage,Input,Loading,RoleBadge}.tsx
├── lib/
│   ├── api.ts                  # Centralized Axios client & error normalization
│   ├── auth.ts                 # Auth API helpers & JWT expiry check
│   ├── AuthContext.tsx         # Global AuthProvider & useAuth hook
│   ├── permissions.ts          # Role-aware UI helpers (owner/editor/member/viewer)
│   ├── teams.ts                # Team API client (proposed endpoints)
│   └── projects.ts             # Project API client (proposed endpoints)
├── types/
│   ├── auth.ts
│   ├── team.ts
│   └── project.ts
└── __tests__/                  # Vitest + React Testing Library test suite
```

## Known Limitations

- **Token Storage**: The current backend returns a bearer JWT in the JSON response body without HttpOnly cookie support or a `/auth/logout` revocation endpoint. Tokens are stored in `localStorage` for Phase 1 development; HttpOnly cookies + refresh/revocation are recommended before production.
- **Teams, Projects, and RBAC**: Backend endpoints for `/teams`, `/projects`, and non-stub RBAC enforcement are not yet implemented in `apps/api`. The frontend handles `404`/`NETWORK_ERROR` gracefully with empty/unavailable states and documents the required contracts in `docs/person-a-backend-requirements.md`.
