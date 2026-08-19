# AbleSpace — Full-Stack Task Management System

A production-grade, responsive, and maintainable full-stack Task Management System built for the **AbleSpace Technical Assessment**.

![AbleSpace Task Manager](https://img.shields.io/badge/AbleSpace-Task%20Manager-4F46E5?style=for-the-badge&logo=react)
![Next.js 15](https://img.shields.io/badge/Next.js-15%20App%20Router-black?style=for-the-badge&logo=next.js)
![NestJS](https://img.shields.io/badge/NestJS-Backend%20API-E0234E?style=for-the-badge&logo=nestjs)
![PostgreSQL](https://img.shields.io/badge/PostgreSQL-TypeORM-336791?style=for-the-badge&logo=postgresql)
![TypeScript](https://img.shields.io/badge/TypeScript-5.7-blue?style=for-the-badge&logo=typescript)
![Tailwind CSS](https://img.shields.io/badge/Tailwind%20CSS-3.4-38B2AC?style=for-the-badge&logo=tailwind-css)

---

## 📑 Table of Contents

1. [Project Overview](#-project-overview)
2. [Key Features](#-key-features)
3. [Tech Stack](#-tech-stack)
4. [System Architecture](#-system-architecture)
5. [Monorepo Directory Structure](#-monorepo-directory-structure)
6. [Getting Started & Local Setup](#-getting-started--local-setup)
7. [Environment Configuration](#-environment-configuration)
8. [REST API Documentation](#-rest-api-documentation)
9. [Authentication & Guest Flow](#-authentication--guest-flow)
10. [Theme System & Persistence](#-theme-system--persistence)
11. [Testing & Quality Assurance](#-testing--quality-assurance)
12. [Docker & Production Deployment](#-docker--production-deployment)
13. [Part 2: AbleSpace "Take Data" Clinical Analysis](#-part-2-ablespace-take-data-clinical-analysis)
14. [Design Decisions & Figma Fidelity](#-design-decisions--figma-fidelity)

---

## 🌟 Project Overview

The **AbleSpace Task Management System** is designed to provide special education professionals, teams, and developers with a fast, intuitive, and visually stunning workflow tool. It strictly implements the assessment requirements and Figma specifications, featuring:
- Seamless **One-Click Guest Login** with isolated user sessions and pre-seeded realistic tasks.
- Complete **CRUD Task Management** with real-time optimistic updates.
- **Dual View Modes**: Classic Scannable **List View** and Drag/Status-Mover **Kanban Board View** (`To Do`, `In Progress`, `Completed`).
- Instant **Search & Multi-Dimensional Filtering** (Status, Priority, Category) with fast query sorting.
- **Light & Dark Theme Switching** with zero flash of unstyled content (FOUC) and cross-session persistence.
- **Fully Responsive UI** across Desktop (1440px+), Laptop (1024px), Tablet (768px), and Mobile (375px).

---

## ✨ Key Features

- **Guest Authentication Flow:** Instant guest entry creating an isolated database user profile and issuing a cryptographically signed JWT bearer token.
- **Task Lifecycle Operations:**
  - Create new tasks with title, description, priority pills (`Low`, `Medium`, `High`), category tag, due date, and status.
  - Update task details or quick-toggle completion status directly from cards or board columns.
  - Delete tasks with an accessible modal confirmation dialog.
- **Metrics Dashboard:** Live counters for Total, In Progress, Completed, High Priority, Due Today, and Overdue tasks.
- **Faceted Filters & Sorting:** Filter by status, priority, and category; sort by due date, priority, title, or creation time.
- **Dual Presentation Modes:** Toggle between detailed list view and column-based Kanban board.
- **Interactive Feedback:** Non-intrusive animated toast alerts for success, error, and validation notifications.
- **Part 2 In-App Document Viewer:** Interactive modal to review the in-depth "Take Data" Caseload analysis directly within the running application.
- **Demo Reseeding Tool:** Reset and reseed realistic demonstration tasks in one click.

---

## 🛠 Tech Stack

| Layer | Technology | Details |
|---|---|---|
| **Frontend Framework** | **Next.js 15 (App Router)** | Modern React Server Components + Client hydration |
| **Frontend Styling** | **Tailwind CSS 3.4** | Utility-first CSS with custom tokens and dark mode |
| **Icons & Typography** | **Lucide React + Inter** | Crisp modern SVG icons and typography |
| **Backend Framework** | **NestJS 10** | Modular architecture, Dependency Injection, DTO validation |
| **Database & ORM** | **PostgreSQL + TypeORM** | Relational schema with indexation and foreign key cascades |
| **Language** | **TypeScript 5.7** | End-to-end type safety across frontend, backend, and shared package |
| **Authentication** | **Passport JWT** | Bearer token authentication with role-based guards |
| **Testing** | **Jest & Supertest** | Unit tests for services, controllers, and business logic |
| **Containerization** | **Docker & Docker Compose** | Multi-stage production container images |

---

## 🏛 System Architecture

```mermaid
graph TD
    Client[Next.js App Router Frontend] -->|REST API Requests / Bearer JWT| NestAPI[NestJS API Gateway / Port 4000]
    NestAPI -->|JwtAuthGuard| AuthModule[Auth Module]
    NestAPI -->|DTO ValidationPipe| TaskController[Tasks Controller]
    TaskController --> TaskService[Tasks Service]
    TaskService -->|TypeORM Repository| PostgresDB[(PostgreSQL Database)]
```

### Data Flow Lifecycle:
1. **User Interaction:** User toggles a task or submits the Create Task modal in Next.js.
2. **Optimistic UI:** Next.js applies immediate state updates for zero perceived latency.
3. **HTTP API Request:** `apiClient` sends an authenticated `PATCH` / `POST` / `DELETE` request with `Authorization: Bearer <token>`.
4. **Backend Validation:** NestJS `ValidationPipe` validates the request body against `CreateTaskDto` / `UpdateTaskDto`.
5. **Database Persistence:** TypeORM executes parameterized SQL queries in PostgreSQL.
6. **Unified Response:** `TransformInterceptor` wraps the response in a standardized JSON payload.

---

## 📁 Monorepo Directory Structure

```
Task_Manager/
├── apps/
│   ├── api/                          # NestJS Backend Application
│   │   ├── src/
│   │   │   ├── auth/                 # Guest login, JWT strategy, Guards
│   │   │   ├── users/                # User entity, Theme preference sync
│   │   │   ├── tasks/                # Task entity, Controller, Service, DTOs
│   │   │   ├── database/             # TypeORM DataSource & Seed Service
│   │   │   ├── common/               # Filters (HttpExceptionFilter) & Interceptors
│   │   │   ├── config/               # Environment configuration loader
│   │   │   ├── app.module.ts
│   │   │   └── main.ts
│   │   ├── Dockerfile
│   │   └── package.json
│   │
│   └── web/                          # Next.js 15 Frontend Application
│       ├── app/                      # App Router (page.tsx, login/page.tsx, layout.tsx)
│       ├── components/
│       │   ├── ui/                   # Button, Input, Textarea, Select, Badge, Modal, etc.
│       │   ├── layout/               # Sidebar, Header, MobileNav
│       │   ├── tasks/                # TaskList, TaskCard, TaskBoard, TaskModal, Filters
│       │   └── feedback/             # EmptyState, LoadingSkeleton, ToastContainer
│       ├── hooks/                    # useAuth, useTasks, useTheme, useToast
│       ├── lib/                      # apiClient (typed fetch wrapper)
│       ├── utils/                    # cn (tailwind class merger)
│       ├── Dockerfile
│       └── package.json
│
├── packages/
│   └── shared/                       # Shared TypeScript types, enums, interfaces
│       ├── src/
│       │   ├── constants/            # TaskStatus, TaskPriority, TaskCategory, ThemeMode
│       │   ├── types/                # ITask, IUser, IAuthSession, ITaskMetrics
│       │   └── index.ts
│       └── package.json
│
├── docs/
│   └── PART_2_PRODUCT_ANALYSIS.md    # In-Depth AbleSpace "Take Data" Clinical Analysis
├── docker-compose.yml                # Production orchestration for Postgres + API + Web
├── package.json                      # Monorepo workspaces configuration
└── README.md                         # Documentation & reviewer guide
```

---

## 🚀 Getting Started & Local Setup

### Prerequisites
- **Node.js**: v18+ (tested up to v24)
- **npm**: v9+
- **PostgreSQL** or **Docker**

### 1. Clone & Install Dependencies
```bash
# Clone the repository
git clone <repository-url>
cd Task_Manager

# Install all workspace dependencies
npm install
```

### 2. Build Shared Package
```bash
npm run build --workspace=packages/shared
```

### 3. Start Database (Docker or Local Postgres)
Using Docker Compose for PostgreSQL:
```bash
docker compose up postgres -d
```
*Or configure your local PostgreSQL credentials in `apps/api/.env`.*

### 4. Run Development Servers
```bash
# Start both Backend API and Frontend Web concurrently:
npm run dev:api
# in a separate terminal:
npm run dev:web
```

- **Frontend Application:** [http://localhost:3000](http://localhost:3000)
- **Backend REST API:** [http://localhost:4000/api](http://localhost:4000/api)

---

## ⚙️ Environment Configuration

### `apps/api/.env.example`
```env
PORT=4000
NODE_ENV=development
FRONTEND_URL=http://localhost:3000
JWT_SECRET=ablespace_super_secure_jwt_secret_key_2026_production_ready
JWT_EXPIRES_IN=7d
DATABASE_URL=postgresql://postgres:postgrespassword@localhost:5432/taskmanager
DB_HOST=localhost
DB_PORT=5432
DB_USERNAME=postgres
DB_PASSWORD=postgrespassword
DB_DATABASE=taskmanager
DB_SYNCHRONIZE=true
DB_LOGGING=false
```

### `apps/web/.env.example`
```env
NEXT_PUBLIC_API_URL=http://localhost:4000/api
```

---

## 📡 REST API Documentation

### Authentication Endpoints

#### 1. Guest Login
- **`POST /api/auth/guest`**
- **Response `200 OK`:**
```json
{
  "statusCode": 200,
  "data": {
    "accessToken": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
    "user": {
      "id": "3fa85f64-5717-4562-b3fc-2c963f66afa6",
      "displayName": "Guest User #4812",
      "role": "GUEST",
      "themePreference": "light"
    }
  }
}
```

#### 2. Get Current Profile
- **`GET /api/auth/me`** (Requires `Authorization: Bearer <token>`)

#### 3. Logout
- **`POST /api/auth/logout`** (Requires `Authorization: Bearer <token>`)

---

### Task Management Endpoints

#### 1. List Tasks
- **`GET /api/tasks`**
- **Query Parameters:**
  - `search`: Case-insensitive substring search in title and description.
  - `status`: `TODO` | `IN_PROGRESS` | `COMPLETED`
  - `priority`: `LOW` | `MEDIUM` | `HIGH`
  - `category`: `Design` | `Development` | `Research` | `Documentation` | `Marketing` | `General`
  - `sortBy`: `createdAt` | `dueDate` | `priority` | `title`
  - `sortOrder`: `ASC` | `DESC`

#### 2. Get Task Metrics
- **`GET /api/tasks/metrics`**
- **Response:**
```json
{
  "statusCode": 200,
  "data": {
    "total": 6,
    "todo": 2,
    "inProgress": 2,
    "completed": 2,
    "dueToday": 1,
    "overdue": 0,
    "highPriority": 3
  }
}
```

#### 3. Create Task
- **`POST /api/tasks`**
- **Payload:**
```json
{
  "title": "Implement Dark Mode Design System",
  "description": "Configure CSS variables and Tailwind classes for dark mode.",
  "status": "TODO",
  "priority": "HIGH",
  "category": "Design",
  "dueDate": "2026-08-25"
}
```

#### 4. Update Task
- **`PATCH /api/tasks/:id`**

#### 5. Delete Task
- **`DELETE /api/tasks/:id`**

#### 6. Reseed Sample Tasks
- **`POST /api/tasks/seed`**

---

## 🎨 Theme System & Persistence

The theme system provides a high-contrast, polished aesthetic in both Light and Dark modes:
1. **Zero FOUC (Flash of Unstyled Content):** An inline script in `<head>` checks `localStorage` and system media queries before initial render, preventing theme flicker.
2. **Dual-Layer Persistence:**
   - Saved locally in browser `localStorage`.
   - Synchronized to the backend via `PATCH /api/users/theme`, preserving user preferences across logins.
3. **Tailwind Class Architecture:** Uses `darkMode: 'class'` with tailored semantic colors for slate surfaces, borders, and luminous badge accents.

---

## 🧪 Testing & Quality Assurance

Automated backend unit tests are written with **Jest** covering service business logic, authorization boundaries, and metrics computation.

```bash
# Run all backend unit tests
npm test
```

### Test Coverage Highlights:
- ✅ Task creation with default statuses and ownership linking.
- ✅ Unauthorized cross-user task access rejection (`403 Forbidden` / `401 Unauthorized`).
- ✅ Task updating and deletion with existence verification (`404 NotFoundException`).
- ✅ Accurate task metrics computation for due dates, overdue statuses, and priority counts.

---

## 🐳 Docker & Production Deployment

The entire application stack (PostgreSQL + NestJS API + Next.js Web) can be built and deployed in one command:

```bash
docker compose up --build -d
```

Containers initialized:
- `ablespace-postgres`: Port 5432
- `ablespace-api`: Port 4000
- `ablespace-web`: Port 3000

---

