<div align="center">
  <img src="https://cdn-icons-png.flaticon.com/512/3514/3514491.png" alt="SoiShop Logo" width="80" />
  <h1>SoiShop - Full-Stack MERN E-Commerce App</h1>
  <p>A modern full-stack e-commerce platform built with React on the frontend and Express + MongoDB on the backend.</p>
</div>

---

## 🛠 Tech Stack

- **Frontend:** React.js, Redux Toolkit, AuthContext
- **Backend:** Node.js, Express.js
- **Database:** MongoDB with Mongoose
- **Features:** Product browsing, cart, checkout, authentication, admin dashboard, payments, and image uploads
- **Payments:** Razorpay integration
- **Storage:** Cloudinary for product image uploads

---

## 🚀 Quick Start

### 1️⃣ Environment Setup

Create a `.env` file inside the backend folder with:

```env
PORT=9000
NODE_ENV=development
MONGO_URI=mongodb+srv://<username>:<password>@<cluster-url>/<database>?retryWrites=true&w=majority
JWT_SECRET=super_secret_key
RAZORPAY_KEY_ID=your_key_id
RAZORPAY_KEY_SECRET=your_key_secret
```

### 2️⃣ Install Dependencies

From the root folder, install dependencies for both frontend and backend:

```bash
npm install
cd frontend && npm install
cd ../backend && npm install
```

### 3️⃣ Run the App

Start the backend and frontend:

```bash
cd backend && npm run dev
cd ../frontend && npm start
```

### 4️⃣ Seed Demo Data

Populate the database with sample products and an admin user:

```bash
cd backend && npm run seed
```

> Admin login: `admin@shopnest.com` / `password123`

---

## ☁️ Deployment

This app can be deployed to services like Render or Railway. Make sure to set the same environment variables in production, including the correct MongoDB Atlas URI and `NODE_ENV=production`.
