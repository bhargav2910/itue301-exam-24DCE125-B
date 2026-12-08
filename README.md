
# MediSlot - Clinic Appointment Booking System

## 1. Project Overview
MediSlot is a clinic appointment booking application built using React, Node.js, Express.js and MongoDB.

Patients can register, log in, view doctors and manage appointments. Doctors can manage their availability and appointment status.

## 2. Technology Stack

| Technology | Purpose |
|---|---|
| React + Vite | Frontend |
| Node.js | Runtime |
| Express.js | Backend |
| MongoDB | Database |
| Mongoose | Database modelling |
| JWT | Authentication |
| bcryptjs | Password hashing |
| NodeCache | Caching |
| EventEmitter | Event handling |

## 3. Features
- User registration and login
- JWT authentication
- Password hashing
- Patient and doctor roles
- Doctor listing and availability
- Appointment booking and cancellation
- Appointment status management
- Protected routes
- Lazy loading
- Doctor data caching
- Request logging

## 4. Installation

### Backend
```bash
cd backend
npm install
```

Create a `.env` file using `.env.example`:

```env
PORT=5001
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_secret_key
```

Start backend:

```bash
npm run dev
```

### Frontend

Open another terminal:

```bash
cd frontend
npm install
npm run dev
```

Open http://localhost:5173

## 5. Richardson Maturity Model

MediSlot targets Level 2.

It uses HTTP methods and resource-based endpoints.

| Method | Purpose |
|---|---|
| GET | Retrieve data |
| POST | Create data |
| PATCH | Update data |

HATEOAS is not implemented, so it does not claim Level 3.

## 6. Frontend Bundle Size

Measured using the Vite production build.

| Asset | Size | Gzip |
|---|---:|---:|
| Main JavaScript | 320.11 kB | 104.24 kB |
| Doctor Panel JavaScript | 1.30 kB | 0.61 kB |
| CSS | 1.78 kB | 0.81 kB |

## 7. Cache Configuration

NodeCache uses a 60-second TTL for doctor data.

| Parameter | Value |
|---|---|
| Cache duration | 60 seconds |
| Cache HIT | Returns cached data |
| Cache MISS | Fetches from database |
| Invalidation | On doctor availability update |
| Response header | X-Cache |

Actual response-time measurements are not yet recorded.

## 8. Scalability Analysis
- React supports reusable components.
- Express supports modular API routes.
- MongoDB supports flexible document storage.
- Caching reduces repeated database reads.
- Lazy loading reduces initial bundle loading.
- Frontend and backend can be deployed separately.
- Production scaling requires shared caching and database connection management.

## 9. Security
- bcryptjs password hashing
- JWT authentication
- Role-based authorization
- Protected API routes
- Environment variables for secrets
- `.env` excluded from Git

## 10. Future Improvements
- Complete database integration and testing
- Email and SMS reminders
- Online payments
- Doctor search and filtering
- Deployment
- Automated testing

## 11. GitHub Repository

https://github.com/bhargav2910/itue301-exam-24DCE125-B
