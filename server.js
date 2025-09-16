const express = require("express");
const dotenv = require("dotenv");
const helmet = require("helmet");
const cors = require("cors");
const morgan = require("morgan");
const connectDB = require("./config/db");  //  import only once

const patientRoutes = require("./routes/patientRoutes");
const patientController = require("./controllers/patientController");

dotenv.config();

const app = express();

// Middleware
app.use(express.json()); // Parse JSON
app.use(helmet()); // Security headers
app.use(cors({ origin: "http://localhost:3000" })); // Allow frontend
app.use(morgan("dev")); // Log requests

// Routes
app.use("/api/auth", require("./routes/auth"));
app.use("/api/patients", patientRoutes);
app.post("/api/patient", patientController.createPatient);

// Test route
app.get("/", (req, res) => {
  res.send("API is running...");
});

// Error handler
app.use((err, req, res, next) => {
  console.error("Error:", err.stack);
  res.status(500).json({ message: "Something went wrong" });
});

// Start server
const start = async () => {
  try {
    await connectDB();
    const PORT = process.env.PORT || 5000;
    app.listen(PORT, () =>
      console.log(` Server running on port ${PORT}`)
    );
  } catch (err) {
    console.error("Failed to start server:", err.message);
    process.exit(1);
  }
};

start();
