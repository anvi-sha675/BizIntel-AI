# BizIntel AI – Intelligent Business Management & Decision Support Platform

## Vision

BizIntel AI is an intelligent, multi-tenant business management and decision-support platform designed to help small businesses centralise their operations, manage resources, analyse business performance and make informed decisions through AI-powered insights and predictive analytics.

## Problem and solution

Small businesses often keep stock, sales and expenses in notebooks or scattered files, so decisions rely on guesswork. BizIntel AI plans to bring these into one system with reporting and AI assistance.

**Target users:** owners, managers and staff of small shops, distributors and service businesses.

## Modules and core features (planned unless stated under Status)

| Module                        | Core features                                                                  |
| ----------------------------- | ------------------------------------------------------------------------------ |
| Authentication and onboarding | Accounts, business registration, profiles, roles                               |
| Dashboard                     | Revenue, sales, stock, customers, expenses, profit, insights                   |
| Inventory                     | Products, SKU/barcode, prices, stock movements, damage, expiry, reorder alerts |
| Sales and orders              | Multi-item orders, discount, tax, payments, returns, invoices                  |
| CRM                           | Profiles, history, segments, interactions, complaints                          |
| Procurement                   | Suppliers, catalogues, purchase orders, receipts, payments                     |
| Finance                       | Expenses, revenue, profit and loss, receivables, payables, cash flow           |
| Employees                     | Profiles, roles, permissions, activity, branches                               |
| Analytics                     | Trends, product performance, expenses, downloadable reports                    |
| Notifications                 | Stock, expiry, payment and order alerts, audit logs, automation                |

## AI and ML (planned)

Gemini assistant for natural-language, context-aware questions grounded in business data, recommendations and summaries. Python, Pandas and scikit-learn for demand and sales forecasting, anomaly detection and reorder suggestions.

## Technology stack

- Frontend: React, Vite, JavaScript, Tailwind CSS, React Router, Axios, Lucide. Recharts planned.
- Backend: Node.js, Express, MongoDB, Mongoose, dotenv. JWT, bcrypt and request validation planned.
- Deployment (planned): Vercel (frontend), Render (backend), MongoDB Atlas.

## Architecture

React app → REST API (`/api`) → Express routes → controllers → services → MongoDB. Gemini and ML services will be called only by the backend.

    frontend/src/  components, layouts, pages, services, context, hooks, utils
    backend/       config, models, controllers, routes, middleware, services, validators, utils
    docs/          wireframe specs, screenshots

## Multi-tenancy

A `Membership` links a user to a business with a role (owner, admin, manager, salesperson, inventory staff, accountant). Business-owned records carry `businessId`. The planned middleware will take it from a verified membership, never trusting the client, and every query will filter by it.

## Security approach

In place: environment variables for configuration, CORS restricted to the client URL, generic server errors. Planned: bcrypt hashing, JWT, role checks, input validation, rate limiting. The AI assistant will never run arbitrary database queries; it will call validated backend functions with permission checks. Keys and credentials stay out of frontend code.

## Setup and running

Requires Node 22.12+; MongoDB is optional for now. Use two terminals from the project root.

    cd backend && npm install && npm run dev
    cd frontend && npm install && npm run dev

To configure, copy each `.env.example` to `.env`:

| File          | Variables                           |
| ------------- | ----------------------------------- |
| backend/.env  | `PORT`, `CLIENT_URL`, `MONGODB_URI` |
| frontend/.env | `VITE_API_URL`                      |

App: http://localhost:5173. Health: http://localhost:5000/api/health. Build: `cd frontend && npm run build`.

## Status

- **Implemented:** routing, public and dashboard layouts, sidebar, reusable components, login/signup input validation, health endpoint, error handling.
- **Demo only:** dashboard, inventory and sales data; assistant reply.
- **Foundation prepared:** module placeholder pages; User, Business, Membership, Product, Customer, Supplier, Sale, PurchaseOrder, Invoice and Expense models (not tested against a live database). No CRUD endpoints. Dashboard routes are unprotected.
- **Planned:** everything else above. Notification and audit log models come with their features.

## Roadmap (10-week internship)

| Phase                            | Weeks (indicative) | Core scope                              |
| -------------------------------- | ------------------ | --------------------------------------- |
| 1. Foundation and authentication | 1–3                | Skeleton, UI design, auth, onboarding   |
| 2. Inventory, sales, procurement | 4–5                | CRUD, stock movements, orders           |
| 3. CRM, finance, employees       | 6                  | Essential records and roles             |
| 4. Analytics and reporting       | 7                  | Dashboard from real data, charts        |
| 5. Gemini and ML                 | 8                  | Assistant, one forecasting model        |
| 6. Notifications and audit       | 9                  | Core alerts and logs                    |
| 7. Testing, security, deployment | 10                 | Tests, hardening, Vercel, Render, Atlas |

## Future enhancements (optional)

Multi-branch operations, OCR invoices, barcode scanning, churn prediction, what-if simulator, advanced anomaly detection, subscription plans, workflow automation.
