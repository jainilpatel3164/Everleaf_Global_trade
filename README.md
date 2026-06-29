# 🌐Everleaf Global Trade — Import-Export Portal

A full-stack B2B trade platform connecting Indian exporters with global importers.
Built with **React + Vite + Tailwind CSS** (frontend) and **Node.js + Express + MongoDB** (backend).

---

## 🚀 Quick Start

### Prerequisites
- **Node.js** ≥ 18
- **MongoDB** running locally on port 27017 (or provide an Atlas connection string)

---

### 1. Backend Setup

```bash
cd backend
cp .env.example .env
# Edit .env if needed (Mongo URI, JWT secret, etc.)
npm install
npm run seed      # Creates demo accounts + sample data
npm run dev       # Starts API on http://localhost:5000
```

### 2. Frontend Setup

```bash
cd frontend
cp .env.example .env
# Default VITE_API_URL=http://localhost:5000/api
npm install
npm run dev       # Starts React app on http://localhost:5173
```

Open http://localhost:5173 in your browser.

---

## 🔐 Demo Accounts

| Role     | Email                           | Password      |
|----------|---------------------------------|---------------|
| Admin    | admin@globaltradehub.com        | Admin@123     |
| Exporter | exporter@globaltradehub.com     | Exporter@123  |
| Exporter | exporter2@globaltradehub.com    | Exporter@123  |
| Importer | importer@globaltradehub.com     | Importer@123  |

> The seed script populates companies and products automatically.
> The login page shows **demo fill buttons** for one-click access.

---

## 📁 Project Structure

```
global-trade-hub/
├── backend/
│   ├── config/          # MongoDB connection
│   ├── controllers/     # Business logic for all routes
│   │   ├── authController.js
│   │   ├── companyController.js
│   │   ├── productController.js
│   │   ├── rfqController.js
│   │   ├── messageController.js
│   │   ├── documentController.js
│   │   ├── adminController.js
│   │   ├── analyticsController.js
│   │   └── toolsController.js
│   ├── middleware/       # Auth (JWT), Role, Upload (Multer)
│   ├── models/           # Mongoose schemas
│   │   ├── User.js
│   │   ├── Company.js
│   │   ├── Product.js
│   │   ├── RFQ.js
│   │   ├── Message.js
│   │   └── DocumentFile.js
│   ├── routes/           # Express routers (9 route files)
│   ├── utils/            # Helpers: token, AI desc, currency, shipping
│   ├── uploads/          # File upload directory
│   ├── seed.js           # Demo data seeder
│   └── server.js         # Express entry point
│
└── frontend/
    └── src/
        ├── api/           # Axios instance with auth interceptor
        ├── context/       # AuthContext (global user state)
        ├── components/    # Navbar, ProductCard, UI helpers, RouteMotif
        └── pages/
            ├── LandingPage.jsx
            ├── LoginPage.jsx
            ├── RegisterPage.jsx
            ├── ProductCatalog.jsx
            ├── ProductDetail.jsx
            ├── TradeTools.jsx
            ├── MessagesPage.jsx
            ├── exporter/   Dashboard, CompanyProfile, ProductsManager, RFQs, Documents
            ├── importer/   Dashboard, RFQs
            └── admin/      Dashboard, Companies, Products, Users
```

---

## ✨ Feature Highlights

| Feature | Details |
|---|---|
| **Role-based auth** | JWT + bcrypt; Exporter / Importer / Admin roles |
| **Company registration** | GST/IEC numbers, export countries, admin verification |
| **Product catalog** | Full-text search, category/price filters, pagination |
| **RFQ workflow** | Importer submits → Exporter quotes → Importer accepts/declines |
| **Messaging** | Thread-based chat between importers and exporters |
| **Document management** | Upload invoices, packing lists, certificates |
| **Admin panel** | Verify companies, approve products, activate/deactivate users |
| **Trade analytics** | Per-role dashboards with Recharts bar charts |
| **AI Description Generator** | Rule-based, works offline, no API key required |
| **Currency Converter** | USD, EUR, INR, AED, GBP, CNY |
| **Shipping Estimator** | Sea / Air / Courier by destination zone and weight |

---

## 🛠️ Tech Stack

| Layer | Technology |
|---|---|
| Frontend | React 18, Vite, Tailwind CSS, Recharts, React Router v6 |
| Backend | Node.js, Express 4, MongoDB, Mongoose 8 |
| Auth | JWT, bcryptjs |
| File uploads | Multer v2 |
| State management | React Context API |

---

## 🔌 API Endpoints (summary)

```
POST  /api/auth/register        Register exporter or importer
POST  /api/auth/login           Login (returns JWT)
GET   /api/auth/me              Current user

POST  /api/companies            Register company (exporter)
GET   /api/companies/me         Own company profile
PUT   /api/companies/me         Update company
GET   /api/companies            List verified companies

GET   /api/products             Browse catalog (public)
POST  /api/products             Add product (exporter)
GET   /api/products/mine        Inventory (exporter)
GET   /api/products/:id         Product detail

POST  /api/rfqs                 Submit RFQ (importer)
GET   /api/rfqs/sent            Sent RFQs (importer)
GET   /api/rfqs/received        Received RFQs (exporter)
PUT   /api/rfqs/:id/quote       Respond with quotation (exporter)
PUT   /api/rfqs/:id/status      Accept/decline (importer)

POST  /api/messages             Send message
GET   /api/messages/threads     Conversation threads
GET   /api/messages/with/:id    Conversation detail

POST  /api/documents            Upload document
GET   /api/documents/mine       My documents

GET   /api/analytics/exporter   Exporter dashboard stats
GET   /api/analytics/importer   Importer dashboard stats
GET   /api/analytics/admin      Admin platform stats

POST  /api/tools/ai-description Generate product description
GET   /api/tools/currency       Convert currency
GET   /api/tools/currency/rates All rates for a base currency
POST  /api/tools/shipping       Estimate shipping cost

GET   /api/admin/companies      All companies (admin)
PUT   /api/admin/companies/:id/verify
GET   /api/admin/products       All products (admin)
PUT   /api/admin/products/:id/approve
GET   /api/admin/users          All users (admin)
PUT   /api/admin/users/:id/status
```

---

## 📝 Notes for Internship Showcase

- The **AI Description Generator** works fully offline with no external API key.
- The **Currency Converter** uses static reference rates — swap `currencyRates.js` for a live forex API in production.
- The **Shipping Estimator** uses zone-based pricing — swap for a carrier API (DHL, FedEx, etc.) for real quotes.
- MongoDB text index on products enables full-text search with `$text`.
- All passwords are hashed with bcrypt; tokens expire in 7 days.
