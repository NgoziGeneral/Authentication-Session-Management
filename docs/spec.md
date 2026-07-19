# Secure Portal

## Software Requirements Specification (SRS)

**Version:** 1.0.0  
**Status:** Draft  
**Architecture:** Client-Server (React.js + Express.js + SQLite)  
**Authentication:** Server-Side Session-Based Authentication  
**Development Methodology:** Specification-Driven Development (SDD)

---

## Document Information

| Field | Value |
| :---- | :---- |
| Project | Secure Portal |
| Document | Software Requirements Specification (SRS) |
| Version | 1.0.0 |
| Status | Draft |
| Author | General Ngozi |
| Last Updated | YYYY-MM-DD |

---

## References

This specification is based on the following standards, best practices, and official documentation:

- OWASP Application Security Verification Standard (ASVS)
- OWASP Top 10
- OWASP Authentication Cheat Sheet
- OWASP Session Management Cheat Sheet
- OWASP Cross-Site Request Forgery Prevention Cheat Sheet
- OWASP Cross Site Scripting Prevention Cheat Sheet
- NIST SP 800-63 Digital Identity Guidelines
- Node.js Official Documentation
- Express.js Official Documentation
- React Official Documentation
- SQLite Official Documentation
- bcrypt Documentation
- express-session Documentation
- Helmet Documentation

---

# 1. Introduction

## 1.1 Purpose

The Secure Portal project is a production-quality web application designed to demonstrate the complete lifecycle of secure authentication and session management using modern web security practices.

This Software Requirements Specification (SRS) defines the functional, non-functional, architectural, security, database, API, testing, and deployment requirements that govern the design and implementation of the system. It serves as the primary reference throughout the project's lifecycle.

---

## 1.2 Project Overview

Secure Portal is a client-server web application consisting of a React.js frontend, an Express.js backend, and an SQLite database. The application enables users to register, authenticate, establish secure server-side sessions, access protected resources, maintain authenticated sessions, and securely terminate those sessions through logout.

The project is designed to demonstrate secure software engineering principles by implementing authentication and session management according to current industry best practices and recognized security standards.

---

## 1.3 Project Objectives

The objectives of the project are to:

- Implement secure user registration.
- Implement secure user authentication.
- Securely hash passwords using bcrypt.
- Manage authentication using server-side sessions.
- Protect authenticated routes through authorization middleware.
- Regenerate session identifiers after successful authentication.
- Validate sessions for every protected request.
- Automatically expire inactive sessions.
- Securely destroy sessions during logout.
- Prevent common authentication and session-related attacks.
- Demonstrate secure coding practices suitable for production environments.
- Provide complete technical documentation before implementation begins.

---

## 1.4 Scope

The project includes the following functionality:

- User Registration
- User Login
- Password Verification
- Session Creation
- Session Validation
- Session Renewal
- Session Expiration
- Protected Dashboard
- Authorization Checks
- Secure Logout
- Audit Logging
- Input Validation
- Secure Error Handling
- Functional Testing
- Security Testing

---

## 1.5 Out of Scope

The following features are intentionally excluded from Version 1.0:

- OAuth Authentication
- Social Login
- Multi-Factor Authentication (MFA)
- Password Reset via Email
- Email Verification
- Account Recovery
- Single Sign-On (SSO)
- Multi-Tenant Support
- Distributed Session Storage
- Microservices Architecture
- Container Orchestration
- Horizontal Scaling

---

## 1.6 Intended Audience

This document is intended for:

- Software Developers
- Security Engineers
- Cybersecurity Students
- Software Engineering Students
- Project Reviewers
- System Maintainers

---

## 1.7 Definitions

| Term | Definition |
| :--- | :--------- |
| Authentication | The process of verifying a user's identity. |
| Authorization | The process of determining whether an authenticated user has permission to access a resource. |
| Session | A server-side representation of an authenticated user's interaction with the application. |
| Session ID | A unique identifier associated with a user's authenticated session. |
| CSRF | Cross-Site Request Forgery. |
| XSS | Cross-Site Scripting. |
| SQL Injection | A technique used to manipulate database queries through malicious input. |
| CSP | Content Security Policy. |
| HttpOnly Cookie | A cookie that cannot be accessed through client-side JavaScript. |
| SameSite Cookie | A cookie attribute used to reduce cross-site request attacks. |
| Secure Cookie | A cookie transmitted only over HTTPS connections. |

---

## 1.8 Assumptions

The following assumptions apply throughout the project:

- Users access the application using modern web browsers.
- HTTPS is available in production environments.
- The backend maintains authoritative control over authentication and session state.
- SQLite is sufficient for the project's intended scope.
- The application operates within a trusted server environment.
- Security recommendations from official library maintainers remain applicable throughout development.

---

## 1.9 Constraints

The project shall adhere to the following constraints:

- Frontend shall use React.js with Vite.
- Backend shall use Node.js with Express.js.
- SQLite shall be used as the database.
- Authentication shall use bcrypt for password hashing.
- Authentication shall use express-session for server-side session management.
- Session cookies shall be configured using HttpOnly, Secure (where applicable), and SameSite attributes.
- All database interactions shall use parameterized queries or an ORM to prevent SQL injection.
- All user input shall be validated before processing.
- The application shall follow current OWASP and NIST guidance.
- Only actively maintained and trusted libraries shall be used.
- Deprecated packages and implementation patterns shall not be used.

---

# 2. Overall Description

## 2.1 Product Perspective

Secure Portal is a standalone client-server web application designed to demonstrate secure authentication and session management in a production-inspired environment. The application consists of a React.js frontend, an Express.js backend, and an SQLite database.

The frontend is responsible for rendering the user interface and communicating with the backend through secure HTTP requests. The backend handles authentication, authorization, session management, business logic, and database interactions. SQLite serves as the persistent storage layer for user accounts, session-related metadata, and audit logs.

The application follows a modular architecture that separates presentation, business logic, security controls, and data access into independent components to improve maintainability, scalability, and security.

---

## 2.2 Product Functions

The system shall provide the following core functionality:

- User registration
- User authentication
- Password verification
- Secure password hashing
- Server-side session creation
- Session validation
- Session renewal
- Session expiration
- Protected dashboard
- Protected API endpoints
- Authorization checks
- Secure logout
- Audit logging
- Input validation
- Centralized error handling

---

## 2.3 User Classes

The system supports the following user roles.

### Guest

A guest is an unauthenticated visitor.

Permissions include:

- Register an account
- Log in
- View public pages

---

### Authenticated User

An authenticated user has successfully logged into the application and possesses a valid server-side session.

Permissions include:

- Access the dashboard
- View personal profile information
- Maintain an authenticated session
- Log out securely

---

## 2.4 Operating Environment

### Frontend

- React.js
- Vite
- TypeScript
- Modern web browsers

### Backend

- Node.js (LTS)
- Express.js

### Database

- SQLite

### Operating Systems

- Windows
- Linux
- macOS

### Development Tools

- Visual Studio Code
- Git
- Postman
- Bruno (optional)
- SQLite Viewer

---

## 2.5 Design Principles

The system shall be designed according to the following principles:

- Security by Default
- Least Privilege
- Defense in Depth
- Secure by Design
- Separation of Concerns
- Modularity
- Maintainability
- Simplicity
- Fail Securely

---

## 2.6 Assumptions

The following assumptions apply:

- Users access the application using modern browsers.
- JavaScript is enabled.
- Cookies are enabled.
- HTTPS is available in production.
- The server is trusted.
- SQLite is sufficient for the intended project scope.

---

## 2.7 Constraints

The project shall adhere to the following constraints:

- React.js shall be used for the frontend.
- Vite shall be used as the frontend build tool.
- Express.js shall be used for the backend.
- SQLite shall be used as the database.
- Authentication shall use bcrypt.
- Session management shall use express-session.
- Passwords shall never be stored in plaintext.
- Database queries shall use parameterized statements or an ORM.
- Security controls shall follow current OWASP and NIST recommendations.
- Only actively maintained dependencies shall be used.

---