// src/App.jsx
import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";

import AdminRoutes from "./routes/AdminRoutes";
import UserRoutes from "./routes/UserRoutes";
import AgentRoutes from "./routes/AgentRoutes";

// Pages
import Login from "./pages/Auth/Login";
import ForgotPassword from "./pages/Auth/ForgotPassword";
import ResetPassword from "./pages/Auth/ResetPassword"; // ✅ NEW IMPORT

import AdminDashboard from "./pages/Admin/Dashboard";
import UserDashboard from "./pages/User/Dashboard";
import AgentDashboard from "./pages/Agent/Dashboard";

function App() {
  return (
    <Router>
      <Routes>
        {/* ✅ PUBLIC ROUTES */}
        <Route path="/" element={<Login />} />
        <Route path="/login" element={<Login />} />

        {/* ✅ FORGOT PASSWORD */}
        <Route path="/forgot-password" element={<ForgotPassword />} />

        {/* ✅ RESET PASSWORD WITH TOKEN */}
        <Route path="/reset-password/:token" element={<ResetPassword />} />

        {/* 🔐 ADMIN PROTECTED */}
        <Route element={<AdminRoutes />}>
          <Route path="/admin/dashboard" element={<AdminDashboard />} />
        </Route>

        {/* 🔐 USER PROTECTED */}
        <Route element={<UserRoutes />}>
          <Route path="/user/dashboard" element={<UserDashboard />} />
        </Route>

        {/* 🔐 AGENT PROTECTED */}
        <Route element={<AgentRoutes />}>
          <Route path="/agent/dashboard" element={<AgentDashboard />} />
        </Route>

        {/* ✅ FALLBACK */}
        <Route path="*" element={<Login />} />
      </Routes>
    </Router>
  );
}

export default App;
