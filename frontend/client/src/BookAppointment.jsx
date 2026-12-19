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
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);

  const sectorServices = {
    Banking: [
      "Account Opening",
      "Cash Deposit",
      "Cash Withdrawal",
      "Passbook Update",
      "Loan Enquiry"
    ],
    Healthcare: [
      "General Consultation",
      "Doctor Appointment",
      "Health Checkup",
      "Dental Consultation"
    ],
    Education: [
      "Admission Enquiry",
      "Fee Payment",
      "Certificate Verification",
      "Student Support"
    ]
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    setMessage("");
    setBooking(null);

    if (!name || !mobile || !selectedSector || !service || !date || !time) {
      setMessage("Please fill all the fields.");
      return;
    }

    if (!/^[0-9]{10}$/.test(mobile)) {
      setMessage("Please enter a valid 10 digit mobile number.");
      return;
    }

    setLoading(true);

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

      if (response.status === 409) {
        setMessage(data.message || "This time slot is already booked.");
        return;
      }

      if (!response.ok) {
        setMessage(data.message || "Booking failed. Please try again.");
        return;
      }

      // Save successful booking response
      const savedBooking = {
        ...data.appointment,
        id: "SQ" + data.appointment._id.slice(-6)
      };

      // Save appointment in localStorage
      const existingAppointments = JSON.parse(
        localStorage.getItem("smartqAppointments") || "[]"
      );

      localStorage.setItem(
        "smartqAppointments",
        JSON.stringify([
          savedBooking,
          ...existingAppointments
        ])
      );

      setBooking(savedBooking);
      setMessage("Appointment booked successfully!");

      // Clear form fields
      setName("");
      setMobile("");
      setService("");
      setDate("");
      setTime("");

    } catch (error) {
      console.error("Booking Error:", error);
      setMessage("Unable to connect to server. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="booking-container">

      <Link to="/" className="back-home">
        ← Back to Home
      </Link>

      <div className="booking-form-container">
        <h2>Book Your Appointment</h2>

        <form className="booking-form" onSubmit={handleSubmit}>

          <label>Full Name</label>
          <input
            type="text"
            placeholder="Enter your full name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            required
          />

          <label>Mobile Number</label>
          <input
            type="tel"
            placeholder="Enter 10 digit mobile number"
            value={mobile}
            onChange={(e) => setMobile(e.target.value)}
            maxLength="10"
            required
          />

          <label>Selected Sector</label>
          <input
            type="text"
            value={selectedSector}
            readOnly
          />

          <label>Select Service</label>
          <select
            value={service}
            onChange={(e) => setService(e.target.value)}
            required
          >
            <option value="">Select a service</option>

            {(sectorServices[selectedSector] || []).map(
              (item, index) => (
                <option key={index} value={item}>
                  {item}
                </option>
              )
            )}
          </select>

          <label>Select Date</label>
          <input
            type="date"
            value={date}
            min={new Date().toISOString().split("T")[0]}
            onChange={(e) => setDate(e.target.value)}
            required
          />

          <label>Select Time</label>
          <input
            type="time"
            value={time}
            onChange={(e) => setTime(e.target.value)}
            required
          />

          <button type="submit" disabled={loading}>
            {loading ? "Booking..." : "Book Appointment"}
          </button>

        </form>

        {message && (
          <p className="booking-message">
            {message}
          </p>
        )}

        {booking && (
          <div className="booking-confirmation">
            <h3>Appointment Confirmed!</h3>

            <p><strong>Token Number:</strong></p>

            <h2 className="token-number">
              {booking.token}
            </h2>

            <p><strong>Booking ID:</strong> {booking.id}</p>
            <p><strong>Name:</strong> {booking.name}</p>
            <p><strong>Mobile:</strong> {booking.mobile}</p>
            <p><strong>Sector:</strong> {booking.sector}</p>
            <p><strong>Service:</strong> {booking.service}</p>
            <p><strong>Date:</strong> {booking.date}</p>
            <p><strong>Time:</strong> {booking.time}</p>
            <p><strong>Status:</strong> {booking.status}</p>
          </div>
        )}

      </div>
    </div>
  );
}

export default BookAppointment;