# Online Shop

![React](https://img.shields.io/badge/React-19-61DAFB?logo=react)
![TypeScript](https://img.shields.io/badge/TypeScript-3178C6?logo=typescript&logoColor=white)
![Node.js](https://img.shields.io/badge/Node.js-Express-339933?logo=node.js)
![PostgreSQL](https://img.shields.io/badge/PostgreSQL-16-4169E1?logo=postgresql)
![License](https://img.shields.io/badge/License-MIT-green)

A full-stack e-commerce application with a React/TypeScript frontend and a Node.js/Express backend backed by PostgreSQL. Shop by category or season, manage a cart, check out, track orders, and request returns.

## Live demo

- **Storefront:** [online-shop-frontend-pied.vercel.app](https://online-shop-frontend-pied.vercel.app)
- **API:** [online-shop-backend-six.vercel.app](https://online-shop-backend-six.vercel.app)

## Features

- Secure signup and login with hashed passwords, short-lived access tokens, rotating refresh tokens, and HTTP-only cookies.
- Browse clothing, shoes, and accessories by category and seasonal collection.
- Add and remove cart items with stock checks.
- Checkout with a database transaction and row-level locking to protect inventory.
- Track orders through pending, under-review, and delivered states; edit or cancel pending orders and request returns for delivered items.
- Manage profile details and delivery address.
- Security middleware, rate limiting, request validation, and ownership checks.

## Tech stack

**Frontend:** React 19, TypeScript, Vite, React Router, TanStack Query, Axios, CSS Modules  
**Backend:** Node.js, Express 5, TypeScript, PostgreSQL, JWT, bcrypt, Helmet, express-rate-limit  
**Product images:** AWS S3-compatible storage

## Project structure

```text
online-shop/
├── backend/
│   ├── database/       # schema.sql and seed.sql
│   ├── server.ts
│   └── src/            # routes, middleware, and configuration
└── frontend/
    ├── public/screenshots/
    └── src/            # pages, components, API clients, and shared helpers
```

## Getting started

### Prerequisites

- Node.js 18+ and npm
- PostgreSQL
- S3-compatible storage credentials if you want to load product images

### 1. Clone and install dependencies

```bash
git clone https://github.com/acornCore-2000/online-shop.git
cd online-shop

cd backend
npm ci
cp .env.example .env
cd ../frontend
npm ci
cp .env.example .env
```

### 2. Create and seed the database

Create a PostgreSQL database named `online_shop`, then run both SQL files from the repository root:

```bash
psql -U postgres -d online_shop -f backend/database/schema.sql
psql -U postgres -d online_shop -f backend/database/seed.sql
```

Update `backend/.env` with your local PostgreSQL connection details and required secrets. Set the database values to match your local server, for example:

```env
PORT=5000
NODE_ENV=development
DB_USER=postgres
DB_PASSWORD=YOUR_PASSWORD
DB_HOST=localhost
DB_PORT=5432
DB_NAME=online_shop
ACCESS_TOKEN_SECRET=YOUR_LONG_RANDOM_SECRET
REFRESH_TOKEN_SECRET=ANOTHER_LONG_RANDOM_SECRET
SESSION_SECRET=ANOTHER_LONG_RANDOM_SECRET
```

Keep the S3 variables from `.env.example` and fill them in if using product image storage. Never commit `.env` files.

### 3. Run the backend and frontend

Start the backend in one terminal:

```bash
cd backend
npm run dev
```

For local development, set `VITE_API_URL=http://localhost:5000` in `frontend/.env` (the example file points to the deployed API). Then start Vite in another terminal:

```bash
cd frontend
npm run dev
```

The frontend runs on `http://localhost:5173` and the backend defaults to port `5000`.

## Screenshots

<p align="center">
  <a href="./frontend/public/screenshots/product-catalog.png"><img src="./frontend/public/screenshots/product-catalog.png" alt="Product catalog with product details and cart controls" width="180" /></a>
  <a href="./frontend/public/screenshots/category-browser.png"><img src="./frontend/public/screenshots/category-browser.png" alt="Category browser for clothing, shoes, and accessories" width="180" /></a>
  <a href="./frontend/public/screenshots/cart.png"><img src="./frontend/public/screenshots/cart.png" alt="Shopping cart with quantity controls and checkout total" width="180" /></a>
  <a href="./frontend/public/screenshots/orders-and-returns.png"><img src="./frontend/public/screenshots/orders-and-returns.png" alt="Order history with delivery status and return request flow" width="180" /></a>
</p>

<p align="center">Click an image to view it in full size.</p>

## License

This project is available under the MIT License.
