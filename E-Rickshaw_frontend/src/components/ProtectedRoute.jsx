import { Navigate } from "react-router-dom";
import { useAuth } from "../auth/auth.context";

const ProtectedRoute = ({ children }) => {
  const { user, loading } = useAuth();

  // ⏳ Wait until auth state is restored
  if (loading) {
    return <p>Loading...</p>;
  }

  if (!user) {
    return <Navigate to="/login" replace />;
  }

  return children;
};

export default ProtectedRoute;
