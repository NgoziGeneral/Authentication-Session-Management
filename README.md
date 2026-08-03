# Secure Portal

A full-stack web application demonstrating secure authentication and session management using React, Express, Prisma, and SQLite.

---

## Overview

Secure Portal was developed as a university project to demonstrate modern authentication and security best practices commonly used in web applications.

The application includes secure user authentication, session management, password recovery, audit logging, and protected routes.

---

## Features

### Authentication

- User Registration
- User Login
- Secure Logout
- Remember Me
- Password Hashing using bcrypt

### Password Management

- Forgot Password
- Password Reset using Secure Token
- Change Password

### Session Management

- View Active Sessions
- Logout Individual Sessions
- Logout Other Devices
- Secure HTTP-only Cookies

### Security

- Protected Routes
- Audit Logging
- Session Tracking
- Password Validation
- Token Expiration

---

## Technologies Used

### Frontend

- React
- TypeScript
- Vite
- React Router
- Axios
- React Icons
- React Hot Toast

### Backend

- Node.js
- Express.js
- Prisma ORM
- SQLite
- bcrypt
- cookie-parser
- CORS

---

## Project Structure

```
Secure-Portal/

backend/
frontend/
docs/

README.md
```

---

## Installation

### Clone Repository

```
git clone <repository-url>
```

---

### Backend

```
cd backend

npm install

npx prisma migrate dev

npm run dev
```

---

### Frontend

```
cd frontend

npm install

npm run dev
```

---

## Default URLs

Frontend

```
http://localhost:5173
```

Backend

```
http://localhost:5000
```

---

## Security Features

- Password Hashing
- Secure Sessions
- HTTP-only Cookies
- Audit Logs
- Session Revocation
- Password Reset Tokens
- Protected API Routes

---

## Author

General Ngozi

Bachelor of Computer Applications

Guru Kashi University

2026