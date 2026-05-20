import { Routes, Route } from "react-router-dom";

import Hero from "./pages/Hero.jsx";
import Login from "./pages/Login.jsx";
import Signup from "./pages/Signup.jsx";

import ReplaceRouter from "./routes/ReplaceRouter.jsx";

import {
  PublicRoute, ProtectedRoute,
  GetStudents, GetTeachers, GetReports, GetCourseList
}
from "./routes/Routes.jsx";

import Settings from "./pages/Settings.jsx";

import "./index.css";

export default function App() {
  return (
    <Routes>

      {/* Public */}
      <Route element={<PublicRoute />}>
        <Route path="/" element={<Hero />} />
        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<Signup />} />
      </Route>

      {/* Authenticated only */}
      <Route element={<ProtectedRoute />}>
        <Route path="/dashboard" element={<ReplaceRouter />} />
        <Route path="/students" element={<GetStudents />} />
        <Route path="/courses" element={<GetCourseList />} />
        <Route path="/teachers" element={<GetTeachers />} />
        <Route path="/reports" element={<GetReports />} />
        <Route path="/settings" element={<Settings />} />
      </Route>

    </Routes>
  );
}
