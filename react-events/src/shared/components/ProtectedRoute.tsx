import { type PropsWithChildren } from "react";
import { Navigate } from "react-router";
import { useAuth } from "../../features/auth/hooks/useAuth";

const ProtectedRoute = (props: PropsWithChildren) => {
  const { user, isPending, isError } = useAuth();

  if (isPending) {
    return <p>Laden....</p>;
  }

  if (isError || !user) {
    return <Navigate to="/login" replace={true} />;
  }

  return props.children;
};

export default ProtectedRoute;
