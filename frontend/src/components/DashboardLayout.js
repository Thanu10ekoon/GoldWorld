import React from 'react';
import { NavLink, Outlet, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import './DashboardLayout.css';

const navItems = [
  { to: 'home', label: 'Home' },
  { to: 'products', label: 'Products' },
  { to: 'pending', label: 'Pending' },
  { to: 'orders', label: 'Orders' },
  { to: 'report', label: 'Report' }
];

function DashboardLayout() {
  const { logout, user } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  return (
    <div className="dashboard-shell">
      <aside className="sidebar">
        <div className="logo">GoldWorld</div>
        <div className="user-badge">
          <span className="dot" />
          <div>
            <p className="name">{user?.name || 'Guest'}</p>
            <p className="role">{user?.role || 'customer'}</p>
          </div>
        </div>
        <nav>
          {navItems.map((item) => (
            <NavLink key={item.to} to={item.to} className={({ isActive }) => (isActive ? 'active' : '')}>
              <span>{item.label}</span>
            </NavLink>
          ))}
        </nav>
        <button type="button" className="logout" onClick={handleLogout}>
          Logout
        </button>
      </aside>
      <main className="dashboard-content">
        <Outlet />
      </main>
    </div>
  );
}

export default DashboardLayout;
