# RendezUp — Smart Appointment & Management Platform ⚡️

[![React](https://img.shields.io/badge/React-19.0.0-61DAFB?logo=react&logoColor=black)](https://react.dev/)
[![Node.js](https://img.shields.io/badge/Node.js-18+-339933?logo=node.js&logoColor=white)](https://nodejs.org/)
[![Express.js](https://img.shields.io/badge/Express.js-4.21-000000?logo=express&logoColor=white)](https://expressjs.com/)
[![MongoDB](https://img.shields.io/badge/MongoDB-Mongoose_8-47A248?logo=mongodb&logoColor=white)](https://www.mongodb.com/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-3.1.8-38B2AC?logo=tailwind-css&logoColor=white)](https://tailwindcss.com/)
[![License: MIT](https://img.shields.io/badge/License-MIT-blue.svg)](LICENSE.md)

**RendezUp** is a full-stack **MERN (MongoDB, Express, React 19, Node.js)** platform designed for smart appointment scheduling, service booking, and business analytics.

Developed as part of the **4IIR PFA (Projet de Fin d'Année)** at **EMSI (École Marocaine des Sciences de l'Ingénieur)**.

---

## 🌟 Key Features

* **Smart Appointment Booking**: Schedule appointments, prevent conflicting/double bookings, and manage appointment lifecycles (`PENDING`, `CONFIRMED`, `CANCELLED`, `COMPLETED`).
* **Multi-Role Authentication & Authorization**: Secure JWT-based access control with hashed passwords (`bcryptjs`) for **Clients**, **Providers/Specialists**, and **Admins**.
* **Interactive Business Analytics**: Integrated **ApexCharts** visualizing weekly revenue, daily traffic, task progression, and appointment status distribution.
* **Modern & Responsive UI**: Built with Tailwind CSS, supporting dark/light mode and full **Right-to-Left (RTL)** layout for Arabic and multilingual use.
* **Service Offerings Catalog**: Manage services with customizable duration, pricing, categories, and assigned providers.
* **High-Performance Data Tables**: Checkable and filterable tables powered by **TanStack React Table v8**.
* **Integrated Calendar**: Date-selection and schedule inspection powered by **React Calendar**.

---

## 🛠️ Tech Stack

### Frontend (Client)
| Technology | Version / Tool | Purpose |
| :--- | :--- | :--- |
| **Framework** | [React 19](https://react.dev/) | Modern UI component hierarchy |
| **Styling** | [Tailwind CSS 3](https://tailwindcss.com/) & PostCSS | Responsive design & dark mode |
| **RTL Support** | `tailwindcss-rtl` | Right-to-Left bidirectional layouts |
| **Routing** | [React Router v6](https://reactrouter.com/) | Layout management (`/admin`, `/auth`, `/rtl`) |
| **Data Viz** | [ApexCharts](https://apexcharts.com/) | Real-time analytics charts |
| **Data Tables** | [TanStack Table v8](https://tanstack.com/table) | Headless data grids |
| **Calendar** | [React Calendar](https://github.com/wojtekmaj/react-calendar) | Appointment scheduling |
| **Icons** | [React Icons](https://react-icons.github.io/react-icons/) | Material & Feather icons |

### Backend (Server)
| Technology | Version / Tool | Purpose |
| :--- | :--- | :--- |
| **Runtime** | [Node.js](https://nodejs.org/) (v18+) | JavaScript server runtime |
| **Framework** | [Express.js](https://expressjs.com/) (v4.21) | RESTful API architecture |
| **Database** | [MongoDB](https://www.mongodb.com/) & [Mongoose](https://mongoosejs.com/) (v8.10) | NoSQL document storage & schema modeling |
| **Auth** | [JSON Web Tokens (JWT)](https://jwt.io/) & [bcryptjs](https://github.com/dcodeIO/bcrypt.js) | Stateless auth & password security |
| **Middleware** | CORS, Morgan, ErrorHandler | Logging, origin security, centralized errors |

---

## 🚀 Getting Started

### Prerequisites
* **Node.js** (v18+ LTS recommended) and **npm**
* **MongoDB** (local instance running on `mongodb://localhost:27017` or a MongoDB Atlas cloud URI)

### 1. Clone the Repository
```bash
git clone https://github.com/hamzafourkane/RendezUp.git
cd RendezUp
```

### 2. Backend Setup
From the project root:

```bash
# Navigate to the server folder and install dependencies
cd server
npm install

# (Optional) Seed the database with sample users, services, and appointments
npm run seed

# Start the backend server in development mode
npm run dev
```

The API will be running at `http://localhost:5000` (Health Check: `http://localhost:5000/api/health`).

#### 🔑 Pre-configured Seed Accounts:
| Role | Email | Password |
| :--- | :--- | :--- |
| **Admin** | `admin@rendezup.com` | `password123` |
| **Provider** | `sarah.alami@rendezup.com` | `password123` |
| **Provider** | `karim.bennani@rendezup.com` | `password123` |
| **Client** | `amine@client.com` | `password123` |

---

### 3. Frontend Setup
In a new terminal window from the project root:

```bash
# Install frontend dependencies
npm install

# Start the React frontend application
npm start
```

The application will launch automatically at `http://localhost:3000`.

---

## 📁 Project Structure

```
RendezUp/
├── public/                 # Static assets, HTML template, favicon
├── server/                 # Express.js REST API & MongoDB Backend
│   ├── config/             # MongoDB connection setup
│   ├── controllers/        # Auth, Appointment, Service & Dashboard controllers
│   ├── middleware/         # JWT verification & error handling
│   ├── models/             # Mongoose schemas (User, Service, Appointment)
│   ├── routes/             # API route endpoints
│   ├── scripts/            # Database seeder script
│   ├── .env.example        # Environment variables configuration
│   ├── package.json        # Backend dependencies
│   ├── README.md           # Backend documentation
│   └── server.js           # Server entrypoint
├── src/                    # React 19 Client
│   ├── assets/             # Images, styling, custom CSS
│   ├── components/         # Reusable UI components (Sidebar, Navbar, Cards)
│   ├── layouts/            # Layout wrappers (Admin, RTL, Auth)
│   ├── routes.js           # Frontend route definitions
│   ├── services/           # Frontend API client (api.js)
│   ├── variables/          # Chart mock configurations and tables
│   ├── views/              # Pages (Dashboard, Marketplace, Profile, Tables, SignIn)
│   ├── App.jsx             # Root application component
│   └── index.js            # React mount entrypoint
├── .gitignore              # Ignored files (node_modules, build, .env)
├── package.json            # Frontend package and root convenience scripts
├── tailwind.config.js      # Tailwind CSS configuration
└── README.md               # Main project documentation
```

---

## 📡 Core API Endpoints

| Category | Endpoint | Method | Access | Description |
| :--- | :--- | :--- | :--- | :--- |
| **Auth** | `/api/auth/register` | `POST` | Public | Register client/provider account |
| **Auth** | `/api/auth/login` | `POST` | Public | Authenticate user & return JWT |
| **Auth** | `/api/auth/me` | `GET` | Private | Retrieve logged-in user profile |
| **Appointments** | `/api/appointments` | `GET` | Private | List appointments (scoped by role) |
| **Appointments** | `/api/appointments` | `POST` | Private | Book new appointment |
| **Appointments** | `/api/appointments/:id/status` | `PATCH` | Private | Update appointment status |
| **Services** | `/api/services` | `GET` | Public | List available appointment services |
| **Dashboard** | `/api/dashboard/stats` | `GET` | Private | Aggregated KPIs, charts & weekly trends |

---

## 📄 License & Attribution

This project is licensed under the [MIT License](LICENSE.md).

Developed by **Hamza Fourkane** — EMSI 4IIR PFA.
UI layout and dashboard components are adapted from the open-source Horizon UI design system.
