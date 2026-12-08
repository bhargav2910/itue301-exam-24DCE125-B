const appointmentEvents = require("../events/appointmentEvents");
const express = require("express");
const Appointment = require("../models/Appointment");
const Doctor = require("../models/Doctor");
const { authGuard, authorize } = require("../middleware/authMiddleware");
const validateAppointment = require("../middleware/validateAppointment");

const router = express.Router();

// Book appointment
router.post(
  "/",
  authGuard,
  authorize("patient"),
  validateAppointment,
  async (req, res) => {
    try {
      const { doctorId, date, time } = req.body;

      const doctor = await Doctor.findById(doctorId);

      if (!doctor || !doctor.available) {
        return res.status(404).json({ message: "Doctor unavailable" });
      }

      const existing = await Appointment.findOne({
        doctor: doctorId,
        date,
        time,
        status: { $ne: "cancelled" }
      });

      if (existing) {
        return res.status(409).json({
          message: "This appointment slot is already booked"
        });
      }

      const appointment = await Appointment.create({
        patient: req.user.id,
        doctor: doctorId,
        date,
        time
      });
      appointmentEvents.emit("appointmentBooked", appointment);

      res.status(201).json({
        message: "Appointment booked successfully",
        appointment
      });
    } catch (error) {
      res.status(500).json({ message: error.message });
    }
  }
);

// Get appointments for logged-in user
router.get("/my", authGuard, async (req, res) => {
  try {
    let filter;

    if (req.user.role === "doctor") {
      const doctor = await Doctor.findOne({ user: req.user.id });

      if (!doctor) {
        return res.json({ appointments: [] });
      }

      filter = { doctor: doctor._id };
    } else {
      filter = { patient: req.user.id };
    }

    const appointments = await Appointment.find(filter)
      .populate("patient", "name email")
      .populate("doctor", "name specialization");

    res.json({ appointments });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Cancel appointment
router.patch("/:id/cancel", authGuard, async (req, res) => {
  try {
    const appointment = await Appointment.findOne({
      _id: req.params.id,
      patient: req.user.id,
      status: { $ne: "cancelled" }
    });

    if (!appointment) {
      return res.status(404).json({
        message: "Appointment not found"
      });
    }

    appointment.status = "cancelled";
    await appointment.save();

    res.json({ message: "Appointment cancelled", appointment });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Update appointment status
router.patch(
  "/:id/status",
  authGuard,
  authorize("doctor"),
  async (req, res) => {
    try {
      const { status } = req.body;

      if (!["confirmed", "completed", "cancelled"].includes(status)) {
        return res.status(400).json({ message: "Invalid status" });
      }

      const doctor = await Doctor.findOne({ user: req.user.id });

      if (!doctor) {
        return res.status(404).json({ message: "Doctor profile not found" });
      }

      const appointment = await Appointment.findOneAndUpdate(
        { _id: req.params.id, doctor: doctor._id },
        { status },
        { new: true, runValidators: true }
      );

      if (!appointment) {
        return res.status(404).json({
          message: "Appointment not found"
        });
      }

      res.json({ message: "Status updated", appointment });
    } catch (error) {
      res.status(500).json({ message: error.message });
    }
  }
);

module.exports = router;
