# CommonGround — Person A Backend Requirements

This document lists the verified existing backend contracts in `apps/api` and the missing endpoints/configuration required from **Person B** to unblock full Phase 1 integration.

---

## 1. Verified Existing Contracts (`apps/api`)

| Feature | Method & Path | Request Schema | Response Schema | Auth |
| --- | --- | --- | --- | --- |
| Health | `GET /health` | — | `{"status": "healthy"}` | None |
| Register | `POST /auth/register` | `{ "name": string, "email": string, "password": string }` | `201`: `{ "id": int, "name": string, "email": string, "is_active": bool }` | None |
| Login | `POST /auth/login` | `{ "email": string, "password": string }` (JSON) | `200`: `{ "access_token": string, "token_type": "bearer" }` | None |
| Current User | `GET /auth/me` | — | `200`: `{ "id": int, "name": string, "email": string, "is_active": bool }` | `Bearer <jwt>` |

---

## 2. Missing Backend Configuration & Endpoints (Proposed Contracts)

### 2.1 CORS Configuration (Required for Browser Requests)
- **File:** `apps/api/app/main.py`
- **Requirement:** Add FastAPI `CORSMiddleware` allowing `http://localhost:3000` (and configured frontend origins), `allow_methods=["*"]`, `allow_headers=["*"]`.
- **Affected Frontend Features:** All browser API calls from `apps/web`.

### 2.2 Team Management Endpoints

#### `GET /teams`
- **Auth:** `Bearer <jwt>` (`401` if invalid/missing)
- **Response (`200`):** `Team[]`
  ```json
  [
    {
      "id": 1,
      "name": "Core Platform",
      "description": "Optional description",
      "role": "owner",
      "owner_id": 1,
      "created_at": "2026-12-18T00:00:00Z"
    }
  ]
  ```
- **Affected Frontend:** `/dashboard`, `/teams`, `/projects/create`

#### `POST /teams`
- **Auth:** `Bearer <jwt>` (`401` if invalid/missing)
- **Request:** `{ "name": string, "description"?: string }`
- **Response (`201`):** `Team` object (assigning creator as `owner`)
- **Errors:** `422` validation error, `409`/`400` duplicate or invalid input
- **Affected Frontend:** `/teams/create`

#### `GET /teams/{team_id}`
- **Auth:** `Bearer <jwt>` + team membership check (`403` if not a member, `404` if not found)
- **Response (`200`):** `Team` object
- **Affected Frontend:** `/teams/[id]`

#### `GET /teams/{team_id}/members`
- **Auth:** `Bearer <jwt>` + team membership check (`403` if not a member)
- **Response (`200`):** `TeamMember[]` (`id`, `user_id`, `name`, `email`, `role`)
- **Affected Frontend:** `/teams/[id]`

### 2.3 Project Management Endpoints

#### `GET /projects`
- **Auth:** `Bearer <jwt>` (`401` if invalid/missing)
- **Response (`200`):** `Project[]`
  ```json
  [
    {
      "id": 1,
      "name": "Alignment Engine",
      "description": "Optional description",
      "team_id": 1,
      "team_name": "Core Platform",
      "role": "editor",
      "created_at": "2026-12-18T00:00:00Z"
    }
  ]
  ```
- **Affected Frontend:** `/dashboard`, `/projects`

#### `POST /projects`
- **Auth:** `Bearer <jwt>` + team role check (`owner`, `editor`, or `member`; `403` for `viewer` or non-member)
- **Request:** `{ "name": string, "description"?: string, "team_id": int }`
- **Response (`201`):** `Project` object
- **Errors:** `403` forbidden, `404` team not found, `422` validation error
- **Affected Frontend:** `/projects/create`

#### `GET /projects/{project_id}`
- **Auth:** `Bearer <jwt>` + project/team membership check (`403` if unauthorized, `404` if not found)
- **Response (`200`):** `Project` object
- **Affected Frontend:** `/projects/[id]`

#### `GET /projects/{project_id}/members`
- **Auth:** `Bearer <jwt>` + project/team membership check (`403` if unauthorized)
- **Response (`200`):** `ProjectMember[]` (`id`, `user_id`, `name`, `email`, `role`)
- **Affected Frontend:** `/projects/[id]`

### 2.4 RBAC Enforcement
- **File:** `apps/api/app/rbac.py`
- **Requirement:** Replace the `require_role` stub with real membership lookup against team/project role tables (`owner`, `editor`, `member`, `viewer`) and raise `403 Forbidden` when the user's role is insufficient.
