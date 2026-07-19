# Secure Portal

## System Architecture

Version: 1.0.0  
Status: Draft

---

# 1. Purpose

This document defines the high-level architecture of the Secure Portal application. It describes the system components, their responsibilities, communication paths, trust boundaries, and architectural decisions that guide the implementation.

---

# 2. Architectural Style

Secure Portal follows a traditional client-server architecture.

The frontend is responsible for rendering the user interface and interacting with the backend through secure HTTP requests. The backend is responsible for authentication, authorization, session management, business logic, and data persistence.

The architecture emphasizes:

- Separation of concerns
- Modular design
- Secure by default principles
- Defense in depth
- Maintainability
- Scalability
- Testability

---

# 3. High-Level Architecture

```text
                    +----------------------+
                    |      Web Browser     |
                    |    (React + Vite)    |
                    +----------+-----------+
                               |
                      HTTPS Requests
                               |
                               v
                    +----------------------+
                    |   Express Backend    |
                    |----------------------|
                    | Routes               |
                    | Controllers          |
                    | Middleware           |
                    | Services             |
                    | Validation           |
                    | Session Management   |
                    +----------+-----------+
                               |
                 Parameterized Queries
                               |
                               v
                    +----------------------+
                    |      SQLite DB       |
                    +----------------------+
```

---

# 4. System Components

## Frontend

Responsibilities:

- Render user interface
- Collect user input
- Send authenticated requests
- Display server responses
- Handle navigation
- Manage client-side application state

---

## Backend

Responsibilities:

- Authenticate users
- Authorize requests
- Manage sessions
- Validate input
- Execute business logic
- Communicate with the database
- Generate audit logs

---

## Database

Responsibilities:

- Store user accounts
- Store authentication data
- Store audit logs
- Maintain data integrity

---

# 5. Trust Boundaries

The application contains the following trust boundaries:

1. Browser ↔ Backend
2. Backend ↔ Database
3. User Input ↔ Application Logic

Every boundary shall validate incoming data before processing.

---

# 6. Security Layers

The application implements security at multiple layers.

## Client Layer

- Input validation
- Output encoding
- Secure routing

## Transport Layer

- HTTPS
- Secure cookies

## Application Layer

- Authentication
- Authorization
- CSRF protection
- Session validation
- Rate limiting
- Helmet security headers

## Data Layer

- Parameterized queries
- Password hashing
- Database constraints

---

# 7. Architectural Principles

The application shall follow these principles:

- Security by Design
- Least Privilege
- Defense in Depth
- Fail Securely
- Single Responsibility
- Separation of Concerns
- Modular Design
- Explicit Trust Boundaries
- Secure Defaults

---

# 8. Technology Stack

| Layer | Technology |
|--------|------------|
| Frontend | React.js |
| Build Tool | Vite |
| Language | TypeScript |
| Backend | Node.js |
| Framework | Express.js |
| Database | SQLite |
| Authentication | bcrypt |
| Session Management | express-session |
| HTTP Security | Helmet |
| Validation | Zod |
| ORM | Prisma |
| Testing | Vitest, Supertest |

---