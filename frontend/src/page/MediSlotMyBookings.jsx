
import { useEffect, useState } from "react";
import api from "../services/MediSlotAPI";

function MediSlotMyBookings() {
  const [appointments, setAppointments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [message, setMessage] = useState("");

  const fetchAppointments = async () => {
    try {
      const response = await api.get("/appointments/my");
      setAppointments(response.data.appointments || []);
    } catch (error) {
      setMessage(
        error.response?.data?.message || "Unable to load appointments."
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchAppointments();
  }, []);

  const cancelAppointment = async (id) => {
    try {
      await api.patch(`/appointments/${id}/cancel`);
      setMessage("Appointment cancelled successfully.");
      fetchAppointments();
    } catch (error) {
      setMessage(
        error.response?.data?.message || "Unable to cancel appointment."
      );
    }
  };

  if (loading) return <h2>Loading appointments...</h2>;

  return (
    <div className="appointments-container">
      <h1>My Appointments</h1>

      {message && <p>{message}</p>}

      {appointments.length === 0 ? (
        <p>No appointments found.</p>
      ) : (
        <div className="appointments-list">
          {appointments.map((appointment) => (
            <div className="appointment-card" key={appointment._id}>
              <h3>
                {appointment.doctor?.name || "Doctor"}
              </h3>

              <p>
                Specialization:{" "}
                {appointment.doctor?.specialization || "N/A"}
              </p>

              <p>Date: {appointment.date}</p>
              <p>Time: {appointment.time}</p>
              <p>Status: {appointment.status}</p>

              {appointment.status === "booked" && (
                <button
                  onClick={() => cancelAppointment(appointment._id)}
                >
                  Cancel Appointment
                </button>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default MediSlotMyBookings;
