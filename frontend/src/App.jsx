import { lazy, Suspense } from "react";
import { Routes, Route } from "react-router-dom";

import NavBar from "./components/components/MediSlotNavbar";
import ProtectedRoute from "./components/components/MediSlotProtectedRoute";

import LoginPage from "./page/MediSlotLogin";
import BookingPage from "./page/MediSlotBooking";
import MyAppointmentsPage from "./page/MediSlotMyBookings";

const DoctorPanel = lazy(() => import("./page/MediSlotDoctorPanel"));

function App() {
  return (
    <>
      <NavBar />
      <Routes>
        <Route path="/" element={<LoginPage />} />

        <Route path="/book" element={
          <ProtectedRoute>
            <BookingPage />
          </ProtectedRoute>
        } />

        <Route path="/my-appointments" element={
          <ProtectedRoute>
            <MyAppointmentsPage />
          </ProtectedRoute>
        } />

        <Route path="/doctor" element={
          <ProtectedRoute requiredRole="doctor">
            <Suspense fallback={<h2>Loading Doctor Panel...</h2>}>
              <DoctorPanel />
            </Suspense>
          </ProtectedRoute>
        } />

        <Route path="*" element={<h2>Page Not Found</h2>} />
      </Routes>
    </>
  );
}

export default App;
