import { useEffect } from "react";
import { useNavigate } from "react-router-dom";

import { useAuth } from "../context/AuthContext";

const PublicRoute = ({ children }) => {
  const navigate = useNavigate();
  const { isAuthenticated, loading } = useAuth();


  if (loading) {
    return <div className="status-shell">Loading...</div>;
  }

  if (isAuthenticated) {
    return <div className="status-shell">Redirecting to your dashboard...</div>;
  }

  return children;
};

export default PublicRoute;
