import { Navigate, Outlet } from "react-router-dom";
import { UseAuth } from "../context/AuthContext";
import Students from "../pages/admin/Students.jsx";
import Teachers from "../pages/admin/Teachers.jsx";
import Reports from "../pages/admin/Reports.jsx";
import CourseList from "../pages/admin/CourseList.jsx";

export function ProtectedRoute({ allowed_roles = [] }) {
  const { is_logged_in, user } = UseAuth();

  /* User not logged in */
  if (!is_logged_in) {
    return <Navigate to="/login" replace />;
  }

  /* Role-based protection */
  if (
    allowed_roles.length > 0 &&
    !allowed_roles.includes(user?.role)
  ) {
    return <Navigate to="/dashboard" replace />;
  }

  return <Outlet />;
}

export function PublicRoute() {
  const { is_logged_in, user } = UseAuth();

  if (!is_logged_in) {
    return <Outlet />;
  }

  /* Redirect logged-in users based on role */
  return <Navigate to="/dashboard" replace />;
}

export function GetStudents() {
  const { user } = UseAuth();

  if (user.role === "admin" || user.role === "teacher") {
    return <Students />
  }

  return null;
}

export function GetTeachers() {
  const { user } = UseAuth();

  if (user.role === "admin") {
    return <Teachers />
  }
}

export function GetReports() {
  const { user } = UseAuth();

  if (user.role === "admin") {
    return <Reports />
  }

  return null;
}

export function GetCourseList() {
  return <CourseList />
}
