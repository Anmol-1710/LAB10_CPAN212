# NorthStar Secure Insurance Platform

NorthStar Insurance & Financial Services is a secure full-stack insurance platform built for the Modern Web Technologies Lab 8-9 specification.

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
lab8-9/
  backend/
  frontend/
  docs/
```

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

## Deliverable Documents

- [Expected Deliverables](/c:/Users/silya/OneDrive/Desktop/modern%20web/lab8-9/docs/EXPECTED_DELIVERABLES.md)
- [Submission Guidelines](/c:/Users/silya/OneDrive/Desktop/modern%20web/lab8-9/docs/SUBMISSION_GUIDELINES.md)
- [Required Test Scenarios](/c:/Users/silya/OneDrive/Desktop/modern%20web/lab8-9/docs/TEST_SCENARIOS.md)
- [Lab Report](/c:/Users/silya/OneDrive/Desktop/modern%20web/lab8-9/docs/LAB_REPORT.md)
- [Screenshot Tracker](/c:/Users/silya/OneDrive/Desktop/modern%20web/lab8-9/docs/screenshots/README.md)

## Notes

- The project uses in-memory data for demo purposes, so data resets when the backend restarts.
- Do not commit actual `.env`, `.env.local`, or secret certificate files.
