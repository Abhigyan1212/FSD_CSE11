
# HRMS-LAB7 – Human Resource Management System

A full-stack Human Resource Management System built using React, Node.js, Express.js and MongoDB.

## Features

- Dashboard for centralized HR information.
- Employee management.
- Department management.
- Attendance management.
- Leave request management.
- Payroll management.
- REST API integration with MongoDB.

## Technology Stack

**Frontend**
- React 19
- Vite
- React Router DOM
- Tailwind CSS 4

**Backend**
- Node.js
- Express.js
- MongoDB
- Mongoose
- dotenv
- CORS

## Project Structure

```text
HRMS-LAB7/
├── backend/
│   ├── models/
│   ├── server.js
│   ├── db.js
│   ├── package.json
│   └── package-lock.json
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   ├── pages/
│   │   ├── api/
│   │   ├── App.jsx
│   │   ├── main.jsx
│   │   └── index.css
│   ├── package.json
│   └── package-lock.json
├── .gitignore
└── README.md
```

## Prerequisites

- Node.js and npm
- MongoDB Community Server
- Git

## Installation and Setup

### 1. Clone the repository

```bash
git clone YOUR_GITHUB_REPOSITORY_URL
cd HRMS-LAB7
```

### 2. Backend Setup

```bash
cd backend
npm install
```

Create a `.env` file inside the backend folder:

```env
PORT=5001
MONGODB_URI=mongodb://127.0.0.1:27017/hrms_lab7
DB_NAME=hrms_lab7
```

Start the backend:

```bash
npm run dev
```

Backend URL: `http://localhost:5001`

### 3. Frontend Setup

Open another Terminal:

```bash
cd frontend
npm install
npm run dev
```

Open the local URL displayed by Vite.

## Database Models

The backend uses Mongoose models for:

- Students
- Employees
- Departments
- Attendance
- Leave Requests
- Payroll

## Example API Endpoint

`GET http://localhost:5001/payroll`

Returns payroll records in JSON format.

## Security

- Environment variables are stored in a local `.env` file.
- `.env` files and `node_modules` are excluded through `.gitignore`.
- Database credentials should never be committed to GitHub.

## Author

**Abhigyan Rai**  
B.Tech – Computer Science and Engineering

---

Academic Project – HRMS-LAB7
