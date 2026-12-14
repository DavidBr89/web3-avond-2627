import { type PropsWithChildren } from "react";
import { Navigate } from "react-router";
import { useAuth } from "../../features/auth/hooks/useAuth";

const ProtectedRoute = (props: PropsWithChildren) => {
  const { isLoggedIn, isPending } = useAuth();

  if (isPending) {
    return <p>Loading.....</p>;
  }

  if (!isLoggedIn) {
    return <Navigate to="/login" />;
  }

  return props.children;
};

export default ProtectedRoute;
