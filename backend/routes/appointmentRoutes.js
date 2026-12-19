const express = require("express");
const router = express.Router();

const Appointment = require("../models/Appointment");

// BOOK APPOINTMENT
router.post("/", async (req, res) => {
  try {
    console.log("Received Appointment:", req.body);

    const { name, mobile, sector, service, date, time } = req.body;

    if (!name || !mobile || !sector || !service || !date || !time) {
      return res.status(400).json({
        message: "Please fill all appointment details."
      });
    }

    const existingAppointment = await Appointment.findOne({
      sector,
      date,
      time,
      status: "Booked"
    });

    if (existingAppointment) {
      return res.status(409).json({
        message: "This time slot is already booked."
      });
    }

    const count = await Appointment.countDocuments({
      sector,
      date
    });

    const newAppointment = new Appointment({
      name,
      mobile,
      sector,
      service,
      date,
      time,
      token: count + 1,
      status: "Booked"
    });

    await newAppointment.save();

    console.log("Appointment Saved:", newAppointment);

    return res.status(201).json({
      message: "Appointment booked successfully!",
      appointment: newAppointment
    });

  } catch (error) {
    console.error("Appointment Error:", error);

    return res.status(500).json({
      message: error.message
    });
  }
});

// GET ALL APPOINTMENTS
router.get("/", async (req, res) => {
  try {
    const appointments = await Appointment.find();
    return res.status(200).json(appointments);
  } catch (error) {
    console.error("Fetch Error:", error);

    return res.status(500).json({
      message: error.message
    });
  }
});

module.exports = router;