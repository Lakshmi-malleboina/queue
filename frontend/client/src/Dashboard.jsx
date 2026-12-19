import React from "react";
import { Link } from "react-router-dom";
import {
  CalendarDays,
  ClipboardList,
  Users,
  LogOut
} from "lucide-react";
import "./Dashboard.css";

function Dashboard() {
  return (
    <div className="dashboard">
      <nav className="dashboard-nav">
        <h2>SmartQ.</h2>
        <Link to="/">Home</Link>
      </nav>

      <div className="dashboard-content">
        <h1>Welcome to SmartQ!</h1>
        <p>Manage your appointments and queue easily.</p>

        <div className="dashboard-grid">

          <Link to="/book-appointment" className="dash-card">
            <CalendarDays size={35} />
            <h3>Book Appointment</h3>
            <p>Book your appointment online.</p>
          </Link>

          <Link to="/my-appointments" className="dash-card">
            <ClipboardList size={35} />
            <h3>My Appointments</h3>
            <p>View your appointments.</p>
          </Link>

          <Link to="/queue-status" className="dash-card">
            <Users size={35} />
            <h3>Queue Status</h3>
            <p>Track your token and waiting time.</p>
          </Link>

          <Link to="/" className="dash-card">
            <LogOut size={35} />
            <h3>Logout</h3>
            <p>Return to home page.</p>
          </Link>

        </div>
      </div>
    </div>
  );
}

export default Dashboard;