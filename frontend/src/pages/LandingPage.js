import React from 'react';
import { Link } from 'react-router-dom';
import PublicHeader from '../components/PublicHeader';
import './LandingPage.css';

function LandingPage() {
  return (
    <div className="landing">
      <PublicHeader />
      <section className="hero">
        <div className="copy">
          <h1>Where Gold Meets Precision.</h1>
          <p>
            GoldWorld streamlines your luxury jewelry orders with a sleek dashboard for real-time tracking,
            instant analytics, and a curated catalog of timeless pieces.
          </p>
          <div className="actions">
            <Link className="btn primary" to="/signup">
              Create account
            </Link>
            <Link className="btn ghost" to="/login">
              Login
            </Link>
          </div>
        </div>
        <div className="hero-card">
          <div className="hero-stat">
            <span className="label">Orders processed</span>
            <span className="value">12k+</span>
          </div>
          <div className="hero-stat accent">
            <span className="label">On-time deliveries</span>
            <span className="value">98%</span>
          </div>
          <p className="note">Crafted to mirror the luxe look from your mood board images.</p>
        </div>
      </section>
    </div>
  );
}

export default LandingPage;
