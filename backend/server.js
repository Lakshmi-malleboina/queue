const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
require("dotenv").config();

const app = express();

app.use(cors());
app.use(express.json());

const appointmentRoutes = require("./routes/appointmentRoutes");

app.use("/api/appointments", appointmentRoutes);

app.get("/", (req, res) => {
  res.send("SmartQ Backend Server is Running!");
});

const PORT = process.env.PORT || 5000;

async function startServer() {
  try {
    await mongoose.connect(process.env.MONGO_URI);

    console.log("MongoDB Connected Successfully!");

    // Remove old token indexes
    const collection = mongoose.connection.collection("appointments");
    const indexes = await collection.indexes();

    for (const index of indexes) {
      if (
        index.name === "token_1" ||
        index.name === "tokenNumber_1"
      ) {
        await collection.dropIndex(index.name);
        console.log("Removed old index:", index.name);
      }
    }

    app.listen(PORT, () => {
      console.log(`SmartQ Server running on port ${PORT}`);
    });

  } catch (error) {
    console.log("Server Error:", error.message);
  }
}

startServer();