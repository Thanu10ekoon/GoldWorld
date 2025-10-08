import React from 'react';
import { Link } from 'react-router-dom';
import './PublicHeader.css';

function PublicHeader() {
  return (
    <header className="public-header">
      <div className="brand">GoldWorld</div>
      <nav>
        <Link to="/login">Login</Link>
        <Link className="cta" to="/signup">
          Sign Up
        </Link>
      </nav>
    </header>
  );
}

export default PublicHeader;
