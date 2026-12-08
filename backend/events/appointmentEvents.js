
const EventEmitter = require("events");

const appointmentEvents = new EventEmitter();

appointmentEvents.on("appointmentBooked", (appointment) => {
  setImmediate(() => {
    console.log(
      `Reminder event triggered for appointment: ${appointment._id}`
    );
  });
});

module.exports = appointmentEvents;
