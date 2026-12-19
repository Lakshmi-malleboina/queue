import React from "react";
import { Link } from "react-router-dom";
import "./Banking.css";

function Banking() {
  return (
    <div className="banking-container">

      <Link to="/" className="back-home">
        ← Back to Home
      </Link>

      <h1>Banking Dashboard</h1>

      <p>Welcome to Banking Management System</p>

      <div className="appointment-button">
        <Link to="/book-appointment?sector=Banking">
          Book Appointment
        </Link>
      </div>

      <div className="banking-cards">

        <div className="bank-card">
          <h3>Total Accounts</h3>
          <h2>1,250</h2>
        </div>

        <div className="bank-card">
          <h3>Total Balance</h3>
          <h2>₹25,00,000</h2>
        </div>

        <div className="bank-card">
          <h3>Transactions</h3>
          <h2>850</h2>
        </div>

        <div className="bank-card">
          <h3>Active Loans</h3>
          <h2>120</h2>
        </div>

      </div>

      <div className="banking-section">

        <h2>Banking Services</h2>

        <ul>
          <li>Account Management</li>
          <li>Money Transfer</li>
          <li>Loan Management</li>
          <li>Customer Management</li>
          <li>Transaction History</li>
        </ul>

      </div>

    </div>
  );
}

export default Banking;