# Lab 8-9 Report

## Student Submission

- Course: Modern Web Technologies
- Lab Title: Secure Insurance Platform with HTTPS, JWT, User Profile Management, and Role-Based API Protection
- Technology Stack: Node.js, Express.js, React, Next.js
- Work Mode: Individual

## Lab Objective

This lab implements a secure insurance platform for NorthStar Insurance & Financial Services. The goal of the project is to demonstrate practical full-stack security concepts including HTTPS communication, JWT-based authentication, protected REST APIs, role-based access control, ownership validation, and secure business workflows for insurance operations.

The platform supports external customer users and internal staff users through a shared backend with role-specific authorization rules.

## Architecture Overview

The project is divided into two main applications:

- Backend: Node.js and Express.js API served over HTTPS
- Frontend: Next.js application with customer, internal, and admin portals

### Backend Design

The backend is organized into the following layers:

- `config`
- `controllers`
- `services`
- `routes`
- `middleware`
- `data`
- `utils`

The backend uses the Node.js `https` module and development certificates. It provides APIs for:

- authentication
- user profile access and updates
- admin user management
- RBAC role assignment
- policy management
- amendment requests
- reduction requests
- claims processing

### Frontend Design

The frontend is built with Next.js and React. It includes:

- secure login page
- customer portal
- internal operations portal
- admin management portal
- protected route logic
- API service layer for backend communication

## Authentication Flow

The application uses JWT authentication.

1. A user submits username and password through the login page.
2. The backend validates the username, password hash, and account status.
3. If authentication succeeds, the backend generates a signed JWT.
4. The JWT includes claims such as:

- `userId`
- `username`
- `roles`
- issued time
- expiration time

5. The frontend stores the returned authentication state and uses the bearer token in protected requests.
6. During logout, the current token is revoked and the client-side auth state is cleared.

## Authorization Flow

The project clearly separates authentication from authorization.

- Authentication proves the identity of the user.
- Authorization determines what the authenticated user is allowed to do.

Protected APIs use middleware to:

- validate JWT tokens
- reject invalid or revoked tokens
- enforce role-based restrictions
- enforce ownership rules for customer data

Examples:

- Customers can access only their own profile, policies, amendments, reductions, and claims.
- Agents can create policies.
- Underwriters can approve or reject amendment and reduction requests.
- Claims adjusters can approve or reject claims.
- Administrators can manage users, activate or deactivate accounts, and assign roles.

## Comprehensive User Profile Design

The system uses a comprehensive user profile model with two logical layers.

### Authentication Layer

This layer includes:

- user ID
- username
- hashed password
- account status
- role list
- last login timestamp

### Business Profile Layer

This layer includes:

- first name
- last name
- date of birth
- email
- phone number
- address information
- preferred contact method
- emergency contact fields
- created and updated timestamps
- status

Additional internal-user fields include:

- employee number
- department
- job title
- supervisor name
- internal access status

Additional customer-related fields include:

- customer number
- client category
- linked policies
- beneficiary placeholder

## RBAC Management By Admin

The administrator is responsible for centralized RBAC management in the system.

Admin capabilities include:

- listing users
- viewing user details
- creating users
- updating user records
- activating or deactivating user accounts
- assigning roles
- removing roles

The project enforces the rule that non-admin users cannot assign or remove roles. This prevents privilege escalation and supports separation of duties.

## HTTPS Configuration

The backend runs over HTTPS using the Node.js `https` module. Development certificates are stored in the backend certificate folder and are automatically generated if missing.

The backend is accessed using:

- `https://localhost:4000/`
- `https://localhost:4000/api/health`

The frontend runs locally through Next.js and communicates with the backend using the secure API URL:

- `https://localhost:4000/api`

Because the backend uses a development self-signed certificate, the browser may display a certificate warning until the local certificate is accepted.

## Security Best Practices Applied

The project applies the following security practices:

- HTTPS backend
- JWT with expiration
- no raw passwords in responses
- hashed passwords
- role-based middleware
- ownership validation
- protected API routes
- account status enforcement
- environment-based configuration
- logout token revocation
- secure error handling

## Business Workflows Implemented

The application supports the following lab workflows:

- policy creation
- policy viewing
- amendment request submission
- amendment approval or rejection
- reduction request submission
- reduction approval or rejection
- claim submission
- claim review and decisioning
- admin role assignment
- admin account activation and deactivation

## Testing Results

The project was tested against the main lab scenarios, including:

- backend startup over HTTPS
- valid login
- invalid login rejection
- customer access to own data
- admin user listing
- admin role assignment
- non-admin role restriction
- customer policy ownership restriction
- agent policy creation
- claim and amendment workflow actions
- logout token invalidation

## Screenshot Evidence

Screenshots captured for the project are stored in:

- [screenshots](/c:/Users/silya/OneDrive/Desktop/modern%20web/lab8-9/screenshots)

Current screenshots found in the project include:

- `access denied to non-admin.png`
- `access to only own policies.png`
- `admin assigning role.png`
- `admin creating user.png`
- `agent creating policy.png`
- `backend run 2.png`
- `backend run.png`
- `customer login.png`
- `login fail.png`
- `login success.png`
- `policy created success.png`
- `role assigned success.png`
- `user created success.png`
- `userList.png`

These screenshots should be reviewed and renamed if necessary so they match the required naming convention from the lab specification.

## Conclusion

This lab demonstrates how a secure insurance platform can be built using modern web technologies. The project shows secure API communication with HTTPS, JWT-based authentication, role-based authorization, centralized RBAC administration, and insurance-specific business workflows across customer and internal operational roles.
