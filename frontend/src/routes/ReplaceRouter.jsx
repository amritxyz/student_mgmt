import { Navigate } from "react-router-dom";
import { UseAuth } from "../context/AuthContext";

import AdminDashboard from "../pages/admin/AdminDashboard.jsx";
import StudentDashboard from "../pages/Dashboard.jsx";
import TeacherDashboard from "../pages/Dashboard.jsx";

export default function DashboardRouter() {
  const { user } = UseAuth();

  switch (user?.role) {

    case "admin":
      return <AdminDashboard />;

    case "teacher":
      return <TeacherDashboard />;

    case "student":
      return <StudentDashboard />;

    default:
      return <Navigate to="/login" replace />;
  }
}
