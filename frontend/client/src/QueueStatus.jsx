import React from "react";
import { Link } from "react-router-dom";
import "./QueueStatus.css";

function QueueStatus() {
  const appointments = JSON.parse(
    localStorage.getItem("smartqAppointments") || "[]"
  );

  return (
    <div className="queue-container">

      <Link to="/" className="back-home">
        ← Back to Home
      </Link>

      <h1>Live Queue Status</h1>
      <p>SmartQ Digital Queue Management System</p>

      {appointments.length === 0 ? (
        <div className="queue-empty">
          <h2>No Queue Information Available</h2>
          <p>Please book an appointment first.</p>
          <Link to="/" className="queue-book-btn">
            Book Appointment
          </Link>
        </div>
      ) : (
        appointments.map((item, index) => (
          <div className="queue-card" key={item.id}>

            <h2>Your Queue Details</h2>

            <div className="queue-token">
              {item.token}
            </div>

            <p><strong>Appointment ID:</strong> {item.id}</p>
            <p><strong>Name:</strong> {item.name}</p>
            <p><strong>Sector:</strong> {item.sector}</p>
            <p><strong>Service:</strong> {item.service}</p>
            <p><strong>Date:</strong> {item.date}</p>
            <p><strong>Time:</strong> {item.time}</p>

            <div className="queue-info-card">
              <div>
                <h2>{index + 1}</h2>
                <p>Queue Position</p>
              </div>

              <div>
                <h2>{index}</h2>
                <p>People Ahead</p>
              </div>
            </div>

            <div className="queue-status">
              Appointment Status: Confirmed
            </div>

          </div>
        ))
      )}

    </div>
  );
}

export default QueueStatus;