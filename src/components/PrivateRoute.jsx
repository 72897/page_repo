import React from "react";
import { Navigate, useLocation } from "react-router-dom";
import { useAuth } from "../AuthContext";

const PrivateRoute = ({ children }) => {
  const { user } = useAuth();
  const location = useLocation();
  // Remember the page, so the user gets there after logging in
  return user ? children : <Navigate to="/login" replace state={{ from: location.pathname }} />;
};

export default PrivateRoute;
