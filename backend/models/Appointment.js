const mongoose = require("mongoose");

const appointmentSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true
  },
  mobile: {
    type: String,
    required: true
  },
  sector: {
    type: String,
    required: true,
    enum: ["Banking", "Healthcare", "Education"]
  },
  service: {
    type: String,
    required: true
  },
  date: {
    type: String,
    required: true
  },
  time: {
    type: String,
    required: true
  },
  token: {
    type: Number
  },
  status: {
    type: String,
    default: "Booked"
  }
}, { timestamps: true });

module.exports = mongoose.model("Appointment", appointmentSchema);