# Authentication Flow

## Overview

This document defines the authentication lifecycle of the Secure Portal application, including user registration, login, session creation, authenticated requests, authorization, session renewal, and logout.

---

# Registration Flow

```text
User
  │
  ▼
Open Registration Page
  │
  ▼
Enter Username, Email and Password
  │
  ▼
Client-side Validation
  │
  ▼
POST /api/auth/register
  │
  ▼
Server-side Validation
  │
  ▼
Check Username Availability
  │
  ▼
Check Email Availability
  │
  ▼
Hash Password (bcrypt)
  │
  ▼
Create User
  │
  ▼
Create Audit Log Entry
  │
  ▼
Return Success Response
```

---

# Login Flow

```text
User
  │
  ▼
Open Login Page
  │
  ▼
Enter Email and Password
  │
  ▼
Client-side Validation
  │
  ▼
POST /api/auth/login
  │
  ▼
Server-side Validation
  │
  ▼
Find User
  │
  ▼
Verify Password (bcrypt.compare)
  │
  ▼
Regenerate Session ID
  │
  ▼
Create Authenticated Session
  │
  ▼
Store User ID in Session
  │
  ▼
Create Audit Log Entry
  │
  ▼
Return Authenticated User
```

---

# Authenticated Request Flow

```text
Protected Request
        │
        ▼
Session Cookie Sent
        │
        ▼
Load Session
        │
        ▼
Session Exists?
      │     │
     No    Yes
      │      │
401     Continue
      │
      ▼
Session Expired?
      │     │
     Yes    No
      │      │
Destroy   Continue
Session
      │
      ▼
Authenticated?
      │     │
     No    Yes
      │      │
401     Route Handler
```

---

# Authorization Flow

```text
Authenticated User
        │
        ▼
Request Protected Resource
        │
        ▼
Authentication Middleware
        │
        ▼
Authorization Check
        │
        ▼
Authorized?
      │     │
     No    Yes
      │      │
403     Continue
```

---

# Logout Flow

```text
Authenticated User
        │
        ▼
POST /api/auth/logout
        │
        ▼
Destroy Session
        │
        ▼
Clear Session Cookie
        │
        ▼
Create Audit Log Entry
        │
        ▼
Return Success Response
```

---

# Security Requirements

The authentication process shall:

- Validate all input before processing.
- Hash passwords using bcrypt.
- Never store plaintext passwords.
- Regenerate the session identifier after successful login.
- Store only the authenticated user's identifier in the session.
- Reject invalid or expired sessions.
- Protect authenticated endpoints using authentication middleware.
- Enforce authorization before accessing protected resources.
- Log authentication events without storing sensitive information.
- Destroy the session and invalidate the session cookie during logout.