import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";

// Route Guards
import AdminRoutes from "./routes/AdminRoutes";
import UserRoutes from "./routes/UserRoutes";
import AgentRoutes from "./routes/AgentRoutes";

// Auth Pages
import Login from "./pages/Auth/Login";
import ForgotPassword from "./pages/Auth/ForgotPassword";
import ResetPassword from "./pages/Auth/ResetPassword";

// Admin Layout + Dashboard
import AdminLayout from "./pages/Admin/AdminLayout";
import AdminDashboard from "./pages/Admin/Dashboard";

// Setup Pages
import AddUser from "./pages/setups/AddUser";
import BusinessTypeSetup from "./pages/setups/BusinessTypeSetup";
import ClassSetup from "./pages/setups/ClassSetup";
import FileStatusSetup from "./pages/setups/FileStatusSetup";
import TMFormsSetup from "./pages/setups/TMFormsSetup";
import AgentRegistration from "./pages/setups/AgentRegistration";
import CustomerRegistration from "./pages/setups/CustomerRegistration";   // ✅ NEW IMPORT

// User & Agent Dashboards
import UserDashboard from "./pages/User/Dashboard";
import AgentDashboard from "./pages/Agent/Dashboard";

function App() {
  return (
    <Router>
      <Routes>

        {/* =====================
             PUBLIC ROUTES
        ===================== */}
        <Route path="/" element={<Login />} />
        <Route path="/login" element={<Login />} />
        <Route path="/forgot-password" element={<ForgotPassword />} />
        <Route path="/reset-password/:token" element={<ResetPassword />} />

        {/* =====================
             ADMIN ROUTES
        ===================== */}
        <Route element={<AdminRoutes />}>
          <Route path="/admin" element={<AdminLayout />}>

            <Route path="dashboard" element={<AdminDashboard />} />
            <Route path="add-user" element={<AddUser />} />
            <Route path="business-type" element={<BusinessTypeSetup />} />
            <Route path="class" element={<ClassSetup />} />
            <Route path="file-status" element={<FileStatusSetup />} />
            <Route path="tm-forms" element={<TMFormsSetup />} />
            <Route path="agent-registration" element={<AgentRegistration />} />

            {/* ✅ NEW CUSTOMER REGISTRATION ROUTE */}
            <Route
              path="customer-registration"
              element={<CustomerRegistration />}
            />

          </Route>
        </Route>

        {/* =====================
             USER ROUTES
        ===================== */}
        <Route element={<UserRoutes />}>
          <Route path="/user/dashboard" element={<UserDashboard />} />
        </Route>

        {/* =====================
             AGENT ROUTES
        ===================== */}
        <Route element={<AgentRoutes />}>
          <Route path="/agent/dashboard" element={<AgentDashboard />} />
        </Route>

        {/* =====================
             FALLBACK ROUTE
        ===================== */}
        <Route path="*" element={<Login />} />

      </Routes>
    </Router>
  );
}

export default App;
