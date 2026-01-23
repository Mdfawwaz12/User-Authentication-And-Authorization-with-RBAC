# User Authentication and Authorization with RBAC

This project demonstrates **User Authentication and Authorization** using **Role-Based Access Control (RBAC)**.
It includes a **React.js frontend** and a **Node.js backend** with **PostgreSQL** as the database.

---

## Tech Stack

- **Frontend**: React.js
- **Backend**: Node.js, Express.js
- **Database**: PostgreSQL
- **Authentication**: JWT (Access Token & Refresh Token)

---

## Project Ports

- **Frontend**: http://localhost:3000
- **Backend**: http://localhost:5000

---

## Frontend Setup (React.js)
### Steps to Run Frontend

npx create-react-app .
npm install react-router-dom axios
npm start


### Backend Setup (Node.js)

Prerequisites
Node.js
npm
PostgreSQL

Install Dependencies --> npm install

### Create a .env file in the backend root directory
PORT=5000
JWT_ACCESS_SECRET=UserMan@2021
JWT_REFRESH_SECRET=UserMan@2022
DATABASE_URL=postgresql://user:password@localhost/Authentication
NODE_ENV=production

### Run Backend Server
npm run dev

### Features

User Registration & Login

JWT-based Authentication

Role-Based Access Control (RBAC)

Secure API routes

Refresh token support

Auto Logout when refresh token expired