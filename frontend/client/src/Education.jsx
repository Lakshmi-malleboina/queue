import React from "react";
import { Link } from "react-router-dom";
import "./Education.css";

function Education() {
  return (
    <div className="education-container">

      <Link to="/" className="back-home">
        ← Back to Home
      </Link>

      <h1>Education Dashboard</h1>
      <p>Welcome to Education Management System</p>

      <div className="appointment-button">
        <Link to="/book-appointment?sector=Education">
          <span>Book Education Appointment</span>
          <span className="appointment-arrow">→</span>
        </Link>
      </div>

      <div className="education-cards">

        <div className="education-card">
          <h3>Total Students</h3>
          <h2>1,200</h2>
        </div>

        <div className="education-card">
          <h3>Total Teachers</h3>
          <h2>120</h2>
        </div>

        <div className="education-card">
          <h3>Total Courses</h3>
          <h2>45</h2>
        </div>

        <div className="education-card">
          <h3>Attendance</h3>
          <h2>92%</h2>
        </div>

      </div>

      <div className="education-section">
        <h2>Education Services</h2>

        <ul>
          <li>Student Management</li>
          <li>Teacher Management</li>
          <li>Course Management</li>
          <li>Book Appointment</li>
          <li>Fee Management</li>
        </ul>
      </div>

    </div>
  );
}

export default Education;