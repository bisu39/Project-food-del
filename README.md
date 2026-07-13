# Project Food Delivery

A full-stack food delivery web application with three main parts:
- a customer-facing storefront
- an admin dashboard for managing food items and orders
- a backend API for authentication, cart, orders, and file uploads

## Overview

This project lets users browse food items, add them to a cart, place orders, and view their past orders. Administrators can manage the menu, upload food images, and review incoming orders.

## Features

### Customer App
- Browse food categories and menu items
- Add items to cart
- Place orders
- View order history
- User authentication and protected routes

### Admin Panel
- Add new food items
- Upload and manage food images
- View and manage orders
- Remove food items from the menu

### Backend API
- RESTful endpoints for food, users, cart, and orders
- MongoDB data storage
- JWT-based authentication
- Image upload handling
- Stripe payment integration

## Project Structure

```text
project-food-del/
├── admin/          # Admin dashboard (React + Vite)
├── backend/        # Express server and API
├── frontend/       # Customer-facing website (React + Vite)
├── food-del-assets/
├── uploads/        # Uploaded food images
└── README.md
```

## Tech Stack

### Frontend
- React
- Vite
- React Router
- Axios
- React Toastify

### Admin
- React
- Vite
- React Router
- React Toastify
- Axios

### Backend
- Node.js
- Express.js
- MongoDB with Mongoose
- JWT Authentication
- Multer for image uploads
- Stripe for payments

## Prerequisites

Make sure you have the following installed:
- Node.js (v18 or newer recommended)
- npm or yarn
- MongoDB database (local or Atlas)

## Installation

1. Clone the repository
   ```bash
   git clone <repository-url>
   cd Project-food-del
   ```

2. Install backend dependencies
   ```bash
   cd backend
   npm install
   ```

3. Install frontend dependencies
   ```bash
   cd ../frontend
   npm install
   ```

4. Install admin dependencies
   ```bash
   cd ../admin
   npm install
   ```

## Environment Variables

Create a .env file inside the backend folder with the following variables:

```env
mongo_url=your_mongodb_connection_string
JWT_SECRET=your_jwt_secret
STRIPE_SECRET_KEY=your_stripe_secret_key
FRONTEND_URL=http://localhost:5173
```

## Running the Application

### Start the backend
```bash
cd backend
npm start
```

The backend server will run on port 4000.

### Start the frontend
```bash
cd frontend
npm run dev
```

### Start the admin panel
```bash
cd admin
npm run dev
```

## API Overview

The backend exposes endpoints under:
- /api/food
- /api/user
- /api/cart
- /api/order
- /image

## Notes

- Food images are stored in the uploads directory.
- The admin panel is intended for managing the menu and orders.
- Stripe integration requires a valid test or live secret key.

## License

This project is for educational and personal development purposes.
