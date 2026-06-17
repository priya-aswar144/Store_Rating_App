# Store Rating App (NestJS + MySQL + React)

## Setup

### 1. Database
Install MySQL, then:
```
CREATE DATABASE store_rating;
USE store_rating;
SOURCE backend/src/database/schema.sql;
```

### 2. Backend
```
cd backend
npm install
# Edit .env with your MySQL credentials
npm run start:dev
```
Runs on http://localhost:4000

### 3. Frontend
```
cd frontend
npm install
npm run dev
```
Runs on http://localhost:5173

## Default Admin Login
- Email: admin@example.com
- Password: Admin@123

## Roles
- **admin** — dashboard, manage users/stores, filters & sorting
- **user** — signup, browse/search stores, submit 1-5 rating
- **owner** — see who rated their store + average rating

## Validation rules
- Name: 20-60 chars
- Address: max 400 chars
- Password: 8-16 chars, ≥1 uppercase, ≥1 special
- Email: standard format
