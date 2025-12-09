// src/App.jsx
import React from "react";
import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom";
import { useAuth } from "./context/AuthContext";

import Login from "./pages/Login";
import Register from "./pages/Register";
import ClienteHome from "./pages/ClienteHome";
import AdminDashboard from "./pages/AdminDashboard";

import "./styles/global.css";
import "./styles/loading.css";
import "./styles/cliente.css";
import "./styles/admin.css";

const AppContent = () => {
  const { user, isAuthChecked } = useAuth();

  const publicRoutes = ["/login", "/register"];
  const currentPath = window.location.pathname;
  const isPublicRoute = publicRoutes.includes(currentPath);

  // Esperar verificación de auth solo en rutas protegidas
  if (!isAuthChecked && !isPublicRoute) {
    return <div className="loading">Cargando...</div>;
  }

  return (
    <Routes>
      {/* Rutas públicas */}
      <Route path="/login" element={<Login />} />
      <Route path="/register" element={<Register />} />

      {/* Cliente */}
      <Route
        path="/cliente"
        element={
          user?.role === "cliente" ? (
            <ClienteHome />
          ) : (
            <Navigate to="/login" replace />
          )
        }
      />

      {/* Admin */}
      <Route
        path="/admin"
        element={
          user?.role === "admin" ? (
            <AdminDashboard />
          ) : (
            <Navigate to="/login" replace />
          )
        }
      />

      {/* Redirección por defecto */}
      <Route path="/" element={<Navigate to="/login" replace />} />
      <Route path="*" element={<Navigate to="/login" replace />} />
    </Routes>
  );
};

const App = () => (
  <Router>
    <AppContent />
  </Router>
);

export default App;
