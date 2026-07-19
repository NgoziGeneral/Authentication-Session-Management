# Session Lifecycle

## Overview

This document defines how authenticated sessions are created, maintained, renewed, expired, and destroyed throughout the Secure Portal application.

The application uses server-side session management with `express-session`. Session data is stored on the server, while the client stores only a secure session identifier in an HttpOnly cookie.

---

# Session Lifecycle

```text
             User Logs In
                   │
                   ▼
      Validate Credentials
                   │
                   ▼
      Regenerate Session ID
                   │
                   ▼
      Create Server Session
                   │
                   ▼
 Store User ID and Role in Session
                   │
                   ▼
     Send Secure Session Cookie
                   │
                   ▼
        Authenticated User
                   │
         ┌─────────┴─────────┐
         │                   │
         ▼                   ▼
Protected Request     User Inactive
         │                   │
         ▼                   ▼
Validate Session      Session Timeout
         │                   │
         ▼                   ▼
Session Valid?       Destroy Session
     │      │               │
    No     Yes              ▼
     │      │         Clear Cookie
     ▼      ▼               │
401 Unauthorized             ▼
     │                Return Login Page
     ▼
Return Error
         │
         ▼
 User Logs Out
         │
         ▼
 Destroy Session
         │
         ▼
 Clear Session Cookie
         │
         ▼
 Authentication Ends
```

---

# Session Creation

A session shall be created only after:

- The user has successfully authenticated.
- The session identifier has been regenerated.
- The user's identity has been verified.

The session shall contain only the minimum information required by the application.

Stored session data:

- User ID
- User Role
- Authentication Timestamp

Passwords, password hashes, CSRF tokens, and other sensitive information shall never be stored in the session.

---

# Session Validation

Every request to a protected resource shall:

1. Receive the session cookie.
2. Locate the corresponding server-side session.
3. Verify that the session exists.
4. Verify that the session has not expired.
5. Verify that the user account is active.
6. Allow or deny access accordingly.

---

# Session Renewal

To reduce the risk of session fixation attacks:

- The session identifier shall be regenerated immediately after successful login.
- Session renewal may occur after privilege changes or other security-sensitive events.
- Existing session data required for authentication shall be preserved during regeneration.

---

# Session Expiration

Sessions shall expire automatically after a period of inactivity.

When a session expires:

- The server-side session shall be destroyed.
- The client session cookie becomes invalid.
- Access to protected resources shall be denied.
- The user must authenticate again to continue.

---

# Session Termination

A session shall be terminated when:

- The user logs out.
- The session expires.
- The session becomes invalid.
- The user account is disabled.
- The session is manually revoked by the server.

---

# Secure Logout

During logout, the application shall:

1. Destroy the server-side session.
2. Clear the session cookie.
3. Record the logout event in the audit log.
4. Return a successful logout response.
5. Require re-authentication before protected resources can be accessed again.

---

# Session Security Requirements

The session implementation shall:

- Use HttpOnly cookies.
- Use Secure cookies when HTTPS is available.
- Use the SameSite cookie attribute.
- Store session data only on the server.
- Regenerate session identifiers after authentication.
- Reject invalid session identifiers.
- Expire inactive sessions automatically.
- Destroy sessions completely during logout.
- Never expose session identifiers in URLs.
- Never store session identifiers in localStorage or sessionStorage.
- Validate every authenticated request before granting access.