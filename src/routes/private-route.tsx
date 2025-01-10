import { Navigate, useLocation } from "react-router-dom";
import { useSelector } from "react-redux";
import { RootState } from "../redux/store";
import React from "react";

interface PrivateRouteProps {
  children: React.ReactNode;
  requiredRole?: string;
}

const PrivateRoute: React.FC<PrivateRouteProps> = ({
  children,
  requiredRole = "admin",
}) => {
  const user = useSelector((state: RootState) => state.auth.user);
  const location = useLocation();

  if (!user || user.role !== requiredRole) {
    return <Navigate to="/404" state={{ from: location }} replace />;
  }

  return <>{children}</>;
};

export default PrivateRoute;
