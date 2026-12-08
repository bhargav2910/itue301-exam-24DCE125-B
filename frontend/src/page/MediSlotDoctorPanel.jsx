
import { useEffect, useState } from "react";
import api from "../services/MediSlotAPI";

function MediSlotDoctorPanel() {
  const [appointments, setAppointments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [message, setMessage] = useState("");

  const fetchAppointments = async () => {
    try {
      const response = await api.get("/appointments/my");
      setAppointments(response.data.appointments || []);
    } catch (error) {
      setMessage("Unable to load appointments.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchAppointments();
  }, []);

  const updateStatus = async (id, status) => {
    try {
      await api.patch(`/appointments/${id}/status`, { status });
      setMessage("Appointment status updated.");
      fetchAppointments();
    } catch (error) {
      setMessage(
        error.response?.data?.message || "Unable to update status."
      );
    }
  };

  if (loading) return <h2>Loading doctor panel...</h2>;

  return (
    <div className="appointments-container">
      <h1>Doctor Panel</h1>

      {message && <p>{message}</p>}

      {appointments.length === 0 ? (
        <p>No appointments available.</p>
      ) : (
        <div className="appointments-list">
          {appointments.map((appointment) => (
            <div className="appointment-card" key={appointment._id}>
              <h3>Patient: {appointment.patient?.name || "Patient"}</h3>
              <p>Date: {appointment.date}</p>
              <p>Time: {appointment.time}</p>
              <p>Status: {appointment.status}</p>

              <button
                onClick={() =>
                  updateStatus(appointment._id, "confirmed")
                }
              >
                Confirm
              </button>

              <button
                onClick={() =>
                  updateStatus(appointment._id, "completed")
                }
              >
                Complete
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default MediSlotDoctorPanel;
