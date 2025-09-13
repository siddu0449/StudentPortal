import { useState } from "react";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import './output.css'
import CoursesManagement from "./components/CoursesManagement/CoursesManagement";
import StudentList from "./components/StudentList/StudentList";
import Signup from "./components/Signup/Signup";
import Dashboard from "./components/Dashboard/Dashboard";
import AdminDashboard from "./components/AdminDashboard/AdminDashboard";
import Layout from "./components/Layout/Layout";
import StudentProfile from "./components/StudentProfile/StudentProfile";  // import the profile component

function App() {
  // Basic user state - replace with real auth later
  const [user, setUser] = useState(null);

  // Dummy login function for demo - replace with real login logic
  const handleLogin = (userData) => setUser(userData);
  const handleLogout = () => setUser(null);

  return (
    <BrowserRouter>
      <Routes>
        {/* Public route */}
        <Route path="/" element={<Signup onLogin={handleLogin} />} />

        {/* Routes wrapped inside Layout */}
        <Route element={<Layout user={user} onLogout={handleLogout} />}>
          {/* Protected Student Dashboard route */}
          <Route
            path="/dashboard"
            element={
              user && user.role === "student" ? (
                <Dashboard />
              ) : (
                <Navigate to="/" replace />
              )
            }
          />

          {/* Protected Student Profile route */}
          <Route
            path="/profile"
            element={
              user && user.role === "student" ? (
                <StudentProfile
                  user={user}
                  onSave={(updatedProfile) => {
                    console.log("Save profile", updatedProfile);
                    // TODO: Add API call here to update profile
                  }}
                />
              ) : (
                <Navigate to="/" replace />
              )
            }
          />

          {/* Protected Admin Dashboard route */}
          <Route
            path="/admin"
            element={
              user && user.role === "admin" ? (
                <AdminDashboard />
              ) : (
                <Navigate to="/" replace />
              )
            }
          />
          <Route
  path="/admin/students"
  element={
    user && user.role === "admin" ? (
      <StudentList />
    ) : (
      <Navigate to="/" replace />
    )
  }
/>
<Route
  path="/admin/courses"
  element={
    user && user.role === "admin" ? (
      <CoursesManagement />
    ) : (
      <Navigate to="/" replace />
    )
  }
/>
        </Route>

        {/* Redirect unknown routes to Signup */}
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
