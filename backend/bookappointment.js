import React, { useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import "./BookAppointment.css";

function BookAppointment() {
  const [searchParams] = useSearchParams();
  const selectedSector = searchParams.get("sector") || "";

  const [name, setName] = useState("");
  const [mobile, setMobile] = useState("");
  const [service, setService] = useState("");
  const [date, setDate] = useState("");
  const [time, setTime] = useState("");

  const [booking, setBooking] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const sectorServices = {
    Banking: [
      "Account Opening",
      "Cash Deposit",
      "Cash Withdrawal",
      "Loan Enquiry"
    ],
    Healthcare: [
      "Doctor Consultation",
      "General Checkup",
      "Dental Consultation",
      "Health Checkup"
    ],
    Education: [
      "Student Admission",
      "Course Enquiry",
      "Certificate Enquiry",
      "Fee Enquiry"
    ]
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    setLoading(true);
    setError("");
    setBooking(null);

    try {
      const response = await fetch(
        "http://localhost:5000/api/appointments",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json"
          },
          body: JSON.stringify({
            name,
            mobile,
            sector: selectedSector,
            service,
            date,
            time
          })
        }
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Booking failed");
      }

      setBooking(data.appointment);

      setName("");
      setMobile("");
      setService("");
      setDate("");
      setTime("");

    } catch (err) {
      setError(err.message || "Unable to connect to server");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="booking-container">

      <Link to="/" className="back-home">
        ← Back to Home
      </Link>

      <h1>Book Your Appointment</h1>

      <p>
        SmartQ - Digital Queue Appointment and Management System
      </p>

      <div className="booking-form-container">

        <h2>{selectedSector} Appointment</h2>

        <form onSubmit={handleSubmit} className="booking-form">

          <label>Selected Sector</label>
          <input
            type="text"
            value={selectedSector}
            readOnly
          />

          <label>Enter Your Name</label>
          <input
            type="text"
            placeholder="Enter your full name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            required
          />

          <label>Enter Mobile Number</label>
          <input
            type="tel"
            placeholder="Enter 10-digit mobile number"
            value={mobile}
            onChange={(e) => setMobile(e.target.value)}
            maxLength="10"
            pattern="[0-9]{10}"
            required
          />

          <label>Select Service</label>
          <select
            value={service}
            onChange={(e) => setService(e.target.value)}
            required
          >
            <option value="">Choose your service</option>

            {(sectorServices[selectedSector] || []).map((item) => (
              <option key={item} value={item}>
                {item}
              </option>
            ))}
          </select>

          <label>Select Appointment Date</label>
          <input
            type="date"
            value={date}
            onChange={(e) => setDate(e.target.value)}
            min={new Date().toLocaleDateString("en-CA")}
            required
          />

          <label>Select Appointment Time</label>
          <input
            type="time"
            value={time}
            onChange={(e) => setTime(e.target.value)}
            required
          />

          <button type="submit" disabled={loading}>
            {loading ? "Booking..." : "Submit Appointment"}
          </button>

        </form>

        {error && (
          <p style={{ color: "red" }}>{error}</p>
        )}

      </div>

      {booking && (
        <div className="booking-confirmation">

          <h2>Appointment Booked Successfully!</h2>

          <p><strong>Name:</strong> {booking.name}</p>
          <p><strong>Mobile:</strong> {booking.mobile}</p>
          <p><strong>Sector:</strong> {booking.sector}</p>
          <p><strong>Service:</strong> {booking.service}</p>
          <p><strong>Date:</strong> {booking.date}</p>
          <p><strong>Time:</strong> {booking.time}</p>
          <p><strong>Token Number:</strong> {booking.token}</p>
          <p><strong>Status:</strong> {booking.status}</p>

        </div>
      )}

    </div>
  );
}

export default BookAppointment;