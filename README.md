# 🩸 LifeLink

### AI-Powered Emergency Blood Bank & Healthcare Resource Coordination Platform

<p align="center">
  <img src="./public/favicon.svg" alt="LifeLink Banner" width="100%" height="45px" />
</p>

<p align="center">
  <img src="https://img.shields.io/badge/MERN-FullStack-green" />
  <img src="https://img.shields.io/badge/React-Frontend-blue" />
  <img src="https://img.shields.io/badge/Node.js-Backend-success" />
  <img src="https://img.shields.io/badge/MongoDB-Database-brightgreen" />
  <img src="https://img.shields.io/badge/Socket.io-RealTime-black" />
  <img src="https://img.shields.io/badge/Docker-Containerized-blue" />
  <img src="https://img.shields.io/badge/License-MIT-yellow" />
</p>

<p align="center">
  <strong>Real-time emergency healthcare infrastructure built to save lives through intelligent resource coordination.</strong>
</p>

---

# 📖 Introduction

**LifeLink** is a scalable healthcare coordination platform designed to modernize blood bank management, emergency blood requests, donor matching, and hospital resource monitoring.

The platform enables seamless collaboration between:

* Hospitals
* Blood Banks
* Donors
* Emergency Response Teams

through real-time communication, intelligent inventory management, and geo-based emergency routing.

Built using the **MERN Stack**, LifeLink follows production-grade backend architecture principles and enterprise-level system design practices.

---

# 🚀 Core Features

## 🏥 Hospital Management System

* Emergency blood request generation
* Live blood stock monitoring
* Hospital analytics dashboard
* Critical shortage alerts
* Request lifecycle tracking

---

## 🩸 Blood Bank Management

* Blood inventory lifecycle management
* Blood unit reservation system
* Expiry date monitoring
* Smart stock synchronization
* Storage status tracking

---

## 👨‍⚕️ Donor Coordination

* Donor registration & verification
* Availability status updates
* Donation history tracking
* Geo-location based donor discovery
* Emergency donor broadcasting

---

## ⚡ Real-Time Communication Engine

Powered by **Socket.io** for:

* Instant emergency notifications
* Live inventory updates
* Request status synchronization
* Real-time dashboard refreshes

---

## 📍 Smart Geo-Based Matching

* Nearby blood bank discovery
* Distance-based donor recommendations
* Emergency routing optimization
* Location-aware notifications

---

## 📊 Analytics & Insights

* Blood utilization metrics
* Donation trend analysis
* Inventory shortage heatmaps
* Emergency response analytics
* Operational monitoring dashboard

---

## 🤖 Planned AI Features

* Predictive blood demand forecasting
* AI-driven donor recommendation engine
* Smart emergency prioritization
* Shortage prediction & risk analysis
* Resource allocation optimization

---

# 🧱 System Architecture

```text
Client Application (React.js)
            │
            ▼
      API Gateway Layer
        (Express.js)
            │
 ┌───────────────┬───────────────┬───────────────┐
 │               │               │               │
 ▼               ▼               ▼               ▼
Auth Service   Inventory      Emergency      Notification
               Service         Service         Service
            │
            ▼
       MongoDB Atlas
```

---

# 🛠️ Tech Stack

## Frontend

* React.js
* Tailwind CSS
* Redux Toolkit / Zustand
* React Query
* Axios

## Backend

* Node.js
* Express.js
* Socket.io

## Database

* MongoDB Atlas
* Mongoose ODM

## Authentication & Security

* JWT Authentication
* Refresh Token Strategy
* bcrypt Password Hashing
* Role-Based Access Control (RBAC)
* API Rate Limiting
* Request Validation

## Notifications & Communication

* Socket.io
* Firebase Cloud Messaging
* Twilio SMS API

## DevOps & Deployment

* Docker
* GitHub Actions
* Vercel
* Railway / Render / AWS

---

# 🔐 Authentication & Authorization

LifeLink implements secure enterprise-grade authentication and access control mechanisms.

## Supported Roles

| Role             | Responsibilities                       |
| ---------------- | -------------------------------------- |
| Donor            | Manage donation availability & history |
| Hospital         | Raise and monitor emergency requests   |
| Blood Bank Admin | Manage blood inventory & storage       |
| Super Admin      | Full platform administration           |

---

## Security Features

* JWT Access & Refresh Tokens
* Protected API Routes
* Secure Password Encryption
* Input Sanitization & Validation
* API Rate Limiting
* Audit Logging
* Role-Based Authorization

---

# 📂 Project Structure

```bash
lifelink/
│
├── client/                  # Frontend Application
│   ├── public/
│   ├── src/
│   ├── components/
│   ├── pages/
│   ├── hooks/
│   └── services/
│
├── server/                  # Backend Application
│   ├── controllers/
│   ├── routes/
│   ├── middleware/
│   ├── services/
│   ├── models/
│   ├── sockets/
│   ├── utils/
│   └── config/
│
├── docs/                    # Project Documentation
├── docker/                  # Docker Configurations
├── .github/                 # GitHub Workflows
└── README.md
```

---

# 📡 Core Modules

## 1️⃣ Emergency Request System

Hospitals can:

* Raise emergency blood requests
* Define urgency levels
* Track request progress
* Receive live updates
* Monitor fulfillment status

---

## 2️⃣ Inventory Management System

Tracks:

* Blood groups
* Available units
* Reserved stock
* Expiry dates
* Critical shortages

---

## 3️⃣ Donor Coordination Module

Features include:

* Nearby emergency alerts
* Donation eligibility tracking
* Donor availability management
* Donation history monitoring

---

## 4️⃣ Real-Time Notification Engine

Implemented using Socket.io for:

* Emergency broadcasts
* Live inventory synchronization
* Instant status updates
* Real-time communication

---

# 🗄️ Database Design

## Users Collection

```js
{
  name: String,
  email: String,
  password: String,
  role: String,
  bloodType: String,
  location: {
    type: "Point",
    coordinates: [Number]
  },
  availabilityStatus: Boolean
}
```

---

## Emergency Requests Collection

```js
{
  hospitalId: ObjectId,
  bloodType: String,
  unitsRequired: Number,
  urgencyLevel: String,
  status: String,
  createdAt: Date
}
```

---

## Blood Inventory Collection

```js
{
  bloodType: String,
  unitsAvailable: Number,
  expiryDate: Date,
  bankId: ObjectId
}
```

---

# 🚀 REST API Overview

## Authentication Routes

```http
POST /api/auth/register
POST /api/auth/login
POST /api/auth/refresh
```

---

## Emergency Request Routes

```http
POST   /api/requests
GET    /api/requests/:id
PATCH  /api/requests/:id/status
```

---

## Inventory Routes

```http
GET     /api/inventory
POST    /api/inventory
PATCH   /api/inventory/:id
DELETE  /api/inventory/:id
```

---

# ⚙️ Environment Variables

Create a `.env` file inside the `server/` directory.

```env
PORT=5000

MONGO_URI=your_mongodb_connection_string

JWT_SECRET=your_jwt_secret

CLIENT_URL=http://localhost:3000

GOOGLE_MAPS_API_KEY=your_google_maps_api_key

TWILIO_ACCOUNT_SID=your_twilio_sid

TWILIO_AUTH_TOKEN=your_twilio_auth_token
```

---

# 📦 Installation & Setup

## 1️⃣ Clone the Repository

```bash
git clone https://github.com/your-username/lifelink.git

cd lifelink
```

---

## 2️⃣ Install Dependencies

### Frontend

```bash
cd client

npm install
```

### Backend

```bash
cd server

npm install
```

---

## 3️⃣ Run Development Servers

### Start Backend Server

```bash
npm run dev
```

### Start Frontend Server

```bash
npm start
```

---

# 🐳 Docker Support

## Build Containers

```bash
docker-compose build
```

## Run Containers

```bash
docker-compose up
```

---

# 🧪 Testing

## Backend Tests

```bash
npm run test
```

## Frontend Tests

```bash
npm run test:client
```

---

# 📸 Application Preview

| Dashboard      | Emergency Requests | Analytics      |
| -------------- | ------------------ | -------------- |
| Add Screenshot | Add Screenshot     | Add Screenshot |

---

# 📈 Future Roadmap

* AI-powered shortage forecasting
* Ambulance live tracking
* QR-based donor verification
* Blockchain-powered blood traceability
* Offline-first PWA architecture
* Mobile application support
* Multi-language accessibility
* Advanced analytics dashboard

---

# 🤝 Contributing

Contributions are welcome and appreciated.

## Contribution Workflow

1. Fork the repository
2. Create a new feature branch
3. Commit your changes
4. Push to your branch
5. Open a Pull Request

---

# 📜 License

This project is licensed under the MIT License.

```text
MIT License © 2026 LifeLink
```

---

# 🌍 Vision

LifeLink aims to build a scalable digital healthcare infrastructure capable of reducing emergency response delays and improving blood availability coordination through modern web technologies, intelligent systems, and real-time communication.

The platform is designed with the vision of enabling faster, smarter, and more reliable healthcare resource management during critical emergencies.

---

# 👨‍💻 Author

Developed with ❤️ using the MERN Stack.

---

<p align="center">
  <strong>LifeLink — Saving Lives Through Technology</strong>
</p>
