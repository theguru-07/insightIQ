import { Routes, Route, Navigate, Outlet } from "react-router-dom";
import { useContext } from "react";

import { AuthContext } from "../context/AuthContext";

// Layout
import Navbar from "../components/layout/Navbar";
import Sidebar from "../components/layout/Sidebar";

// Pages
import Login from "../pages/auth/Login";
import Register from "../pages/auth/Register";

import Dashboard from "../pages/dashboard/Dashboard";
import Overview from "../pages/dashboard/Overview";
import Metrics from "../pages/dashboard/Metrics";

import CompetitorList from "../pages/competitors/CompetitorList";
import CompetitorDetails from "../pages/competitors/CompetitorDetails";
import Compare from "../pages/competitors/Compare";

import Reports from "../pages/reports/Reports";

/* ---------------- Protected Route Wrapper ---------------- */

const ProtectedRoute = () => {
  const { isAuthenticated } = useContext(AuthContext);

  return isAuthenticated ? <Outlet /> : <Navigate to="/login" replace />;
};

/* ---------------- App Layout ---------------- */

const AppLayout = () => {
  return (
    <div className="flex min-h-screen bg-gray-100">
      <Sidebar />
      <div className="flex-1">
        <Navbar />
        <main className="p-4">
          <Outlet />
        </main>
      </div>
    </div>
  );
};

/* ---------------- Routes ---------------- */

const AppRoutes = () => {
  return (
    <Routes>

      {/* Public Routes */}
      <Route path="/login" element={<Login />} />
      <Route path="/register" element={<Register />} />

      {/* Protected Routes */}
      <Route element={<ProtectedRoute />}>
        <Route element={<AppLayout />}>

          <Route path="/" element={<Navigate to="/dashboard" replace />} />

          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/dashboard/overview" element={<Overview />} />
          <Route path="/dashboard/metrics" element={<Metrics />} />

          <Route path="/competitors" element={<CompetitorList />} />
          <Route path="/competitors/:id" element={<CompetitorDetails />} />
          <Route path="/competitors/compare" element={<Compare />} />

          <Route path="/reports" element={<Reports />} />

        </Route>
      </Route>

      {/* Fallback */}
      <Route path="*" element={<Navigate to="/dashboard" replace />} />

    </Routes>
  );
};

export default AppRoutes;
