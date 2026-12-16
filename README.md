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
│   ├── billing/             # Billing and customer service
│   └── worker/              # Background worker
│
├── docker-compose.yml
└── README.md
```

- **Frontend:** Next.js application.
- **API Gateway:** Single entry point for frontend API requests.
- **Auth Service:** Handles user authentication using JWT.
- **Billing Service:** Handles customer-related APIs.
- **Worker:** Background processing service.

## Setup Instructions

### Prerequisites

- Node.js 22+
- npm
- Docker Desktop

### 1. Clone the repository

```bash
git clone <REPOSITORY_URL>
cd mini_billing_system
```

### 2. Start the Backend

Configure the required environment variables in the backend service `.env` files.

From the project root:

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
```

### 3. Seed the Test User

```bash
docker compose exec auth npm run seed
```

**Test Login Credentials**

| Field | Value |
|---|---|
| Email | `user1@example.com` |
| Password | `user1@123` |

### 4. Start the Frontend

Open a separate terminal:

```bash
cd apps/web
npm install
```

Create `.env.local`:

```env
NEXT_PUBLIC_API_URL=http://localhost:4000/api
```

Start the development server:

```bash
npm run dev
```

Open http://localhost:3000.

## Implemented Functionality

- JWT-based user login.
- Access and refresh token authentication.
- HttpOnly refresh token cookie.
- Automatic access token refresh.
- API Gateway configuration.
- Customer CRUD APIs.
- Docker-based backend services.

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

## Stopping the Backend

```bash
docker compose down
```

---

**Note:** This project is currently under development. Additional billing features and integrations will be added.