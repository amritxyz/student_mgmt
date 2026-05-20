import { Navigate, Outlet } from "react-router-dom";
import { UseAuth } from "../context/AuthContext";

export function AdminRoute() {
  const { is_logged_in, user } = UseAuth();

  if (!is_logged_in) {
    return <Navigate to="/login" replace />;
  }

  if (user?.role !== "admin") {
    return <Navigate to="/dashboard" replace />;
  }

  return <Outlet />;
}
