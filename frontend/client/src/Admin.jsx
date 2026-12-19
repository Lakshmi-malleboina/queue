import React, { useState } from "react";
import { Link } from "react-router-dom";
import "./Admin.css";

function Admin() {
  const [appointments, setAppointments] = useState(() => {
    try {
      return JSON.parse(
        localStorage.getItem("smartqAppointments") || "[]"
      );
    } catch (error) {
      return [];
    }
  });

  const [filter, setFilter] = useState("All");

  const deleteAppointment = (id) => {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this appointment?"
    );

    if (!confirmDelete) return;

    const updatedAppointments = appointments.filter(
      (item) => item.id !== id
    );

    setAppointments(updatedAppointments);

    localStorage.setItem(
      "smartqAppointments",
      JSON.stringify(updatedAppointments)
    );
  };

  const filteredAppointments =
    filter === "All"
      ? appointments
      : appointments.filter(
          (item) => item.sector === filter
        );

  const bankingCount = appointments.filter(
    (item) => item.sector === "Banking"
  ).length;

  const healthcareCount = appointments.filter(
    (item) => item.sector === "Healthcare"
  ).length;

  const educationCount = appointments.filter(
    (item) => item.sector === "Education"
  ).length;

  return (
    <div className="admin-container">

      <Link to="/" className="back-home">
        ← Back to Home
      </Link>

      <h1>Admin Dashboard</h1>

      <p>SmartQ Appointment Management System</p>

      {/* STATISTICS */}

      <div className="admin-stats">

        <div className="admin-card">
          <h3>Total Appointments</h3>
          <h2>{appointments.length}</h2>
        </div>

        <div className="admin-card">
          <h3>Banking</h3>
          <h2>{bankingCount}</h2>
        </div>

        <div className="admin-card">
          <h3>Healthcare</h3>
          <h2>{healthcareCount}</h2>
        </div>

        <div className="admin-card">
          <h3>Education</h3>
          <h2>{educationCount}</h2>
        </div>

      </div>

      {/* MANAGE APPOINTMENTS */}

      <div className="admin-table-section">

        <h2>Manage Appointments</h2>

        <label htmlFor="sectorFilter">
          Filter by Sector:
        </label>

        <select
          id="sectorFilter"
          value={filter}
          onChange={(e) => setFilter(e.target.value)}
        >
          <option value="All">All Sectors</option>
          <option value="Banking">Banking</option>
          <option value="Healthcare">Healthcare</option>
          <option value="Education">Education</option>
        </select>

        {filteredAppointments.length === 0 ? (

          <p className="no-data">
            No appointments available.
          </p>

        ) : (

          <div className="admin-table-wrapper">

            <table className="appointments-table">

              <thead>
                <tr>
                  <th>Token</th>
                  <th>Name</th>
                  <th>Mobile</th>
                  <th>Sector</th>
                  <th>Service</th>
                  <th>Date</th>
                  <th>Time</th>
                  <th>Action</th>
                </tr>
              </thead>

              <tbody>

                {filteredAppointments.map((item, index) => (

                  <tr key={item.id || item._id || index}>

                    <td>
                      {item.token ?? item.tokenNumber ?? "-"}
                    </td>

                    <td>{item.name || "-"}</td>

                    <td>{item.mobile || "-"}</td>

                    <td>{item.sector || "-"}</td>

                    <td>{item.service || "-"}</td>

                    <td>{item.date || "-"}</td>

                    <td>{item.time || "-"}</td>

                    <td>
                      <button
                        type="button"
                        className="delete-btn"
                        onClick={() =>
                          deleteAppointment(item.id)
                        }
                      >
                        Delete
                      </button>
                    </td>

                  </tr>

                ))}

              </tbody>

            </table>

          </div>

        )}

      </div>

    </div>
  );
}

export default Admin;