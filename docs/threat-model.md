# Threat Model

## Overview

This document identifies the primary threats against the Secure Portal application and the security controls implemented to mitigate them.

---

# Assets

The application protects the following assets:

- User accounts
- Password hashes
- Authenticated sessions
- User profile information
- Authentication audit logs

---

# Threats and Mitigations

| Threat | Risk | Mitigation |
|---------|------|------------|
| SQL Injection | Database compromise | Parameterized queries / Prisma, input validation |
| Cross-Site Scripting (XSS) | Script execution in browser | React output escaping, sanitization, Content Security Policy |
| Cross-Site Request Forgery (CSRF) | Unauthorized state-changing requests | CSRF protection, SameSite cookies |
| Session Fixation | Attacker reuses a known session ID | Regenerate session ID after successful login |
| Session Hijacking | Unauthorized use of a valid session | HttpOnly cookies, Secure cookies, HTTPS, session expiration |
| Brute-Force Login | Password guessing | Rate limiting, temporary lockout, audit logging |
| Credential Stuffing | Automated login attempts using leaked credentials | Rate limiting, generic error messages, account throttling |
| Broken Authentication | Unauthorized account access | Secure password hashing, session validation, authentication middleware |
| Broken Access Control | Unauthorized resource access | Authorization middleware, role verification |
| Insecure Password Storage | Password disclosure | bcrypt password hashing |
| Information Disclosure | Leakage of sensitive information | Generic error messages, secure logging |
| Session Replay | Reuse of stolen session | Session expiration, secure cookie configuration |

---

# Trust Boundaries

The following trust boundaries require validation:

- Browser → Backend
- Backend → Database
- User Input → Application Logic

Every request crossing a trust boundary shall be validated before processing.

---

# Security Objectives

The application shall protect:

- Confidentiality of user credentials
- Integrity of authentication data
- Availability of authentication services
- Integrity of session management
- Confidentiality of protected resources

---

# Residual Risks

The following risks are outside the scope of Version 1.0:

- Malware running on the client device
- Compromise of the hosting environment
- Social engineering attacks
- Phishing attacks
- Denial-of-Service attacks beyond basic rate limiting
- Physical access to the server