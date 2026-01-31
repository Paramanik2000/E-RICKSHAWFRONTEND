import { Link } from "react-router-dom";
import "../styles/home.css";

export default function Home() {
  return (
    <div className="home">
      <nav className="home-nav">
        <h2 className="logo">E-Rickshaw</h2>
        <div className="nav-actions">
          <Link to="/login" className="nav-link">Login</Link>
          <Link to="/register" className="nav-btn">Register</Link>
        </div>
      </nav>

      <section className="hero">
        <div className="hero-content">
          <h1>Smart E-Rickshaw Booking</h1>
          <p>
            Book nearby e-rickshaws instantly, travel eco-friendly,
            and reach your destination faster.
          </p>

          <div className="hero-buttons">
            <Link to="/register" className="primary-btn">
              Get Started
            </Link>
            <Link to="/login" className="secondary-btn">
              Login
            </Link>
          </div>
        </div>
      </section>

      <section className="features">
        <div className="feature-card">
          <h3>⚡ Fast Booking</h3>
          <p>Book rides in seconds with real-time driver availability.</p>
        </div>
        <div className="feature-card">
          <h3>🌱 Eco Friendly</h3>
          <p>Travel green with electric rickshaws.</p>
        </div>
        <div className="feature-card">
          <h3>📍 Safe & Reliable</h3>
          <p>Verified drivers and transparent pricing.</p>
        </div>
      </section>

      <footer className="footer">
        © 2026 E-Rickshaw Platform
      </footer>
    </div>
  );
}
