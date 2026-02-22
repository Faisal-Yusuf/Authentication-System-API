# Scalable Authentication API (MongoDB + Redis)

A Scalable authentication system built with Node.js and Express, using MongoDB for persistence and Redis for session management

This project demonstrates how to implement secure, server-side authentication with a Redis-backed session store instead of default in-memory storage

---

## Tech Stack
- Node.js
- Express.js
- MongoDB(mongoose)
- Redis
- express-session
- connect-redis
- bcrypt
- express-validator
- dotenv

---

## Implementation Details
- Password hashing with bcrypt(salted hashing)
- Redis-backed session storage
- HTTP-only secure cookies
- MVC-style project structure
- Centralized error handling
- Environment-based configuration

## Learning Focus
- Authentication lifecycle
- Session persistence strategies
- Seperation of concerns
- Backend architectur design