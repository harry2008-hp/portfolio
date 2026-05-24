# 🚀 Premium Developer Portfolio Website

A highly polished, responsive, and modern full-stack developer portfolio. Designed with premium HSL-based light/dark modes, sleek glassmorphism panels, slide animations, and rich interactive components.

---

## 🌟 Key Features

1.  **Project Showcase Grid**: Dynamic projects retrieval with real-time text searches and quick tag-based filters.
2.  **Visual Skills Indicators**: Categorized expertise tags (Frontend, Backend, Tools) with interactive, modern proficiency rating scales.
3.  **Markdown-Based Blog**: Read clean technical tutorials rendered through an custom built-in Markdown-to-HTML parser.
4.  **GitHub Activity Feed**: High-fidelity, beautifully styled simulated open-source contribution calendar reflecting live commit status counts.
5.  **Interactive Contact Panel**: Validated messaging form saving user feedback directly into the database with console simulated email notifications.
6.  **Secure Admin Portal**: Hashed access-key verification guarding a dynamic CRUD control dashboard.
7.  **Auto Database Fallback**: Out-of-the-box local development! If PostgreSQL is not running or env variables are omitted, the backend auto-initializes a thread-safe JSON mock database so you can test and edit items instantly.

---

## 🛠️ Architecture & Tech Stack

```
portfolio/
├── client/         ← React.js frontend (Vite)
├── server/         ← Express.js REST API backend
├── database/       ← PostgreSQL schema + seed data
└── README.md       ← Setup & deployment guide
```

*   **Frontend**: React (Vite) + Lucide-React Icons + Custom Vanilla CSS HSL design system.
*   **Backend**: Node.js + Express.js + JWT auth tokens + Helmet security headers + Rate-limiting protection.
*   **Database**: PostgreSQL (Client: `pg` Pool).

---

## ⚙️ Local Development Setup

### Prerequisite
Ensure you have [Node.js](https://nodejs.org) (v18+) installed on your machine.

---

### Step 1: Database Set Up (Optional)

1.  Start your PostgreSQL server instance.
2.  Create a target database named `portfolio`.
3.  Execute the migration and seeds script to set up tables and default items:
    ```bash
    psql -U postgres -d portfolio -f database/schema.sql
    psql -U postgres -d portfolio -f database/seeds.sql
    ```

> [!TIP]
> **Zero Database Configuration Option**: If you skip this database setup step, the backend will gracefully fallback to a highly functional mock database in `server/data/db_fallback.json` so you can evaluate the entire stack immediately!

---

### Step 2: Backend REST Server Setup

1.  Navigate into the `server/` directory:
    ```bash
    cd server
    ```
2.  Install dependencies:
    ```bash
    npm install
    ```
3.  Set up environment configurations:
    *   Create a `.env` file in the `server/` directory using the template below:
    ```env
    PORT=5000
    NODE_ENV=development
    JWT_SECRET=your_jwt_secret_phrase_change_in_production
    ADMIN_PASSWORD=admin123
    
    # Un-comment the line below if you decided to connect a local PostgreSQL database:
    # DATABASE_URL=postgresql://postgres:password@localhost:5432/portfolio
    ```
4.  Boot the API server in development mode:
    ```bash
    npm start
    ```
    *The console will log:* `🚀 Portfolio REST API running on port: 5000`

---

### Step 3: Frontend Client Setup

1.  Navigate into the `client/` directory:
    ```bash
    cd ../client
    ```
2.  Install dependencies:
    ```bash
    npm install
    ```
3.  Configure API base URL:
    *   Create a `.env` file in the `client/` directory:
    ```env
    VITE_API_URL=http://localhost:5000/api
    ```
4.  Launch the Vite development client:
    ```bash
    npm run dev
    ```
5.  Open your browser and connect to: [http://localhost:5173](http://localhost:5173)

---

## 🔐 Administrative Credentials

To access the CRUD and message monitoring panels:
*   Click **Admin Portal** in the navigation bar.
*   Submit the default access key: `admin123`
*   You will be redirected to the secure **Admin Dashboard** allowing you to:
    *   Add, edit, or delete portfolio projects.
    *   Review submitted messages from users.
    *   Publish new blog posts using Markdown styling!

---

## 🛜 Cloud Deployments Guide

### Frontend Hosting: Netlify
1.  Connect your repository to [Netlify](https://netlify.com).
2.  Set the following site settings:
    *   **Build command**: `npm run build`
    *   **Publish directory**: `dist`
3.  Add environment variables in Netlify settings:
    *   `VITE_API_URL`: Set this to your deployed backend REST API URL (e.g. `https://your-api.railway.app/api`).
4.  Click **Deploy site**.

### Backend Hosting: Railway
1.  Create a new project on [Railway](https://railway.app) and select **Deploy from GitHub repo**.
2.  If connecting a PostgreSQL database:
    *   Add a **PostgreSQL** service in Railway.
    *   Railway will automatically inject the `DATABASE_URL` env variable!
    *   Import tables by connecting to your Railway Postgres instance and running the SQL migration inside `database/schema.sql` and `database/seeds.sql`.
3.  Add custom service variables inside Railway dashboard:
    *   `PORT`: `5000`
    *   `NODE_ENV`: `production`
    *   `JWT_SECRET`: (Set a strong cryptographic string)
    *   `ADMIN_PASSWORD`: (Set a secure administrative password)
4.  Deploy backend.
