# Idea Portal — SafeIz

A web application for collecting, evaluating, and managing ideas within the company. Built with React + TypeScript + Vite, deployed via GitLab CI/CD.

---

## Tech Stack

| Area | Technology |
|---|---|
| UI Framework | React 19, TypeScript |
| Build Tool | Vite 7 |
| Styling | Tailwind CSS 4, Emotion |
| State Management | Redux Toolkit, TanStack Query |
| Form Handling | React Hook Form + Zod |
| Routing | React Router DOM v7 |
| Real-time | Microsoft SignalR |
| Charts | ECharts |
| i18n | i18next, react-i18next |
| HTTP | Axios |

---

## Getting Started

### Prerequisites

- Node.js 18+
- npm 9+

### Installation

```bash
npm install
```

### Development

```bash
npm run dev
```

App will be available at `http://localhost:5173`.

### Build

```bash
# Staging
npm run build:staging

# Production
npm run build:prod
```

---

## Project Structure

```
src/
├── app/
│   ├── entities/          # API calls, mappers, schemas, services
│   │   ├── ideas/         # All idea-related operations
│   │   ├── criterions/    # Evaluation criteria
│   │   ├── dropdowns/     # List data (statuses, roles, organisations…)
│   │   ├── report/        # Reporting module
│   │   └── export/        # Excel/file export
│   ├── hooks/             # Shared hooks
│   ├── routes/            # Routes and auth protection
│   └── store/             # Redux slices
├── ui/
│   ├── components/        # Small reusable components
│   ├── containers/        # Page sections (components with business logic)
│   ├── layout/            # Global layout (Header, Sidebar…)
│   ├── pages/             # Full pages mapped to routes
│   └── shared/            # Shared UI elements: Button, Modal, Input…
└── data/
    ├── assets/            # SVGs, images, and other static files
    ├── enum/              # TypeScript enums
    └── utils/             # Helper functions
```

---

## Role System

The app enforces role-based access control (RBAC):

| Role | Accessible Pages |
|---|---|
| **Leader** | Ideas, Idea Detail, Reports |
| **Operator** | Ideas, Idea Detail |
| **Approver** | Ideas, Idea Detail, Reports |
| **Admin** | Adjustments |

---

## Key Features

- **Idea Management** — create, list, filter, and change the status of ideas
- **Criteria Evaluation** — Approver-specific scoring against defined criteria
- **Comment System** — add, edit, and re-evaluate comments per idea
- **Reports** — report view for Leader and Approver roles
- **Export** — export data to Excel format
- **Real-time Notifications** — live updates via SignalR
- **Session Management** — JWT-based authentication with automatic expiry modal

---

## Authentication

The app supports two login methods:

- `/` — Standard login (email / password)
- `/login` — Login via SIMA system

The token is stored in a cookie. When the token expires, a `TOKEN_EXPIRED` event is dispatched and the user sees a session-expired modal.

---
