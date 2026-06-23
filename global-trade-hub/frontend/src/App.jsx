import React from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import Navbar from './components/Navbar.jsx';
import ProtectedRoute from './components/ProtectedRoute.jsx';

// Public pages
import LandingPage from './pages/LandingPage.jsx';
import LoginPage from './pages/LoginPage.jsx';
import RegisterPage from './pages/RegisterPage.jsx';
import ProductCatalog from './pages/ProductCatalog.jsx';
import ProductDetail from './pages/ProductDetail.jsx';
import TradeTools from './pages/TradeTools.jsx';

// Exporter pages
import ExporterDashboard from './pages/exporter/Dashboard.jsx';
import CompanyProfile from './pages/exporter/CompanyProfile.jsx';
import ProductsManager from './pages/exporter/ProductsManager.jsx';
import ExporterRFQs from './pages/exporter/RFQs.jsx';
import Documents from './pages/exporter/Documents.jsx';

// Importer pages
import ImporterDashboard from './pages/importer/Dashboard.jsx';
import ImporterRFQs from './pages/importer/RFQs.jsx';

// Admin pages
import AdminDashboard from './pages/admin/Dashboard.jsx';
import AdminCompanies from './pages/admin/Companies.jsx';
import AdminProducts from './pages/admin/Products.jsx';
import AdminUsers from './pages/admin/Users.jsx';

// Shared
import MessagesPage from './pages/MessagesPage.jsx';

export default function App() {
  return (
    <div className="min-h-screen bg-sand">
      <Navbar />
      <main className="mx-auto max-w-7xl px-4 py-8 sm:px-6">
        <Routes>
          {/* Public */}
          <Route path="/" element={<LandingPage />} />
          <Route path="/login" element={<LoginPage />} />
          <Route path="/register" element={<RegisterPage />} />
          <Route path="/products" element={<ProductCatalog />} />
          <Route path="/products/:id" element={<ProductDetail />} />
          <Route path="/tools" element={<TradeTools />} />

          {/* Exporter */}
          <Route path="/exporter" element={<ProtectedRoute allowedRoles={['exporter']}><ExporterDashboard /></ProtectedRoute>} />
          <Route path="/exporter/company" element={<ProtectedRoute allowedRoles={['exporter']}><CompanyProfile /></ProtectedRoute>} />
          <Route path="/exporter/products" element={<ProtectedRoute allowedRoles={['exporter']}><ProductsManager /></ProtectedRoute>} />
          <Route path="/exporter/rfqs" element={<ProtectedRoute allowedRoles={['exporter']}><ExporterRFQs /></ProtectedRoute>} />
          <Route path="/exporter/documents" element={<ProtectedRoute allowedRoles={['exporter']}><Documents /></ProtectedRoute>} />

          {/* Importer */}
          <Route path="/importer" element={<ProtectedRoute allowedRoles={['importer']}><ImporterDashboard /></ProtectedRoute>} />
          <Route path="/importer/rfqs" element={<ProtectedRoute allowedRoles={['importer']}><ImporterRFQs /></ProtectedRoute>} />

          {/* Admin */}
          <Route path="/admin" element={<ProtectedRoute allowedRoles={['admin']}><AdminDashboard /></ProtectedRoute>} />
          <Route path="/admin/companies" element={<ProtectedRoute allowedRoles={['admin']}><AdminCompanies /></ProtectedRoute>} />
          <Route path="/admin/products" element={<ProtectedRoute allowedRoles={['admin']}><AdminProducts /></ProtectedRoute>} />
          <Route path="/admin/users" element={<ProtectedRoute allowedRoles={['admin']}><AdminUsers /></ProtectedRoute>} />

          {/* Shared */}
          <Route path="/messages" element={<ProtectedRoute><MessagesPage /></ProtectedRoute>} />

          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </main>
    </div>
  );
}
