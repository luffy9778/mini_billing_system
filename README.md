# Mini Billing System

A full-stack billing management application built using Next.js, Node.js, Express.js, and MongoDB, following a microservices-based architecture.

## Tech Stack

**Frontend**
- Next.js
- TypeScript
- Tailwind CSS
- Material UI
- Axios
- TanStack React Query
- React Hook Form
- Zod

**Backend**
- Node.js
- Express.js
- MongoDB
- Mongoose
- JWT Authentication
- Docker & Docker Compose

## Architecture

```text
mini_billing_system/
├── apps/
│   └── web/                 # Next.js frontend
│
├── services/
│   ├── gateway/             # API Gateway
│   ├── auth/                # Authentication service
│   ├── billing/             # Customer management service
│   └── worker/              # Background worker
│
├── docker-compose.yml
└── README.md
```

- **Frontend:** Next.js application for user interaction and customer management.
- **API Gateway:** Single entry point for frontend API requests.
- **Auth Service:** Handles user authentication using JWT.
- **Billing Service:** Handles customer-related APIs.
- **Worker:** Separate background processing service.

## Setup Instructions

### Prerequisites

- Node.js 22+
- npm
- Docker Desktop
- Git

### 1. Clone the Repository

```bash
git clone <REPOSITORY_URL>
cd mini_billing_system
```

### 2. Configure Environment Variables

Create the following environment files before starting the application.

**A. Frontend**

Location: `apps/web/.env.production`

```env
NEXT_PUBLIC_API_URL=http://localhost:4000/api
```

This file is used when building the frontend through Docker Compose.

For running the frontend directly with `npm run dev`, create `apps/web/.env.local` with the same API URL.

**B. API Gateway**

Location: `services/gateway/.env`

```env
NODE_ENV=
PORT=4000

FRONTEND_URL=http://localhost:3000
AUTH_SERVICE_URL=http://auth:4001
BILLING_SERVICE_URL=http://billing:4002
```

**C. Authentication Service**

Location: `services/auth/.env`

```env
NODE_ENV=
PORT=4001

MONGODB_URI=mongodb://mongodb:27017/mini_billing_auth

ACCESS_TOKEN_SECRET=your_access_token_secret
REFRESH_TOKEN_SECRET=your_refresh_token_secret

ACCESS_TOKEN_EXPIRES_IN=15m
REFRESH_TOKEN_EXPIRES_IN=7d
```

**D. Billing Service**

Location: `services/billing/.env`

```env
NODE_ENV=
PORT=4002

MONGODB_URI=mongodb://mongodb:27017/mini_billing_billing

ACCESS_TOKEN_SECRET=your_access_token_secret
```

Use the same access token secret in Auth and Billing. Use a separate refresh token secret.

Replace the example secrets with your own secure values. Never commit actual secrets to GitHub.

### 3. Start the Application

From the project root, run:

```bash
docker compose up --build -d
```

Check running containers:

```bash
docker compose ps
```

View service logs:

```bash
docker compose logs -f auth
docker compose logs -f billing
docker compose logs -f gateway
docker compose logs -f web
```

### 4. Seed the Test User

Run:

```bash
docker compose exec auth npm run seed
```

**Test Login Credentials**

| Field | Value |
|---|---|
| Email | `user1@example.com` |
| Password | `user1@123` |

### 5. Access the Application

Open the frontend:

[http://localhost:3000](http://localhost:3000)

API Gateway:

`http://localhost:4000`

## Implemented Functionality

### Authentication
- JWT-based user login.
- Access and refresh token authentication.
- HttpOnly refresh token cookie.
- Automatic access token refresh.
- Protected frontend routes.

### Customer Management
- View customer list.
- Add new customers.
- View customer details.
- Edit customer information.
- Delete customers.
- Customer API integration through the API Gateway.

### Backend
- Separate Auth, Billing, and Gateway services.
- API Gateway for centralized frontend API requests.
- Customer CRUD APIs.
- MongoDB integration using Mongoose.
- Docker-based service deployment.

## API Usage

All frontend API requests are routed through the API Gateway.

Base URL:

```text
http://localhost:4000/api
```

### Authentication

| Method | Endpoint | Description |
|---|---|---|
| POST | `/auth/login` | User login |
| POST | `/auth/refresh` | Refresh access token |
| POST | `/auth/logout` | User logout |

### Customers

| Method | Endpoint | Description |
|---|---|---|
| GET | `/billing/customers` | Get customers |
| POST | `/billing/customers` | Create customer |
| GET | `/billing/customers/:id` | Get customer details |
| PATCH | `/billing/customers/:id` | Update customer |
| DELETE | `/billing/customers/:id` | Delete customer |

## Stopping the Application

Stop the containers:

```bash
docker compose down
```

MongoDB data is stored in a Docker volume and is retained when containers are stopped or removed.

To remove the database volume as well, use:

```bash
docker compose down -v
```

**Note:** The project is currently under development.