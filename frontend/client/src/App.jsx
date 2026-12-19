import "./index.css";
import Admin from "./Admin";
import QueueStatus from "./QueueStatus";
import MyAppointments from "./MyAppointments";
import React from "react";

import {
  Link,
  Routes,
  Route,
  useLocation
} from "react-router-dom";

import Banking from "./Banking";
import Healthcare from "./Healthcare";
import Education from "./Education";
import BookAppointment from "./BookAppointment";

import Dashboard from "./Dashboard";
import Login from "./login";
import Register from "./register";

import {
  ArrowRight,
  CheckCircle
} from "lucide-react";

import "./index.css";

function Home() {
  const location = useLocation();

  const userName = location.state?.userName;
  const welcomeMessage = location.state?.welcomeMessage;

  return (
    <div>
      <nav className="navbar">
        <h2 className="logo">SmartQ<span>.</span></h2>

        <div className="navlinks">
          <Link to="/my-appointments">My Appointments</Link>
          <Link to="/queue-status">Queue Status</Link>
          <Link to="/admin">Admin</Link>
          <a href="#home">Home</a>
          <a href="#sectors">Sectors</a>
          <a href="#about">About</a>

          <Link to="/dashboard">Dashboard</Link>
          <Link to="/login" className="login-btn">Login</Link>
          <Link to="/register" className="signup-btn">
            Get Started
          </Link>
        </div>
      </nav>

      {userName && (
        <div style={{
          backgroundColor: "#e8f8ee",
          color: "#16783d",
          padding: "20px",
          textAlign: "center",
          margin: "15px",
          borderRadius: "10px"
        }}>
          <h2>Welcome, {userName}! 🎉</h2>
          <p>
            {welcomeMessage ||
              "You are successfully logged into SmartQ website."}
          </p>
        </div>
      )}

      <section className="hero" id="home">
        <div className="hero-content">
          <p className="tag">SMART DIGITAL MANAGEMENT SYSTEM</p>

          <h1>
            Manage Everything.
            <br />
            <span>Save Your Time.</span>
          </h1>

          <p className="description">
            Manage banking, healthcare and education services
            through one smart digital platform.
          </p>

          <div className="hero-buttons">
            <Link to="/register" className="primary-btn">
              Get Started <ArrowRight size={18} />
            </Link>

            <Link to="/login" className="secondary-btn">
              Login
            </Link>
          </div>

          <div className="trust">
            <CheckCircle size={17} /> Easy Management
            <CheckCircle size={17} /> Smart Services
          </div>
        </div>

        <div className="hero-card">
          <div className="card-header">
            <h3>Live Queue Status</h3>
            <span className="live">● LIVE</span>
          </div>

          <p className="muted">Your Token Number</p>
          <h1 className="token">A-024</h1>

          <div className="queue-info">
            <div>
              <h2>05</h2>
              <p>People Ahead</p>
            </div>

            <div>
              <h2>15 min</h2>
              <p>Estimated Wait</p>
            </div>
          </div>

          <div className="progress">
            <div></div>
          </div>

          <p className="muted">Your turn is approaching!</p>
        </div>
      </section>

      {/* OUR FEATURES SECTION REMOVED */}

      <section className="features" id="sectors">
        <p className="tag">OUR SECTORS</p>
        <h2>Explore Our Management Sectors</h2>

        <div className="feature-grid">
          <div className="feature-card">
            <h2>🏦</h2>
            <h3>Banking</h3>
            <p>Manage accounts, transactions and loans.</p>
            <Link to="/banking" className="primary-btn">
              Open Dashboard
            </Link>
          </div>

          <div className="feature-card">
            <h2>🏥</h2>
            <h3>Healthcare</h3>
            <p>Manage patients, doctors and appointments.</p>
            <Link to="/healthcare" className="primary-btn">
              Open Dashboard
            </Link>
          </div>

          <div className="feature-card">
            <h2>🎓</h2>
            <h3>Education</h3>
            <p>Manage students, teachers and courses.</p>
            <Link to="/education" className="primary-btn">
              Open Dashboard
            </Link>
          </div>
        </div>
      </section>

      <footer id="about">
        <h2>SmartQ.</h2>
        <p>Smart Queue. Better Experience.</p>
        <p>© 2026 SmartQ. All rights reserved.</p>
      </footer>
    </div>
  );
}

function App() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />

      <Route path="/login" element={<Login />} />
      <Route path="/register" element={<Register />} />
      <Route path="/dashboard" element={<Dashboard />} />

      <Route path="/banking" element={<Banking />} />
      <Route path="/healthcare" element={<Healthcare />} />
      <Route path="/education" element={<Education />} />

      <Route path="/my-appointments" element={<MyAppointments />} />
      <Route path="/queue-status" element={<QueueStatus />} />
      <Route path="/admin" element={<Admin />} />

      <Route
        path="/book-appointment"
        element={<BookAppointment />}
      />
    </Routes>
  );
}

export default App;