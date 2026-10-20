# M&H Solutions — Enterprise Admin Dashboard ⚡️

[![React](https://img.shields.io/badge/React-19.0.0-61DAFB?logo=react&logoColor=black)](https://react.dev/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-3.1.8-38B2AC?logo=tailwind-css&logoColor=white)](https://tailwindcss.com/)
[![License: MIT](https://img.shields.io/badge/License-MIT-blue.svg)](LICENSE.md)

A modern, responsive, and feature-rich Admin & Analytics Dashboard built with **React 19** and **Tailwind CSS**. Designed for enterprise resource management, data monitoring, and real-time business analytics.

Developed as part of the **4IIR PFA (Projet de Fin d'Année)** at **EMSI (École Marocaine des Sciences de l'Ingénieur)**.

---

## 🌟 Key Features

- **Modern & Clean UI/UX**: Crafted with modern typography, smooth gradients, and intuitive layout hierarchy.
- **Dark & Light Mode**: Seamless dark/light theme toggle with persistent styling across all views.
- **Interactive Analytics & Charts**: Integrated with ApexCharts for total spent, weekly revenue, daily traffic, and pie breakdowns.
- **Data Tables**: Complex and checkable data tables powered by TanStack React Table v8.
- **Full RTL (Right-to-Left) Support**: Native bidirectional support for multilingual deployments.
- **Authentication Pages**: Clean sign-in and user authentication layouts.
- **Responsive Layout**: Fully adaptive across mobile, tablet, and widescreen desktop displays.

---

## 🛠️ Tech Stack

| Category | Technology |
| :--- | :--- |
| **Frontend Library** | [React 19](https://react.dev/) |
| **Styling** | [Tailwind CSS](https://tailwindcss.com/) & PostCSS |
| **Routing** | [React Router v6](https://reactrouter.com/) |
| **Data Visualization** | [ApexCharts](https://apexcharts.com/) & `react-apexcharts` |
| **Tables** | [TanStack React Table v8](https://tanstack.com/table) |
| **Icons** | [React Icons](https://react-icons.github.io/react-icons/) |
| **Components & Modals** | `@chakra-ui` hooks & portals |

---

## 🚀 Quick Start

### Prerequisites

Ensure you have **Node.js** (v18 or v20 LTS recommended) and **npm** installed:

```bash
node -v
npm -v
```

### Installation

1. **Clone the repository**:
   ```bash
   git clone https://github.com/<your-username>/<your-repo-name>.git
   cd <your-repo-name>
   ```

2. **Install dependencies**:
   ```bash
   npm install
   ```

3. **Start the development server**:
   ```bash
   npm start
   ```
   Open [http://localhost:3000](http://localhost:3000) in your browser to view the application.

### Building for Production

To create an optimized production build:

```bash
npm run build
```

The compiled assets will be generated in the `/build` folder.

---

## 📁 Project Structure

```
├── public/                 # Static assets, favicon, HTML template, manifest
├── src/
│   ├── assets/             # Images, SVG icons, and custom CSS styles
│   ├── components/         # Reusable UI components (Sidebar, Navbar, Cards, Fields, etc.)
│   ├── layouts/            # Layout wrappers (Admin layout, RTL layout, Auth layout)
│   ├── routes.js           # Route definitions and navigation configuration
│   ├── variables/          # Chart configurations and mock datasets
│   ├── views/              # Page views (Dashboard, Marketplace, Tables, Profile, Auth)
│   ├── App.jsx             # Main application component & router setup
│   └── index.js            # React root mount point
├── .gitignore              # Git ignore rules for node_modules, build, and .env files
├── package.json            # Project dependencies and npm scripts
├── tailwind.config.js      # Tailwind CSS theme customization
└── README.md               # Project documentation
```

---

## 📄 License & Attribution

This project is licensed under the [MIT License](LICENSE.md).

**Acknowledgments**:
The frontend layout and design elements are built upon the open-source [Horizon UI](https://github.com/horizon-ui/horizon-tailwind-react) template by Simmmple, customized and extended for enterprise management requirements.
