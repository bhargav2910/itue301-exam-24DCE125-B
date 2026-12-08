
const validateAppointment = (req, res, next) => {
  const { doctorId, date, time } = req.body;

  if (!doctorId || !date || !time) {
    return res.status(400).json({
      message: "Doctor, date and time are required"
    });
  }

  const selectedDate = new Date(date);

  if (Number.isNaN(selectedDate.getTime())) {
    return res.status(400).json({
      message: "Invalid appointment date"
    });
  }

  if (selectedDate < new Date(new Date().toDateString())) {
    return res.status(400).json({
      message: "Appointment date cannot be in the past"
    });
  }

  next();
};

module.exports = validateAppointment;
