
import { lazy, Suspense } from "react";
import { Routes, Route } from "react-router-dom";

import NavBar from "./components/MediSlotNavbar";
import ProtectedRoute from "./components/MediSlotRouteGuard";

import LoginPage from "./pages/MediSlotLogin";
import BookAppointmentPage from "./pages/MediSlotBooking";
import MyAppointmentsPage from "./pages/MediSlotMyBookings";

const DoctorPanel = lazy(() =>
  import("./pages/MediSlotDoctorPanel")
);

function App() {
  return (
    <>
      <NavBar />

      <Routes>
        <Route path="/" element={<LoginPage />} />

        <Route
          path="/book"
          element={
            <ProtectedRoute>
              <BookAppointmentPage />
            </ProtectedRoute>
          }
        />

        <Route
          path="/my-appointments"
          element={
            <ProtectedRoute>
              <MyAppointmentsPage />
            </ProtectedRoute>
          }
        />

        <Route
          path="/doctor"
          element={
            <ProtectedRoute requiredRole="doctor">
              <Suspense fallback={<h2>Loading doctor tools...</h2>}>
                <DoctorPanel />
              </Suspense>
            </ProtectedRoute>
          }
        />
      </Routes>
    </>
  );
}

export default App;
