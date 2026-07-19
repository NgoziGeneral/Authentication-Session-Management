# Database Schema

## Overview

The Secure Portal database stores user accounts and authentication audit logs. The schema is normalized, uses primary and foreign keys, and enforces data integrity through constraints.

---

# Entity Relationship Diagram

```text
+------------------+
|      Users       |
+------------------+
| id (PK)          |
| username         |
| email            |
| password_hash    |
| role             |
| is_active        |
| created_at       |
| updated_at       |
+------------------+
         |
         | 1
         |
         | *
+---------------------------+
| Authentication_Audit_Log  |
+---------------------------+
| id (PK)                  |
| user_id (FK)             |
| event                    |
| ip_address               |
| user_agent               |
| created_at               |
+---------------------------+
```

---

# Users Table

| Column | Type | Constraints |
|--------|------|-------------|
| id | INTEGER | Primary Key, Auto Increment |
| username | TEXT | Unique, Not Null |
| email | TEXT | Unique, Not Null |
| password_hash | TEXT | Not Null |
| role | TEXT | Default 'user' |
| is_active | BOOLEAN | Default TRUE |
| created_at | DATETIME | Not Null |
| updated_at | DATETIME | Not Null |

---

# Authentication Audit Log Table

| Column | Type | Constraints |
|--------|------|-------------|
| id | INTEGER | Primary Key, Auto Increment |
| user_id | INTEGER | Foreign Key → Users(id) |
| event | TEXT | Not Null |
| ip_address | TEXT | Not Null |
| user_agent | TEXT | Not Null |
| created_at | DATETIME | Not Null |

---

# Relationships

- One user can have many authentication audit log entries.
- Every audit log entry belongs to one user.

---

# Database Constraints

The database shall enforce:

- Unique usernames
- Unique email addresses
- Foreign key constraints
- Required fields
- Automatic primary key generation
- Password storage using bcrypt hashes only

---

# Data Retention

The database shall never store:

- Plaintext passwords
- Session IDs
- Password confirmation fields
- CSRF tokens
- Sensitive application secrets