# JWT_Practical — JWT hands-on lab

Minimal Node/Express project demonstrating JWT access and refresh tokens with
bcrypt password hashing and a fake in-memory database. Config lives in
`config/`, token helpers in `Token/`.

## Stack

Node.js, Express, jsonwebtoken, bcrypt, dotenv.

## Getting started

```bash
npm install
cp config/.env.example config/.env   # or export the variables directly
npm start
```

## Environment

| Variable                                | Description                    |
| --------------------------------------- | ------------------------------ |
| `PORT`                                  | HTTP port                      |
| `Token_Access_user_secret_key`           | Access token signing secret    |
| `Token_Refresh_user_secret_key`          | Refresh token signing secret   |

> **Security note:** a `config/.env` file with real token secrets is currently
> tracked by git. Rotate those secrets and remove the file from tracking before
> deploying or sharing the repository (see `SECURITY_AUDIT.md`).

## Status

Learning/assignment project. No test suite or CI yet.
