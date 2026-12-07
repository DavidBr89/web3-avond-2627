import { useState, type PropsWithChildren } from "react";
import { AuthContext } from "./AuthContext";
import { useMutation } from "@tanstack/react-query";
import { loginRequest, registerRequest } from "../api/auth";
import type { User } from "../types/auth";

const AuthProvider = (props: PropsWithChildren) => {
  const [user, setUser] = useState<User | null>(null);
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  const login = useMutation({
    mutationFn: loginRequest,
  });

  const register = useMutation({ mutationFn: registerRequest });

  return (
    <AuthContext.Provider value={{ user, isLoggedIn, login, register }}>
      {props.children}
    </AuthContext.Provider>
  );
};

export default AuthProvider;
