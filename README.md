# Campus Facility Complaint Management System

**Full Stack Development – MT2 Practical Examination**

- **Student Name:** Aditi Singh
- **Roll Number:** 2500320100073
- **College:** ABES Engineering College, Ghaziabad
- **Repository:** `fsd3-mt2`

---

## Project Overview

A full-stack web application that enables students to submit campus facility complaints and allows administrators/staff to track, search, filter, update complaint status, and delete resolved or invalid entries. All data is persisted in **MongoDB** (`CampusComplaintDB` database, `complaints` collection) and served via a **Node.js + Express.js REST API**.

### Modules

1. **Module 1: Complaint Management**
   - Submit new facility complaints with student name, roll number, email, category, location, and description.
   - Automatically assigns every new complaint the initial status **`Pending`**.
   - Supported categories: `Classroom`, `Laboratory`, `Library`, `Washroom`, `Electricity`, `Internet`, `Other`.

2. **Module 2: Complaint Status Management**
   - Display all submitted complaints in a clean table.
   - View complete complaint details on a dedicated page.
   - Search complaints by roll number (partial, case-insensitive).
   - Filter complaints by category and status.
   - Update complaint status to `Pending`, `In Progress`, or `Resolved`.
   - Delete complaints with confirmation.

3. **Dashboard**
   - Dynamic statistics fetched from `/api/dashboard`:
     - Total Complaints
     - Pending Complaints
     - In Progress Complaints
     - Resolved Complaints
   - Category distribution bars and recent complaints overview.

---

## Tech Stack

- **Frontend:** React.js (Vite), React Router DOM, CSS3, Fetch API
- **Backend:** Node.js, Express.js, CORS, dotenv
- **Database:** MongoDB with Mongoose (`CampusComplaintDB` → `complaints`)

---

## Folder Structure

```text
fsd3-mt2/
├── frontend/
│   ├── public/
│   │   ├── _redirects
│   │   └── favicon.svg
│   ├── src/
│   │   ├── components/
│   │   │   ├── Navbar.jsx
│   │   │   ├── ComplaintForm.jsx
│   │   │   ├── ComplaintList.jsx
│   │   │   └── StatusBadge.jsx
│   │   ├── pages/
│   │   │   ├── Dashboard.jsx
│   │   │   ├── SubmitComplaint.jsx
│   │   │   ├── Complaints.jsx
│   │   │   └── ComplaintDetails.jsx
│   │   ├── services/
│   │   │   ├── complaint.service.js
│   │   │   └── dashboard.service.js
│   │   ├── App.jsx
│   │   ├── main.jsx
│   │   └── index.css
│   ├── .env.example
│   ├── .gitignore
│   ├── index.html
│   ├── package.json
│   └── vite.config.js
├── backend/
│   ├── config/
│   │   └── db.js
│   ├── models/
│   │   └── Complaint.js
│   ├── controllers/
│   │   ├── complaint.controller.js
│   │   └── dashboard.controller.js
│   ├── routes/
│   │   ├── complaint.routes.js
│   │   └── dashboard.routes.js
│   ├── .env.example
│   ├── .gitignore
│   ├── package.json
│   └── server.js
├── .gitignore
└── README.md
```

---

## REST API Endpoints

| Method | Endpoint | Description |
| ------ | -------- | ----------- |
| `GET` | `/` | API health check |
| `POST` | `/api/complaints` | Create a new complaint (status forced to `Pending`) |
| `GET` | `/api/complaints` | Get all complaints (supports `?rollNumber=&category=&status=`) |
| `GET` | `/api/complaints/:id` | Get complaint details by ID |
| `PUT` | `/api/complaints/:id` | Update complaint details or status |
| `DELETE` | `/api/complaints/:id` | Delete a complaint by ID |
| `GET` | `/api/dashboard` | Get dynamic complaint statistics |

### MongoDB Schema (`complaints` collection)

| Field | Type | Validation |
| ----- | ---- | ---------- |
| `studentName` | String | Required, trimmed, 2–100 chars |
| `rollNumber` | String | Required, trimmed, 3–30 chars |
| `email` | String | Required, trimmed, lowercase, valid email |
| `category` | String | Required, enum: `Classroom`, `Laboratory`, `Library`, `Washroom`, `Electricity`, `Internet`, `Other` |
| `location` | String | Required, trimmed, 2–150 chars |
| `description` | String | Required, trimmed, 10–1000 chars |
| `status` | String | Required, enum: `Pending`, `In Progress`, `Resolved`, default: `Pending` |
| `createdAt` / `updatedAt` | Date | Managed automatically via `timestamps: true` |

---

## Local Setup & Execution

### Prerequisites
- Node.js (v18+ recommended)
- MongoDB Atlas cluster or local MongoDB server

### 1. Backend Setup

```bash
cd backend
npm install
```

Create a `.env` file in `backend/` based on `.env.example`:

```env
PORT=5000
MONGO_URI=mongodb+srv://<username>:<password>@<cluster-url>/CampusComplaintDB?retryWrites=true&w=majority
CLIENT_URL=http://localhost:5173
```

*(For local MongoDB, use `MONGO_URI=mongodb://127.0.0.1:27017/CampusComplaintDB`.)*

Start the backend server:

```bash
npm run dev   # development (nodemon)
# or
npm start     # production
```

The backend runs at `http://localhost:5000`.

### 2. Frontend Setup

Open a second terminal:

```bash
cd frontend
npm install
```

Create a `.env` file in `frontend/` based on `.env.example`:

```env
VITE_API_URL=http://localhost:5000/api
```

Start the frontend dev server:

```bash
npm run dev
```

The frontend runs at `http://localhost:5173`.

---

## GitHub Submission Steps

From inside the `fsd3-mt2` folder:

```bash
git init
git add .
git commit -m "Initial commit: Campus Facility Complaint Management System"
git branch -M main
git remote add origin https://github.com/<your-username>/fsd3-mt2.git
git push -u origin main
```

> **Important:** `.gitignore` already excludes `node_modules/`, `.env`, and `dist/`. Verify no secrets or `.env` files are pushed to GitHub.

---

## Deployment on Render

### Backend Web Service
- **Root Directory:** `backend`
- **Build Command:** `npm install`
- **Start Command:** `npm start`
- **Environment Variables:**
  - `MONGO_URI`: Your MongoDB Atlas connection string
  - `CLIENT_URL`: Your deployed frontend URL (or `*`)

### Frontend Static Site
- **Root Directory:** `frontend`
- **Build Command:** `npm install && npm run build`
- **Publish Directory:** `dist`
- **Environment Variables:**
  - `VITE_API_URL`: `https://<your-backend-service>.onrender.com/api`
- **Redirect/Rewrite Rule:** `/*` → `/index.html` (Rewrite) — also included in `frontend/public/_redirects`.

---

**Developed by:** Aditi Singh  
**Roll Number:** 2500320100073  
**ABES Engineering College, Ghaziabad**
