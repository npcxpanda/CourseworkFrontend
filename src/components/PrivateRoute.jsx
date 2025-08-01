import React from "react";
import { Navigate, Outlet } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

const PrivateRoute = () => {
  const { teacher, loading } = useAuth() ;

  if (loading) return <p>Checking login status...</p>;

  return teacher ? <Outlet /> : <Navigate to="/login" replace />;
};

export default PrivateRoute;
