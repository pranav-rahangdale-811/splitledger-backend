# LEDGER — Personal Finance & Split Expense Tracker (Backend)

RESTful backend API for **LEDGER**, built with **Node.js**, **Express**, and **MongoDB (Mongoose)** with **JWT authentication** and **user-scoped transaction ownership** (`req.userId`).

## Key Features
- **User Registration & Login:** Password hashing and JWT token issuance for user accounts.
- **JWT Auth Middleware (`protect`):** Validates `Authorization: Bearer <token>` headers on protected routes and rejects unauthenticated requests with `401 Unauthorized`.
- **User-Scoped CRUD Operations:** Ensures every transaction is tied to `req.userId` so users can only create, read, update, and delete their own records.
- **Split Expense & Categorization Support:** Stores transaction `title`, `amount`, `type` (`income` / `expense`), `category`, and `splitCount` for personal and shared expense tracking.

## Tech Stack
- **Runtime & Framework:** Node.js, Express.js
- **Database & ODM:** MongoDB, Mongoose
- **Authentication:** JSON Web Tokens (JWT)

## API Endpoints
- `POST /api/auth/register` — Register a new user account.
- `POST /api/auth/login` — Authenticate user credentials and return a JWT token.
- `GET /api/transactions` — Fetch all transactions belonging to the authenticated user (`Bearer` token required).
- `POST /api/transactions` — Create a new transaction for `req.userId` (`Bearer` token required).
- `PUT /api/transactions/:id` — Update an existing transaction owned by `req.userId` (`Bearer` token required).
- `DELETE /api/transactions/:id` — Delete a transaction owned by `req.userId` (`Bearer` token required).

## Local Setup
1. Clone and install dependencies:
   ```bash
   git clone [https://github.com/pranav-rahangdale-811/splitledger-backend.git](https://github.com/pranav-rahangdale-811/splitledger-backend.git)
   cd splitledger-backend
   npm install
   ```
2. Create a `.env` file in the root folder:
   ```env
   PORT=3000
   MONGO_URI=your_mongodb_connection_string
   JWT_SECRET=your_jwt_secret
   ```
3. Run the server:
   ```bash
   npm run dev
   ```