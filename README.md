<div align="center">

  <h1>🍅 Tomato — Food Delivery Platform</h1>

  <p>
    <strong>A full-stack MERN food delivery web application featuring Razorpay checkout, live order tracking, and a dedicated admin fulfillment dashboard.</strong>
  </p>

  <p>
    <a href="#screenshots">Screenshots</a> •
    <a href="#features">Features</a> •
    <a href="#tech-stack">Tech Stack</a> •
    <a href="#quick-start">Quick Start</a> •
    <a href="#api-reference">API Reference</a> •
    <a href="#environment-variables">Environment Variables</a> •
    <a href="#license">License</a>
  </p>

  <p>
    <img src="https://img.shields.io/badge/React-18-61DAFB?style=flat-square&logo=react&logoColor=black" alt="React 18" />
    <img src="https://img.shields.io/badge/Node.js-v20-339933?style=flat-square&logo=node.js&logoColor=white" alt="Node.js" />
    <img src="https://img.shields.io/badge/Express-4.x-000000?style=flat-square&logo=express&logoColor=white" alt="Express" />
    <img src="https://img.shields.io/badge/MongoDB-Atlas-47A248?style=flat-square&logo=mongodb&logoColor=white" alt="MongoDB" />
    <img src="https://img.shields.io/badge/Vite-5.x-646CFF?style=flat-square&logo=vite&logoColor=white" alt="Vite" />
    <img src="https://img.shields.io/badge/Razorpay-Gateway-02042B?style=flat-square&logo=razorpay&logoColor=white" alt="Razorpay" />
    <img src="https://img.shields.io/badge/License-MIT-yellow?style=flat-square" alt="License" />
  </p>

</div>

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
- **Dynamic Menu Browsing**: Instant category filtering with smooth scrolling to sections.
- **Persistent Cart**: Database-backed cart state that stays in sync across sessions and refreshes.
- **Payment Processing**: Integrated Razorpay modal checkout supporting Cards, UPI, NetBanking, and simulated test payments.
- **Order Tracking**: Dedicated `/myorders` page displaying purchased items, amounts, timestamps, and live status badges (`Food Processing`, `Out for delivery`, `Delivered`).

### Admin Dashboard
- **Inventory Management**: Real-time listing of menu items with image previews, category tags, price display, and one-click deletion.
- **Item Creation**: File upload workflow via Multer disk storage for dish photos, name, description, category, and pricing.
- **Order Control**: Centralized feed of all incoming customer orders with complete delivery address, contact details, item lists, and instant status updates.

---

## 🛠️ Tech Stack

| Domain | Technologies |
| :--- | :--- |
| **Frontend** | React 18, Vite, React Router v6, Axios, Context API |
| **Admin Panel** | React 18, Vite, React Router v6, Axios, React Toastify |
| **Backend** | Node.js, Express.js, Multer |
| **Database** | MongoDB Atlas, Mongoose ODM |
| **Security & Auth** | JWT (`jsonwebtoken`), Bcrypt.js, Validator |
| **Payments** | Razorpay Node SDK & Checkout.js |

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
git clone https://github.com/your-username/food-delivery-app.git
cd food-delivery-app
```

### 2. Configure Backend
```bash
cd backend
npm install
```

Create a `.env` file in the `backend/` folder:
```env
PORT=4000
MONGODB_USERNAME=your_mongodb_username
MONGODB_PASSWORD=your_mongodb_password
JWT_SECRET=your_jwt_secret_key
FRONTEND_URL=http://localhost:5173
RAZORPAY_TEST_API_KEY=rzp_test_xxxxxxxxxxxx
RAZORPAY_TEST_SECRET_KEY=your_razorpay_secret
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

## 🔐 Environment Variables

| Variable | Required | Description | Example |
| :--- | :---: | :--- | :--- |
| `PORT` | Optional | Port for the Express server | `4000` |
| `MONGODB_USERNAME` | **Yes** | MongoDB Atlas cluster username | `dbUser` |
| `MONGODB_PASSWORD` | **Yes** | MongoDB Atlas cluster password | `dbPassword123` |
| `JWT_SECRET` | **Yes** | Secret string used to sign JWT auth tokens | `random_long_secret_hash` |
| `FRONTEND_URL` | **Yes** | Origin URL for CORS and payment callbacks | `http://localhost:5173` |
| `RAZORPAY_TEST_API_KEY` | **Yes** | Razorpay public test API key | `rzp_test_Ty3W1lgtrnlKbe` |
| `RAZORPAY_TEST_SECRET_KEY` | **Yes** | Razorpay secret key | `your_secret_key` |

---

## 📡 API Reference

All routes are prefixed with `/api`. Protected routes require a JWT token in the `token` header or `Authorization: Bearer <token>`.

### Authentication
| Method | Endpoint | Auth | Description | Request Body |
| :--- | :--- | :---: | :--- | :--- |
| `POST` | `/api/user/register` | No | Register a new user | `{ "name": "...", "email": "...", "password": "..." }` |
| `POST` | `/api/user/login` | No | Authenticate user & receive JWT | `{ "email": "...", "password": "..." }` |

### Food Items
| Method | Endpoint | Auth | Description | Request Body |
| :--- | :--- | :---: | :--- | :--- |
| `GET` | `/api/food/list` | No | Retrieve all food items | _None_ |
| `POST` | `/api/food/add` | No | Add food item with photo | `FormData`: `name`, `price`, `description`, `category`, `image` |
| `POST` / `DELETE` | `/api/food/remove` | No | Delete food item and unlink photo | `{ "id": "food_id" }` |

### Cart Operations
| Method | Endpoint | Auth | Description | Request Body |
| :--- | :--- | :---: | :--- | :--- |
| `POST` | `/api/cart/add` | **Yes** | Increment item in user cart | `{ "itemId": "food_id" }` |
| `POST` | `/api/cart/remove` | **Yes** | Decrement item (deletes if 0) | `{ "itemId": "food_id" }` |
| `GET` / `POST` | `/api/cart/get` | **Yes** | Retrieve user's current cart data | _None_ |

### Orders & Payments
| Method | Endpoint | Auth | Description | Request Body |
| :--- | :--- | :---: | :--- | :--- |
| `POST` | `/api/order/place` | **Yes** | Create order & get Razorpay order ID | `{ "items": [...], "amount": 250, "address": { ... } }` |
| `POST` | `/api/order/verify` | No | Verify payment signature & update order | `{ "orderId": "...", "razorpay_order_id": "...", "razorpay_signature": "..." }` |
| `POST` | `/api/order/userorders` | **Yes** | Get order history for current user | _None_ |
| `GET` | `/api/order/list` | No | Admin: Get all customer orders | _None_ |
| `POST` | `/api/order/status` | No | Admin: Update fulfillment status | `{ "orderId": "...", "status": "Out for delivery" }` |

---

## 📁 Repository Structure

```text
├── admin/                 # Admin panel (React + Vite)
│   ├── src/pages/         # Add Item, List Items, Orders Management
│   └── vite.config.js     # Dev server pinned to port 5174
├── backend/               # Express.js REST API & MongoDB models
│   ├── config/            # Database connection
│   ├── controller/        # User, food, cart, and order business logic
│   ├── middleware/        # JWT verification middleware
│   ├── models/            # Mongoose schemas
│   ├── routes/            # Express routers
│   ├── uploads/           # Static food item uploads
│   └── index.js           # Server entry point on port 4000
├── frontend/              # Customer-facing storefront (React + Vite)
│   ├── src/Context/       # Global StoreContext state
│   ├── src/pages/         # Home, Cart, PlaceOrder, Verify, MyOrders
│   └── vite.config.js     # Dev server pinned to port 5173
├── Screenshots/           # UI previews and showcase assets
├── LICENSE                # MIT License
└── README.md              # Project documentation
```