import { Navigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import LandingPage from "../pages/public/LandingPage";

const RootRedirect = () => {
  const { user } = useAuth();

  // NEW USER → show landing page
  if (!user) {
    return <LandingPage />;
  }

  // OLD USER → redirect by role
  if (user.role === "DONOR") {
    return <Navigate to="/donor/dashboard" replace />;
  }

  if (user.role === "REQUESTER") {
    return <Navigate to="/requester/dashboard" replace />;
  }

  if (user.role === "ADMIN") {
    return <Navigate to="/admin/dashboard" replace />;
  }

  return <Navigate to="/login" replace />;
};

export default RootRedirect;
