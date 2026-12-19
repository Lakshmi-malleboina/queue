import React from "react";
import { Link } from "react-router-dom";
import "./Healthcare.css";

function Healthcare() {
  return (
    <div className="health-container">

      <Link to="/" className="back-home">
        ← Back to Home
      </Link>

      <h1>Healthcare Dashboard</h1>
      <p>Welcome to Healthcare Management System</p>

      <div className="appointment-button">
        <Link to="/book-appointment?sector=Healthcare">
          <span>Book Healthcare Appointment</span>
          <span className="appointment-arrow">→</span>
        </Link>
      </div>

      <div className="health-cards">

        <div className="health-card">
          <h3>Total Patients</h3>
          <h2>1,500</h2>
        </div>

        <div className="health-card">
          <h3>Total Doctors</h3>
          <h2>85</h2>
        </div>

        <div className="health-card">
          <h3>Appointments</h3>
          <h2>250</h2>
        </div>

        <div className="health-card">
          <h3>Medical Services</h3>
          <h2>35</h2>
        </div>

      </div>

      <div className="health-section">
        <h2>Healthcare Services</h2>

        <ul>
          <li>Patient Management</li>
          <li>Doctor Management</li>
          <li>Book Appointment</li>
          <li>Medical Records</li>
          <li>Billing Management</li>
        </ul>
      </div>

    </div>
  );
}

export default Healthcare;