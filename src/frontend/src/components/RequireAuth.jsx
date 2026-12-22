import { Navigate, Outlet } from "react-router";
import { useAuth } from "../context/AuthContext";

export const RequireAuth = () => {
  const { token } = useAuth();
  return token ? <Outlet /> : <Navigate to="/customers" replace />;
};
