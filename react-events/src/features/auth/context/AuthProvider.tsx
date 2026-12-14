import { type PropsWithChildren } from "react";
import { AuthContext } from "./AuthContext";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import {
  loginRequest,
  logoutRequest,
  registerRequest,
  verifyRequest,
} from "../api/auth";

const AuthProvider = (props: PropsWithChildren) => {
  const queryClient = useQueryClient();

  const login = useMutation({
    mutationFn: loginRequest,
    onSuccess: (user) => {
      queryClient.setQueryData(["verify"], user);
    },
  });

  const register = useMutation({
    mutationFn: registerRequest,
    onSuccess: (user) => {
      queryClient.setQueryData(["verify"], user);
    },
  });

  const logout = useMutation({
    mutationFn: logoutRequest,
    // onSuccess: () => {
    //   queryClient.invalidateQueries({ queryKey: ["verify"] });
    // },
  });

  const { data, isPending } = useQuery({
    queryKey: ["verify"],
    queryFn: verifyRequest,
    retry: false,
  });

  const user = data ?? null;
  const isLoggedIn = user === null ? false : true;

  return (
    <AuthContext.Provider
      value={{
        user,
        isLoggedIn,
        isPending,
        login,
        register,
        logout,
      }}>
      {props.children}
    </AuthContext.Provider>
  );
};

export default AuthProvider;
