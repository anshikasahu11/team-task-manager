# Team Task Manager

A full-stack project management and task collaboration platform built with the MERN stack.

This application allows teams to:

* create projects
* assign tasks
* manage task workflow
* track task analytics
* use secure authentication with role-based access control

---

# Live Demo

## Frontend

Add your Vercel frontend URL here.

```bash
https://your-frontend-url.vercel.app
```

## Backend

```bash
https://team-task-manager-backend-ml2d.onrender.com
```

---

# Features

## Authentication & Security

* JWT Authentication
* Protected Routes
* Persistent Login Sessions
* Role-Based Access Control (RBAC)
* Admin & Member Roles

## Project Management

* Create Projects
* View All Projects
* Project Member Management

## Task Management

* Create Tasks
* Assign Tasks to Members
* Update Task Status
* Task Priority System
* Due Date Support

## Dashboard Features

* Analytics Dashboard
* Task Statistics Cards
* Pie Chart Analytics
* Search Tasks
* Filter Tasks by Status
* Responsive UI

---

# Tech Stack

## Frontend

* React.js
* Vite
* Tailwind CSS
* React Router DOM
* Axios
* React Hook Form
* React Hot Toast
* Recharts

## Backend

* Node.js
* Express.js
* MongoDB Atlas
* Mongoose
* JWT Authentication
* bcryptjs

## Deployment

* Frontend: Vercel
* Backend: Render
* Database: MongoDB Atlas

---

# Folder Structure

```bash
team-task-manager/
│
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   ├── pages/
│   │   ├── layouts/
│   │   ├── routes/
│   │   ├── context/
│   │   └── services/
│
├── backend/
│   ├── controllers/
│   ├── middleware/
│   ├── models/
│   ├── routes/
│   └── config/
│
└── README.md
```

---

# Installation & Setup

## 1. Clone Repository

```bash
git clone https://github.com/anshikasahu11/team-task-manager.git
```

---

## 2. Install Frontend Dependencies

```bash
cd frontend
npm install
```

---

## 3. Install Backend Dependencies

```bash
cd backend
npm install
```

---

# Environment Variables

Create a `.env` file inside the backend folder.

```env
PORT=5000
MONGO_URI=YOUR_MONGODB_URI
JWT_SECRET=YOUR_SECRET_KEY
```

---

# Run Project Locally

## Backend

```bash
cd backend
npm run dev
```

## Frontend

```bash
cd frontend
npm run dev
```

---

# API Routes

## Authentication Routes

| Method | Route              | Description   |
| ------ | ------------------ | ------------- |
| POST   | /api/auth/register | Register User |
| POST   | /api/auth/login    | Login User    |

---

## Project Routes

| Method | Route         | Description      |
| ------ | ------------- | ---------------- |
| GET    | /api/projects | Get All Projects |
| POST   | /api/projects | Create Project   |

---

## Task Routes

| Method | Route          | Description        |
| ------ | -------------- | ------------------ |
| GET    | /api/tasks     | Get All Tasks      |
| POST   | /api/tasks     | Create Task        |
| PUT    | /api/tasks/:id | Update Task Status |

---

# Screenshots

Add screenshots here:

* Login Page
* Dashboard
* Analytics Chart
* Task Management
* Project Management

---

# Future Improvements

* Drag & Drop Kanban Board
* Real-Time Notifications
* Team Chat System
* File Upload Support
* Dark Mode
* Email Notifications

---

# Learning Outcomes

This project helped in understanding:

* MERN Stack Development
* Authentication & Authorization
* REST APIs
* MongoDB Relationships
* State Management
* Frontend & Backend Integration
* Deployment Workflow
* Full-Stack Architecture

---

# Author

## Anshika Sahu

GitHub:

```bash
https://github.com/anshikasahu11
```

LinkedIn:

Add your LinkedIn profile here.

---

# License

This project is licensed for educational and portfolio use.
