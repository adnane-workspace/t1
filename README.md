# Product CRUD Application

A modern, full-stack CRUD (Create, Read, Update, Delete) application for managing products. Built with React, Express, PostgreSQL, and Prisma ORM.

## Features

- **Dashboard**: View statistics (total products, categories, stock quantity, stock value)
- **Product Management**: Full CRUD operations on products
- **Search & Filter**: Search products by name or category, filter by category
- **Modern UI**: Responsive design with Tailwind CSS
- **Toast Notifications**: User feedback for all actions
- **Validation**: Both frontend and backend data validation
- **Error Handling**: Centralized error handling with proper HTTP status codes

## Tech Stack

### Frontend
- React 18 with Vite
- Tailwind CSS
- React Router
- Axios
- Lucide React (icons)
- React Toastify

### Backend
- Node.js
- Express.js
- Prisma ORM
- PostgreSQL
- Express Validator

## Project Structure

```
├── backend/
│   ├── src/
│   │   ├── controllers/
│   │   │   └── productController.js
│   │   ├── routes/
│   │   │   └── productRoutes.js
│   │   ├── services/
│   │   │   └── productService.js
│   │   ├── middlewares/
│   │   │   └── errorMiddleware.js
│   │   ├── validators/
│   │   │   └── productValidator.js
│   │   ├── app.js
│   │   └── server.js
│   ├── prisma/
│   │   ├── schema.prisma
│   │   └── seed.js
│   ├── .env
│   └── package.json
│
└── frontend/
    ├── src/
    │   ├── components/
    │   │   ├── Sidebar.jsx
    │   │   ├── Header.jsx
    │   │   ├── ProductTable.jsx
    │   │   ├── ProductForm.jsx
    │   │   ├── ProductModal.jsx
    │   │   └── ConfirmModal.jsx
    │   ├── pages/
    │   │   ├── Dashboard.jsx
    │   │   └── Products.jsx
    │   ├── layouts/
    │   │   └── DashboardLayout.jsx
    │   ├── services/
    │   │   └── productService.js
    │   ├── hooks/
    │   │   ├── useProducts.js
    │   │   └── useDashboardStats.js
    │   ├── App.jsx
    │   ├── main.jsx
    │   └── index.css
    ├── .env
    └── package.json
```

## Prerequisites

Before you begin, ensure you have the following installed:

- **Node.js** (v18 or higher)
- **PostgreSQL** (v14 or higher)
- **npm** or **yarn**

## Installation

### 1. Install Node.js

Download and install Node.js from the official website:
https://nodejs.org/

Or use a version manager:
```bash
# Using nvm (recommended)
nvm install 18
nvm use 18
```

### 2. Install PostgreSQL

**Windows:**
- Download PostgreSQL from https://www.postgresql.org/download/windows/
- Run the installer
- Set password for postgres user (default: postgres)

**macOS:**
```bash
brew install postgresql@14
brew services start postgresql@14
```

**Linux (Ubuntu):**
```bash
sudo apt update
sudo apt install postgresql postgresql-contrib
sudo systemctl start postgresql
```

### 3. Create the Database

Connect to PostgreSQL and create the database:

```bash
# Connect to PostgreSQL
psql -U postgres

# Create database
CREATE DATABASE crud_db;

# Exit
\q
```

## Backend Setup

### 1. Navigate to backend directory

```bash
cd backend
```

### 2. Install dependencies

```bash
npm install
```

### 3. Configure Environment Variables

Edit the `.env` file and update the DATABASE_URL with your PostgreSQL credentials:

```env
DATABASE_URL="postgresql://postgres:YOUR_PASSWORD@localhost:5432/crud_db?schema=public"
PORT=5000
```

Replace `YOUR_PASSWORD` with your PostgreSQL password.

### 4. Run Prisma Migrations

```bash
npx prisma migrate dev
```

This command will:
- Create the required tables in your database
- Generate the Prisma client

### 5. Seed the Database (Optional)

Populate the database with sample products:

```bash
npx prisma db seed
```

Or alternatively:
```bash
node prisma/seed.js
```

### 6. Start the Backend Server

```bash
npm run dev
```

The server will start on http://localhost:5000

## Frontend Setup

### 1. Navigate to frontend directory

```bash
cd frontend
```

### 2. Install dependencies

```bash
npm install
```

### 3. Configure Environment Variables

The `.env` file is already configured to connect to the backend:

```env
VITE_API_URL=http://localhost:5000/api
```

### 4. Start the Frontend Development Server

```bash
npm run dev
```

The application will open in your browser at http://localhost:3000

## Usage

1. Open http://localhost:3000 in your browser
2. View the **Dashboard** to see product statistics
3. Navigate to **Products** to:
   - View all products in a table
   - Search products by name or category
   - Filter by category
   - Add new products
   - View product details
   - Edit existing products
   - Delete products (with confirmation)

## API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | /api/products | Get all products (supports ?search= and ?category=) |
| GET | /api/products/:id | Get a single product |
| POST | /api/products | Create a new product |
| PUT | /api/products/:id | Update a product |
| DELETE | /api/products/:id | Delete a product |
| GET | /api/products/stats/dashboard | Get dashboard statistics |
| GET | /api/products/categories | Get all unique categories |

## Product Data Model

| Field | Type | Required | Description |
|-------|------|----------|-------------|
| id | Integer | Auto | Unique identifier |
| name | String | Yes | Product name |
| description | String | No | Product description |
| price | Float | Yes | Product price (>= 0) |
| quantity | Integer | Yes | Stock quantity (>= 0) |
| category | String | Yes | Product category |
| createdAt | DateTime | Auto | Creation timestamp |
| updatedAt | DateTime | Auto | Last update timestamp |

## Available Scripts

### Backend

```bash
npm run dev          # Start development server (with auto-reload)
npm start           # Start production server
npx prisma migrate dev   # Run database migrations
npx prisma db seed  # Seed database with sample data
```

### Frontend

```bash
npm run dev     # Start development server
npm run build   # Build for production
npm run preview # Preview production build
```

## Troubleshooting

### Database Connection Issues

1. Make sure PostgreSQL is running:
   ```bash
   # Windows
   services.msc # Look for PostgreSQL service
   
   # macOS
   brew services list
   
   # Linux
   sudo systemctl status postgresql
   ```

2. Verify credentials in `.env`:
   ```env
   DATABASE_URL="postgresql://postgres:YOUR_PASSWORD@localhost:5432/crud_db?schema=public"
   ```

3. Test database connection:
   ```bash
   psql -U postgres -d crud_db -c "SELECT 1;"
   ```

### Port Already in Use

If port 5000 or 3000 is already in use, you can change it:

- Backend: Edit `PORT` in `backend/.env`
- Frontend: Edit `port` in `frontend/vite.config.js`

### Prisma Issues

Reset the database and re-run migrations:
```bash
npx prisma migrate reset
```

## License

ISC