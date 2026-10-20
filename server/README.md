# RendezUp — Backend RESTful API (MERN Stack) 🚀

This is the Express & MongoDB backend service for **RendezUp**, a modern appointment scheduling and enterprise management platform developed for the **4IIR PFA** at **EMSI**.

---

## 🛠️ Tech Stack

* **Runtime**: [Node.js](https://nodejs.org/) (v18+)
* **Framework**: [Express.js](https://expressjs.com/) (v4.21)
* **Database**: [MongoDB](https://www.mongodb.com/) with [Mongoose](https://mongoosejs.com/) (v8.10)
* **Authentication**: [JSON Web Tokens (JWT)](https://jwt.io/) & [bcryptjs](https://github.com/dcodeIO/bcrypt.js)
* **Middleware**: CORS, Morgan (HTTP logging), Centralized Error Handler

---

## 📁 Directory Structure

```
server/
├── config/
│   └── db.js                 # MongoDB connection
├── controllers/
│   ├── authController.js       # Register, Login, Me, User profile
│   ├── appointmentController.js# Appointment CRUD & status management
│   ├── serviceController.js    # Service offerings management
│   └── dashboardController.js  # Analytics, KPIs & chart aggregation
├── middleware/
│   ├── auth.js                 # JWT verification & Role-based Access Control
│   └── errorHandler.js         # Centralized error responses
├── models/
│   ├── User.js                 # User schema (roles: client, provider, admin)
│   ├── Service.js              # Services schema
│   └── Appointment.js          # Appointment schema
├── routes/
│   ├── authRoutes.js           # /api/auth
│   ├── appointmentRoutes.js    # /api/appointments
│   ├── serviceRoutes.js        # /api/services
│   └── dashboardRoutes.js      # /api/dashboard
├── scripts/
│   └── seed.js                 # Test accounts & sample appointments
├── .env.example                # Environment variables template
├── package.json
└── server.js                   # Application entrypoint
```

---

## ⚡ Quick Start

### 1. Install Dependencies
```bash
cd server
npm install
```

### 2. Configure Environment Variables
Copy `.env.example` to `.env` (or customize):
```bash
PORT=5000
NODE_ENV=development
MONGO_URI=mongodb://localhost:27017/rendezup
JWT_SECRET=rendezup_jwt_super_secret_key_2026_change_in_production
JWT_EXPIRE=30d
CLIENT_URL=http://localhost:3000
```

> **Note**: Make sure MongoDB is running locally (`mongod`), or use a cloud **MongoDB Atlas** connection string in `MONGO_URI`.

### 3. Seed the Database
Populates the database with realistic sample users, services, and appointment records:
```bash
npm run seed
```

**Pre-configured Test Accounts**:
* **Admin**: `admin@rendezup.com` / `password123`
* **Provider**: `sarah.alami@rendezup.com` / `password123`
* **Provider**: `karim.bennani@rendezup.com` / `password123`
* **Client**: `amine@client.com` / `password123`

### 4. Start the Server
* **Development mode** (auto-reload with nodemon):
  ```bash
  npm run dev
  ```
* **Production mode**:
  ```bash
  npm start
  ```
* Base URL: `http://localhost:5000`
* Health Check: `http://localhost:5000/api/health`

---

## 📡 API Endpoints

### 🔐 Authentication (`/api/auth`)
| Method | Endpoint | Access | Description |
| :--- | :--- | :--- | :--- |
| `POST` | `/api/auth/register` | Public | Register a new client/provider account |
| `POST` | `/api/auth/login` | Public | Login with email & password, returns JWT |
| `GET` | `/api/auth/me` | Private | Get current user's profile |
| `PUT` | `/api/auth/updateprofile` | Private | Update user details (name, phone, bio, avatar) |
| `GET` | `/api/auth/users` | Private (Admin/Provider) | List users by role |

### 📅 Appointments (`/api/appointments`)
| Method | Endpoint | Access | Description |
| :--- | :--- | :--- | :--- |
| `GET` | `/api/appointments` | Private | Get user's appointments (scoped by role & filters) |
| `GET` | `/api/appointments/:id` | Private | Get appointment details |
| `POST` | `/api/appointments` | Private | Book a new appointment (checks slot conflicts) |
| `PATCH`| `/api/appointments/:id/status` | Private | Change status (`PENDING`, `CONFIRMED`, `CANCELLED`, `COMPLETED`) |
| `DELETE`| `/api/appointments/:id` | Private | Cancel/delete an appointment |

### 💼 Services (`/api/services`)
| Method | Endpoint | Access | Description |
| :--- | :--- | :--- | :--- |
| `GET` | `/api/services` | Public | List all available services |
| `GET` | `/api/services/:id` | Public | Get single service details |
| `POST` | `/api/services` | Private (Provider/Admin) | Create a new service |
| `PUT` | `/api/services/:id` | Private (Provider/Admin) | Update service details & pricing |
| `DELETE`| `/api/services/:id` | Private (Provider/Admin) | Deactivate a service |

### 📊 Dashboard Analytics (`/api/dashboard`)
| Method | Endpoint | Access | Description |
| :--- | :--- | :--- | :--- |
| `GET` | `/api/dashboard/stats` | Private (Admin/Provider) | Get KPIs, weekly chart data, status breakdown |
