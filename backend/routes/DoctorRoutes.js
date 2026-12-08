
const express = require("express");
const NodeCache = require("node-cache");
const Doctor = require("../models/Doctor");
const { authGuard, authorize } = require("../middleware/authMiddleware");

const router = express.Router();

// Cache expires after 60 seconds
const doctorCache = new NodeCache({ stdTTL: 60 });

// Get all available doctors
router.get("/", authGuard, async (req, res) => {
  try {
    const cachedDoctors = doctorCache.get("doctors");

    if (cachedDoctors) {
      res.set("X-Cache", "HIT");
      return res.json({ doctors: cachedDoctors });
    }

    const doctors = await Doctor.find({ available: true });

    doctorCache.set("doctors", doctors);

    res.set("X-Cache", "MISS");
    res.json({ doctors });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Update doctor availability
router.patch("/:id", authGuard, authorize("doctor"), async (req, res) => {
  try {
    if (typeof req.body.available !== "boolean") {
      return res.status(400).json({
        message: "Availability must be true or false"
      });
    }

    const doctor = await Doctor.findOneAndUpdate(
      { _id: req.params.id, user: req.user.id },
      { available: req.body.available },
      { new: true, runValidators: true }
    );

    if (!doctor) {
      return res.status(404).json({ message: "Doctor not found" });
    }

    // Clear cache after updating availability
    doctorCache.del("doctors");

    res.json({ message: "Doctor updated", doctor });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

module.exports = router;
