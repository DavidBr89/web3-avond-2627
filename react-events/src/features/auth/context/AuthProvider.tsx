import { type PropsWithChildren } from "react";
import { AuthContext } from "./AuthContext";
import { useVerifyRequest } from "../hooks/useVerifyRequest";
import { useLoginMutation } from "../hooks/useLoginMutation";
import { useRegisterMutation } from "../hooks/useRegisterMutation";
import { useLogoutMutation } from "../hooks/useLogoutMutation";

const AuthProvider = (props: PropsWithChildren) => {
  const { data, isPending, isError } = useVerifyRequest();
  const loginMutation = useLoginMutation();
  const registerMutation = useRegisterMutation();
  const logoutMutation = useLogoutMutation();

  return (
    <AuthContext.Provider
      value={{
        user: data,
        isPending,
        isError,
        loginMutation,
        registerMutation,
        logoutMutation,
      }}>
      {props.children}
    </AuthContext.Provider>
  );
};

export default AuthProvider;
