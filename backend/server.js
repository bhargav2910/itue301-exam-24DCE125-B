
const express = require("express");
const cors = require("cors");
require("dotenv").config();

const connectDB = require("./config/db");
const authRoutes = require("./routes/AuthRoutes");
const doctorRoutes = require("./routes/DoctorRoutes");
const appointmentRoutes = require("./routes/AppointmentRoutes");
const requestLogger = require("./middleware/requestLogger");

const app = express();

app.use(cors({
  origin: "http://localhost:5173"
}));

app.use(express.json());
app.use(requestLogger);

app.use("/api/v1/auth", authRoutes);
app.use("/api/v1/doctors", doctorRoutes);
app.use("/api/v1/appointments", appointmentRoutes);

app.get("/", (req, res) => {
  res.json({
    message: "MediSlot Backend is running successfully!"
  });
});

const PORT = process.env.PORT || 5001;

const startServer = async () => {
  await connectDB();

  app.listen(PORT, () => {
    console.log(`MediSlot server running on port ${PORT}`);
  });
};

startServer();
