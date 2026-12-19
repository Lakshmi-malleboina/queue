import React from "react";
import { Link } from "react-router-dom";
import "./MyAppointments.css";

function MyAppointments() {
  const appointments = JSON.parse(
    localStorage.getItem("smartqAppointments") || "[]"
  );

  return (
    <div className="my-appointments-container">

      <Link to="/" className="back-home">
        ← Back to Home
      </Link>

      <h1>My Appointments</h1>
      <p>View your SmartQ appointment details</p>

      {appointments.length === 0 ? (
        <div className="no-appointments">
          <h2>No Appointments Found</h2>
          <p>Please book an appointment first.</p>
          <Link to="/" className="book-now-btn">
            Book Appointment
          </Link>
        </div>
      ) : (
        <div className="appointment-list">
          {appointments.map((item) => (
            <div className="appointment-card" key={item.id}>

              <h2>Appointment Details</h2>

              <h1 className="my-token">{item.token}</h1>

              <p><strong>Appointment ID:</strong> {item.id}</p>
              <p><strong>Name:</strong> {item.name}</p>
              <p><strong>Mobile:</strong> {item.mobile}</p>
              <p><strong>Sector:</strong> {item.sector}</p>
              <p><strong>Service:</strong> {item.service}</p>
              <p><strong>Date:</strong> {item.date}</p>
              <p><strong>Time:</strong> {item.time}</p>

              <span className="appointment-status">
                Confirmed
              </span>

            </div>
          ))}
        </div>
      )}

    </div>
  );
}

export default MyAppointments;