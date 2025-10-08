import React from 'react';
import { Navigate, Route, Routes } from 'react-router-dom';
import LandingPage from './pages/LandingPage';
import LoginPage from './pages/LoginPage';
import SignupPage from './pages/SignupPage';
import DashboardPage from './pages/DashboardPage';
import ProductsPage from './pages/ProductsPage';
import PendingOrdersPage from './pages/PendingOrdersPage';
import OrdersPage from './pages/OrdersPage';
import ReportsPage from './pages/ReportsPage';
import AuthGuard from './components/AuthGuard';

function App() {
  return (
    <Routes>
      <Route path="/" element={<LandingPage />} />
      <Route path="/login" element={<LoginPage />} />
      <Route path="/signup" element={<SignupPage />} />
      <Route
        path="/dashboard"
        element={(
          <AuthGuard>
            <DashboardPage />
          </AuthGuard>
        )}
      >
        <Route index element={<Navigate to="home" replace />} />
        <Route path="home" element={<ReportsPage embedded />} />
        <Route path="products" element={<ProductsPage />} />
        <Route path="pending" element={<PendingOrdersPage />} />
        <Route path="orders" element={<OrdersPage />} />
        <Route path="report" element={<ReportsPage />} />
      </Route>
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}

export default App;
