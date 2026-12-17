<div align="center">

  <h1>🍅 Tomato — Food Delivery Platform</h1>

  <p>
    <strong>A full-stack MERN food delivery web application featuring Razorpay checkout, live order tracking, and a dedicated admin fulfillment dashboard.</strong>
  </p>

  <p>
    <a href="#live-demo">Live Demo</a> •
    <a href="#screenshots">Screenshots</a> •
    <a href="#features">Features</a> •
    <a href="#tech-stack">Tech Stack</a> •
    <a href="#quick-start">Quick Start</a> •
    <a href="#deployment">Deployment</a> •
    <a href="#api-reference">API Reference</a> •
    <a href="#environment-variables">Environment Variables</a>
  </p>

  <p>
    <img src="https://img.shields.io/badge/React-19-61DAFB?style=flat-square&logo=react&logoColor=black" alt="React 19" />
    <img src="https://img.shields.io/badge/Node.js-v22-339933?style=flat-square&logo=node.js&logoColor=white" alt="Node.js" />
    <img src="https://img.shields.io/badge/Express-5.x-000000?style=flat-square&logo=express&logoColor=white" alt="Express 5" />
    <img src="https://img.shields.io/badge/MongoDB-Atlas-47A248?style=flat-square&logo=mongodb&logoColor=white" alt="MongoDB Atlas" />
    <img src="https://img.shields.io/badge/Cloudinary-Media-3448C5?style=flat-square&logo=cloudinary&logoColor=white" alt="Cloudinary" />
    <img src="https://img.shields.io/badge/Vite-8.x-646CFF?style=flat-square&logo=vite&logoColor=white" alt="Vite 8" />
    <img src="https://img.shields.io/badge/Razorpay-Gateway-02042B?style=flat-square&logo=razorpay&logoColor=white" alt="Razorpay" />
    <img src="https://img.shields.io/badge/Vercel-Deployed-000000?style=flat-square&logo=vercel&logoColor=white" alt="Vercel" />
  </p>

</div>

---

## 🌐 Live Demo

| App | Live URL |
| :--- | :--- |
| **Customer Storefront** | [frontend-tomato-sg.vercel.app](https://frontend-tomato-sg.vercel.app/) |
| **Admin Dashboard** | [admin-tomato-sg.vercel.app](https://admin-tomato-sg.vercel.app/) |
| **Backend REST API** | [backend-tomato.vercel.app](https://backend-tomato.vercel.app/) |

> **Test Checkout:** Sign up or log in, apply promo code `TOMATO20` (20% off up to ₹100) or `FREEDEL` (free delivery), and use Razorpay test UPI **`success@razorpay`** during checkout.

---

## 📸 Screenshots

### Customer Web App

<table>
  <tr>
    <td width="50%">
      <h4 align="center">Explore Menu & Hero</h4>
      <img src="Screenshots/01-home.png" alt="Home Screen" width="100%" />
    </td>
    <td width="50%">
      <h4 align="center">Category Filtering & Dishes</h4>
      <img src="Screenshots/04-menu.png" alt="Menu Catalog" width="100%" />
    </td>
  </tr>
  <tr>
    <td width="50%">
      <h4 align="center">Cart & Delivery Calculation</h4>
      <img src="Screenshots/06-cart.png" alt="Cart View" width="100%" />
    </td>
    <td width="50%">
      <h4 align="center">Delivery Address & Checkout</h4>
      <img src="Screenshots/07-checkout.png" alt="Checkout Details" width="100%" />
    </td>
  </tr>
  <tr>
    <td width="50%">
      <h4 align="center">Razorpay Test Gateway Modal</h4>
      <img src="Screenshots/08-razorpay-test.png" alt="Razorpay Checkout" width="100%" />
    </td>
    <td width="50%">
      <h4 align="center">Real-Time Order Tracking</h4>
      <img src="Screenshots/10-my-orders.png" alt="Order History" width="100%" />
    </td>
  </tr>
</table>

### Admin Management Panel

<table>
  <tr>
    <td width="33%">
      <h4 align="center">Food Catalog Inventory</h4>
      <img src="Screenshots/Admin/list-items.png" alt="List Items" width="100%" />
    </td>
    <td width="33%">
      <h4 align="center">Add New Dish (Upload)</h4>
      <img src="Screenshots/Admin/add-items.png" alt="Add Item" width="100%" />
    </td>
    <td width="33%">
      <h4 align="center">Order Fulfillment Status</h4>
      <img src="Screenshots/Admin/view-orders.png" alt="Manage Orders" width="100%" />
    </td>
  </tr>
</table>

---

## ✨ Features

### Customer Storefront
- **User Authentication**: Secure signup and login powered by JSON Web Tokens (JWT) and Bcrypt encryption.
- **Dynamic Menu & Search**: Instant category filtering and live navbar dish search.
- **Persistent Cart & Promo Codes**: Database-backed cart state with server-verified promo codes (`TOMATO20`, `FREEDEL`).
- **Payment Processing**: Integrated Razorpay modal checkout supporting Cards, UPI, NetBanking, and simulated test payments.
- **Order Tracking**: Dedicated `/myorders` page displaying purchased items, amounts, timestamps, and live status badges (`Food Processing`, `Out for delivery`, `Delivered`).

### Admin Dashboard
- **Admin Authentication**: Protected dashboard login backed by JWT role verification (`ADMIN_EMAIL` / `ADMIN_PASSWORD`).
- **Inventory Management**: Real-time listing of menu items with Cloudinary image previews, category tags, price display, and one-click deletion.
- **Item Creation**: File upload workflow via Multer disk storage for dish photos, name, description, category, and pricing.
- **Order Control**: Centralized feed of all incoming customer orders with complete delivery address, contact details, item lists, and instant status updates.

---

## 🛠️ Tech Stack

| Domain | Technologies |
| :--- | :--- |
| **Frontend** | React 19, Vite 8, React Router v7, Axios, Context API |
| **Admin Panel** | React 19, Vite 8, React Router v7, Axios, React Toastify |
| **Backend** | Node.js, Express 5, Multer |
| **Database & Media** | MongoDB Atlas, Mongoose 9, Cloudinary |
| **Security & Auth** | JWT (`jsonwebtoken`), Bcrypt, Validator |
| **Payments & Hosting** | Razorpay Node SDK & Checkout.js, Vercel |

---

## 🌐 Service Ports

| Service | Directory | Port | URL |
| :--- | :--- | :---: | :--- |
| **Backend API** | `/backend` | `4000` | `http://localhost:4000` |
| **Customer App** | `/frontend` | `5173` | `http://localhost:5173` |
| **Admin Panel** | `/admin` | `5174` | `http://localhost:5174` |

---

## 🚀 Quick Start

### 1. Clone the repository
```bash
git clone https://github.com/sahilgulunjkar/tomato.git
cd tomato
```

### 2. Configure Backend
```bash
cd backend
npm install
```

Create a `.env` file in the `backend/` folder (see `backend/.env.example`):
```env
PORT=4000
MONGODB_URI=mongodb+srv://<username>:<password>@<cluster>.mongodb.net/food-delevery-app?retryWrites=true&w=majority
JWT_SECRET=your_jwt_secret_key
ADMIN_EMAIL=admin@tomato.com
ADMIN_PASSWORD=your_admin_password
RAZORPAY_TEST_API_KEY=rzp_test_xxxxxxxxxxxx
RAZORPAY_TEST_SECRET_KEY=your_razorpay_secret
CLOUDINARY_CLOUD_NAME=your_cloud_name
CLOUDINARY_API_KEY=your_api_key
CLOUDINARY_API_SECRET=your_api_secret
```

Start the backend:
```bash
npm run server
# Starts server at http://localhost:4000
```

### 3. Start Customer Frontend
In a new terminal:
```bash
cd frontend
npm install
npm run dev
# Running at http://localhost:5173
```

### 4. Start Admin Dashboard
In a new terminal:
```bash
cd admin
npm install
npm run dev
# Running at http://localhost:5174
```

---

## ☁️ Deployment

All three apps (`backend`, `frontend`, and `admin`) are configured for **Vercel** free-tier deployment with **MongoDB Atlas** and **Cloudinary**:

1. **Backend (`backend/`)** — Deployed as a Vercel Serverless Express app via `backend/api/index.js` and `backend/vercel.json`. Set `MONGODB_URI`, `JWT_SECRET`, `ADMIN_EMAIL`, `ADMIN_PASSWORD`, `RAZORPAY_*`, `CLOUDINARY_*`, and optional `CORS_ORIGINS`.
2. **Customer Frontend (`frontend/`)** — Deployed as a Vite SPA (`frontend/vercel.json`) with `VITE_BACKEND_URL` pointing to the backend URL.
3. **Admin Dashboard (`admin/`)** — Deployed as a Vite SPA (`admin/vercel.json`) with `VITE_BACKEND_URL` pointing to the backend URL.

---

## 🔐 Environment Variables

### Backend (`backend/.env`)
| Variable | Required | Description | Example |
| :--- | :---: | :--- | :--- |
| `PORT` | Optional | Port for local Express server | `4000` |
| `MONGODB_URI` | **Yes** | Full MongoDB Atlas connection string | `mongodb+srv://.../food-delevery-app` |
| `JWT_SECRET` | **Yes** | Secret string used to sign JWT auth tokens | `random_long_secret_hash` |
| `ADMIN_EMAIL` | Optional | Optional admin email enforced on admin sign-in | `admin@tomato.com` |
| `ADMIN_PASSWORD` | **Yes** (Admin) | Password required for Admin dashboard sign-in | `strong_admin_password` |
| `CORS_ORIGINS` | Optional | Comma-separated allowed frontend/admin origins | `https://app.vercel.app,https://admin.vercel.app` |
| `RAZORPAY_TEST_API_KEY` | Optional | Razorpay public test API key | `rzp_test_xxxxxxxxxxxx` |
| `RAZORPAY_TEST_SECRET_KEY` | Optional | Razorpay secret key | `your_secret_key` |
| `CLOUDINARY_CLOUD_NAME` | **Yes** (Prod) | Cloudinary cloud name for persistent dish images | `your_cloud_name` |
| `CLOUDINARY_API_KEY` | **Yes** (Prod) | Cloudinary API key | `123456789012345` |
| `CLOUDINARY_API_SECRET` | **Yes** (Prod) | Cloudinary API secret | `your_cloudinary_secret` |

### Frontend & Admin (`.env`)
| Variable | Required | Description | Example |
| :--- | :---: | :--- | :--- |
| `VITE_BACKEND_URL` | **Yes** (Prod) | Base URL of the deployed backend API | `https://your-backend.vercel.app` |

---

## 📡 API Reference

All routes are prefixed with `/api`. Protected routes require a JWT token in the `token` header or `Authorization: Bearer <token>`.

### Health & Status
| Method | Endpoint | Auth | Description | Request Body |
| :--- | :--- | :---: | :--- | :--- |
| `GET` | `/health` | No | Server & MongoDB connection check | _None_ |

### Authentication
| Method | Endpoint | Auth | Description | Request Body |
| :--- | :--- | :---: | :--- | :--- |
| `POST` | `/api/user/register` | No | Register a new user | `{ "name": "...", "email": "...", "password": "..." }` |
| `POST` | `/api/user/login` | No | Authenticate user & receive JWT | `{ "email": "...", "password": "..." }` |
| `POST` | `/api/user/admin` | No | Authenticate admin & receive admin JWT | `{ "email": "...", "password": "..." }` |

### Food Items
| Method | Endpoint | Auth | Description | Request Body |
| :--- | :--- | :---: | :--- | :--- |
| `GET` | `/api/food/list` | No | Retrieve all food items | _None_ |
| `POST` | `/api/food/add` | **Admin** | Add food item with photo | `FormData`: `name`, `price`, `description`, `category`, `image` |
| `POST` / `DELETE` | `/api/food/remove` | **Admin** | Delete food item and unlink photo | `{ "id": "food_id" }` |

### Cart Operations
| Method | Endpoint | Auth | Description | Request Body |
| :--- | :--- | :---: | :--- | :--- |
| `POST` | `/api/cart/add` | **Yes** | Increment item in user cart | `{ "itemId": "food_id" }` |
| `POST` | `/api/cart/remove` | **Yes** | Decrement item (deletes if 0) | `{ "itemId": "food_id" }` |
| `GET` / `POST` | `/api/cart/get` | **Yes** | Retrieve user's current cart data | _None_ |

### Orders & Payments
| Method | Endpoint | Auth | Description | Request Body |
| :--- | :--- | :---: | :--- | :--- |
| `POST` | `/api/order/place` | **Yes** | Create order & get Razorpay order ID | `{ "items": [...], "address": { ... }, "promoCode": "TOMATO20" }` |
| `POST` | `/api/order/verify` | No | Verify payment signature & update order | `{ "orderId": "...", "razorpay_order_id": "...", "razorpay_signature": "..." }` |
| `POST` | `/api/order/userorders` | **Yes** | Get order history for current user | _None_ |
| `GET` | `/api/order/list` | **Admin** | Admin: Get all customer orders | _None_ |
| `POST` | `/api/order/status` | **Admin** | Admin: Update fulfillment status | `{ "orderId": "...", "status": "Out for delivery" }` |

---

## 📁 Repository Structure

```text
├── admin/                 # Admin panel (React + Vite)
│   ├── src/pages/         # Add Item, List Items, Orders Management
│   ├── vercel.json        # Vercel SPA rewrite rules
│   └── vite.config.js     # Dev server pinned to port 5174
├── backend/               # Express.js REST API & MongoDB models
│   ├── api/               # Vercel serverless entrypoint
│   ├── config/            # MongoDB & Cloudinary setup
│   ├── controller/        # User, food, cart, and order business logic
│   ├── middleware/        # JWT verification middleware
│   ├── models/            # Mongoose schemas
│   ├── routes/            # Express routers
│   ├── scripts/           # Cloudinary upload migration script
│   ├── uploads/           # Local dev fallback for dish images
│   ├── vercel.json        # Vercel serverless routing
│   └── index.js           # Express app & local server entrypoint
├── frontend/              # Customer-facing storefront (React + Vite)
│   ├── src/Context/       # Global StoreContext state
│   ├── src/pages/         # Home, Cart, PlaceOrder, Verify, MyOrders
│   ├── vercel.json        # Vercel SPA rewrite rules
│   └── vite.config.js     # Dev server pinned to port 5173
├── Screenshots/           # UI previews and showcase assets
├── LICENSE                # MIT License
└── README.md              # Project documentation
```