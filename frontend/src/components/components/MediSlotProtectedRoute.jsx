import { Navigate } from "react-router-dom";
import { useMediSlotAuth } from "../../context/MediSlotAuthContext";

export default function MediSlotProtectedRoute({ children, requiredRole }) {
  const { token, role } = useMediSlotAuth();

  if (!token) return <Navigate to="/" replace />;

  if (requiredRole && role !== requiredRole) {
    return <Navigate to="/my-appointments" replace />;
  }

  return children;
}
