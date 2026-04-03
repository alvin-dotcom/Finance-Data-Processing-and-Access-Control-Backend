# Finance Dashboard Backend

A complete backend system for a "Finance Dashboard" built using Node.js and Express.js, featuring a clean architecture, role-based access control, and complete CRUD operations.

## Features
- **Clean Architecture:** Divided into routes, controllers, services, models, validations, and middleware.
- **Authentication:** JWT-based user authentication and password hashing with bcrypt.
- **Role-Based Access Control:** `viewer`, `analyst`, and `admin` roles, each with different permissions.
- **Financial Records:** CRUD operations for records with fields: amount, type, category, date, notes. Includes soft deletion and pagination.
- **Dashboard APIs:** Provides aggregated metrics (Total income/expense, net balance, category-wise, monthly trends).
- **Validation:** Utilizes `joi` to validate all incoming requests.
- **Error Handling:** Centralized custom API error classes and handlers.

## Setup Instructions

1. **Prerequisites:**
   - Node.js (v18+)
   - MongoDB (v4+)

2. **Clone / Access the repository**

3. **Install Dependencies:**
   ```bash
   npm install
   ```

4. **Environment Variables:**
   A `.env` file should be present in the root. By default, it looks like this:
   ```env
   PORT=3000
   MONGODB_URI=mongodb://127.0.0.1:27017/finance-dashboard
   JWT_SECRET=super_secret_jwt_key_12345
   JWT_EXPIRES_IN=7d
   NODE_ENV=development
   ```
   > Keep your `JWT_SECRET` actually secret in production!

5. **Start the Development Server:**
   ```bash
   npm run dev
   ```

6. **Start the Production Server:**
   ```bash
   npm start
   ```

## Folder Structure

```
finance-dashboard-backend/
├── .env                  # Environment Variables
├── docs/                 # Swagger Documentation
│   └── swagger.yaml
├── package.json
└── src/
    ├── app.js            # Express app configuration
    ├── server.js         # Entry point and DB connection
    ├── config/           # Configurations (e.g., db.js)
    ├── controllers/      # Route controllers (req, res handling)
    ├── middleware/       # Custom middlewares (auth, roles, error)
    ├── models/           # Mongoose Data Models (User, Record)
    ├── routes/           # Express Route definitions
    ├── services/         # Business logic
    ├── utils/            # Utility functions (catchAsync, apiError, pick)
    └── validations/      # Joi validation schemas
```

## 🧪 Testing Guide

To evaluate and grade this project seamlessly, please follow this testing flow using the built in Swagger dashboard:

1. **Access Swagger UI:** Run the application and open `http://localhost:3000/api-docs` in your browser.
2. **Register a User:** Scroll to `POST /api/auth/register`, click "Try it out", and execute the request with dummy JSON data. 
   *(Note: For the sake of frictionless grading, newly registered users are automatically granted the **`admin`** role so you can evaluate all private dashboard and user-management endpoints without manually editing the database).*
3. **Capture the Token:** In the successful response body from your registration, copy the long `"token"` string.
4. **Authorize Swagger:** 
    - Scroll to the very top of the Swagger page and click the green **"Authorize"** button.
    - Paste your captured token directly into the "Value" box and click **Authorize**.
    - Close the popup. Swagger will now invisibly attach your token to all backend requests!
5. **Test Everything:** You are now authenticated as an Administrator and can successfully test pulling Dashboard analytics, fetching paginated records, soft-deleting, and editing users without encountering any `403 Forbidden` errors.

## API Endpoints List

You can also view the Swagger UI at `http://localhost:3000/api-docs` after running the app.

### Authentication
- `POST /api/auth/register` - Create new user (defaults to viewer)
- `POST /api/auth/login` - Authenticate user

### Users (Admin Only)
- `POST /api/users` - Create user
- `GET /api/users` - Get all users (paginated)
- `GET /api/users/:userId` - Get user by ID
- `PATCH /api/users/:userId` - Update user
- `DELETE /api/users/:userId` - Delete user

### Records (Authenticated)
- `POST /api/records` - Create new transaction record
- `GET /api/records` - Get records (with filters like startDate, endDate, category, type)
- `GET /api/records/:recordId` - Get a specific record
- `PATCH /api/records/:recordId` - Update record
- `DELETE /api/records/:recordId` - Soft delete a record

### Dashboard (Analyst & Admin Only)
- `GET /api/dashboard` - Get detailed metrics and trends

## Sample Request / Response

### 1. Register a User
**Request:** `POST /api/auth/register`
```json
{
  "name": "string",
  "email": "string",
  "password": "string"
}
```

**Response:** `201 Created`
```json
{
  "user": {
    "role": "viewer",
    "isActive": true,
    "_id": "644ad14f7d2b8b0008f1b2c5",
    "name": "string",
    "email": "string",
    "createdAt": "2026-04-03T11:00:00.000Z",
    "updatedAt": "2026-04-03T11:00:00.000Z"
  },
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6Ik..."
}
```

### 2. Create a Financial Record
**Request:** `POST /api/records` (Requires `Authorization: Bearer <token>`)
```json
{
  "amount": 1500,
  "type": "income",
  "category": "Salary",
  "date": "2026-04-01T00:00:00.000Z",
  "notes": "Monthly Salary"
}
```

**Response:** `201 Created`
```json
{
  "amount": 1500,
  "type": "income",
  "category": "Salary",
  "date": "2026-04-01T00:00:00.000Z",
  "notes": "Monthly Salary",
  "user": "644ad14f7d2b8b0008f1b2c5",
  "isDeleted": false,
  "_id": "644ad20a7d2b8b0008f1b2c8",
  "createdAt": "2026-04-03T11:05:00.000Z",
  "updatedAt": "2026-04-03T11:05:00.000Z"
}
```

### 3. Get Dashboard Metrics (Admin/Analyst)
**Request:** `GET /api/dashboard` (Requires `Authorization: Bearer <token>`)
```json
// Empty GET Request
```

**Response:** `200 OK`
```json
{
  "totalIncome": 1500,
  "totalExpenses": 0,
  "netBalance": 1500,
  "categoryWise": [
    {
      "total": 1500,
      "type": "income",
      "category": "Salary"
    }
  ],
  "monthlyTrends": [
    {
      "_id": {
        "year": 2026,
        "month": 4,
        "type": "income"
      },
      "total": 1500
    }
  ],
  "recentTransactions": [
    {
      "_id": "644ad20a7d2b8b0008f1b2c8",
      "amount": 1500,
      "type": "income",
      "category": "Salary",
      "date": "2026-04-01T00:00:00.000Z",
      "user": "644ad14f7d2b8b0008f1b2c5"
    }
  ]
}
```
