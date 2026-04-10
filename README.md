# NorthStar Secure Insurance Platform

NorthStar Insurance & Financial Services is a secure full-stack insurance platform built for the Modern Web Technologies Lab 10 specification.

## Included Features

- HTTPS-enabled Node.js + Express backend
- JWT authentication with expiration
- Logout with token revocation
- Comprehensive user profile management
- Role-based access control with admin-managed role assignment
- Ownership validation for customer data access
- Policy, amendment, reduction, and claim workflows
- Next.js frontend with customer, internal, and admin portals

## Project Structure

```text
lab 10/
  backend/
  frontend/
  keycloak/
  docs/
```

## Lab 10 Docker Deployment (Backend + Frontend + MongoDB + Keycloak)

### Prerequisites

- Docker Desktop installed and running
- Ports `3000`, `4000`, `8080`, and `27017` available

### Start All Containers

Run from project root:

```powershell
docker compose up --build -d
```

### Stop Containers

```powershell
docker compose down
```

To also remove MongoDB persisted volume:

```powershell
docker compose down -v
```

### Service URLs

- Frontend: `http://localhost:3000`
- Backend API: `http://localhost:4000`
- Backend health + integration status: `http://localhost:4000/api/health`
- Keycloak: `http://localhost:8080`
- MongoDB: `mongodb://admin:admin123@localhost:27017/insurance?authSource=admin`

### Default Container Credentials

- MongoDB root user: `admin`
- MongoDB root password: `admin123`
- Keycloak admin username: `admin`
- Keycloak admin password: `admin123`

### Keycloak Realm Import

Keycloak auto-imports the realm file at startup:

- `keycloak/realm-insurance.json`

Imported realm and clients:

- Realm: `insurance-platform`
- Public client: `insurance-frontend`
- Confidential client: `insurance-backend` (secret: `backend-client-secret`)

### Container Integrations Implemented

- Frontend container calls backend via `NEXT_PUBLIC_API_URL` (host access URL).
- Backend container integrates with MongoDB using `MONGODB_URI`.
- Backend container checks Keycloak realm OpenID configuration using `KEYCLOAK_BASE_URL` + `KEYCLOAK_REALM`.
- Health endpoint reports infrastructure state in `infrastructure.mongodb` and `infrastructure.keycloak`.

## Sample Users

| Username | Password | Role |
| --- | --- | --- |
| `admin` | `Admin123!` | `admin` |
| `jane.customer` | `Customer123!` | `customer` |
| `sam.customer` | `Customer123!` | `customer` |
| `alice.agent` | `Agent123!` | `agent` |
| `ursula.underwriter` | `Underwriter123!` | `underwriter` |
| `carl.adjuster` | `Adjuster123!` | `claims_adjuster` |
| `casey.support` | `Support123!` | `customer_service` |
| `claire.compliance` | `Compliance123!` | `compliance_officer` |

## Backend Setup

```powershell
cd backend
npm install
Copy-Item .env.example .env
openssl req -x509 -newkey rsa:2048 -nodes -keyout certs/server.key -out certs/server.crt -days 365 -subj "/CN=localhost"
npm run dev
```

Backend URL: `https://localhost:4000`

## Frontend Setup

```powershell
cd frontend
npm install
Copy-Item .env.local.example .env.local
npm run dev
```

Frontend URL: `https://localhost:3000`

## JWT and Logout Flow

1. User logs in through `POST /api/auth/login`.
2. Backend validates the password hash and signs a JWT.
3. Frontend stores the token and includes it in the `Authorization` header.
4. Logout calls `POST /api/auth/logout`.
5. The backend revokes the current token in an in-memory denylist and the frontend clears local auth state.

## User Profile and RBAC Summary

- Authentication data and business profile data are separated logically.
- Customers can update only selected personal fields on their own profile.
- Admins can create users, activate or deactivate accounts, and assign roles.
- Customers can access only their own policies, claims, amendments, and reductions.


