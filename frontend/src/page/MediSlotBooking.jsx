import { useEffect, useState } from "react";
import api from "../services/MediSlotAPI";

export default function MediSlotBooking() {
  const [doctors, setDoctors] = useState([]);
  const [doctorId, setDoctorId] = useState("");
  const [date, setDate] = useState("");
  const [time, setTime] = useState("");
  const [message, setMessage] = useState("");

  useEffect(() => {
    api.get("/doctors")
      .then((res) => setDoctors(res.data.doctors || []))
      .catch(() => setMessage("Unable to load doctors. Backend connection required."));
  }, []);

  const bookAppointment = async (e) => {
    e.preventDefault();
    try {
      await api.post("/appointments", { doctorId, date, time });
      setMessage("Appointment booked successfully!");
    } catch (error) {
      setMessage(error.response?.data?.message || "Booking failed.");
    }
  };

  return (
    <div className="page-container">
      <h1>Book an Appointment</h1>
      <form onSubmit={bookAppointment}>
        <label>Select Doctor</label>
        <select value={doctorId} onChange={(e) => setDoctorId(e.target.value)} required>
          <option value="">Choose a doctor</option>
          {doctors.map((doctor) => (
            <option key={doctor._id} value={doctor._id}>
              {doctor.name} - {doctor.specialization}
            </option>
          ))}
        </select>

        <label>Date</label>
        <input type="date" value={date} min={new Date().toISOString().split("T")[0]} onChange={(e) => setDate(e.target.value)} required />

        <label>Time</label>
        <input type="time" value={time} onChange={(e) => setTime(e.target.value)} required />

        <button type="submit">Book Appointment</button>
      </form>
      {message && <p>{message}</p>}
    </div>
  );
}
