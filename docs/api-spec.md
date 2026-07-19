# API Specification

## Overview

This document defines the REST API for the Secure Portal application. All endpoints use JSON unless otherwise specified. Protected endpoints require a valid authenticated server-side session.

---

# Base URL

```
http://localhost:5000/api
```

---

# Authentication Endpoints

## Register

### Endpoint

```
POST /auth/register
```

### Authentication

Not Required

### Request Body

| Field | Type | Required |
|--------|------|----------|
| username | string | Yes |
| email | string | Yes |
| password | string | Yes |

### Success Response

**201 Created**

```json
{
  "message": "User registered successfully."
}
```

### Error Responses

| Status | Description |
|--------|-------------|
| 400 | Validation failed |
| 409 | Username or email already exists |
| 500 | Internal server error |

---

## Login

### Endpoint

```
POST /auth/login
```

### Authentication

Not Required

### Request Body

| Field | Type | Required |
|--------|------|----------|
| email | string | Yes |
| password | string | Yes |

### Success Response

**200 OK**

```json
{
  "message": "Login successful.",
  "user": {
    "id": 1,
    "username": "john",
    "email": "john@example.com",
    "role": "user"
  }
}
```

### Error Responses

| Status | Description |
|--------|-------------|
| 400 | Validation failed |
| 401 | Invalid email or password |
| 423 | Account temporarily locked |
| 500 | Internal server error |

---

## Logout

### Endpoint

```
POST /auth/logout
```

### Authentication

Required

### Success Response

**200 OK**

```json
{
  "message": "Logout successful."
}
```

### Error Responses

| Status | Description |
|--------|-------------|
| 401 | Authentication required |
| 500 | Internal server error |

---

# User Endpoints

## Get Current User

### Endpoint

```
GET /users/me
```

### Authentication

Required

### Success Response

**200 OK**

```json
{
  "id": 1,
  "username": "john",
  "email": "john@example.com",
  "role": "user",
  "createdAt": "2026-07-19T12:00:00Z"
}
```

### Error Responses

| Status | Description |
|--------|-------------|
| 401 | Authentication required |
| 403 | Access denied |
| 500 | Internal server error |

---

# Session Endpoint

## Check Session

### Endpoint

```
GET /auth/session
```

### Authentication

Required

### Purpose

Determines whether the current session is valid.

### Success Response

**200 OK**

```json
{
  "authenticated": true
}
```

### Error Response

**401 Unauthorized**

```json
{
  "authenticated": false
}
```

---

# Standard HTTP Status Codes

| Code | Meaning |
|------|---------|
| 200 | OK |
| 201 | Created |
| 400 | Bad Request |
| 401 | Unauthorized |
| 403 | Forbidden |
| 404 | Not Found |
| 409 | Conflict |
| 423 | Locked |
| 429 | Too Many Requests |
| 500 | Internal Server Error |

---

# API Security Requirements

The API shall:

- Accept only HTTPS requests in production.
- Validate all incoming input.
- Return generic authentication error messages.
- Never expose password hashes.
- Never expose session identifiers.
- Require authentication for protected endpoints.
- Enforce authorization before returning protected resources.
- Return appropriate HTTP status codes.
- Log authentication events without recording sensitive information.