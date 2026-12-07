import { useState, type PropsWithChildren } from "react";
import { AuthContext } from "./AuthContext";
import type { User } from "../types/auth";

const AuthProvider = (props: PropsWithChildren) => {
  const [user, setUser] = useState<User | null>(null);
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  const login = async () => {};

  const register = async () => {};

  return (
    <AuthContext.Provider value={{ user, isLoggedIn, login, register }}>
      {props.children}
    </AuthContext.Provider>
  );
};

export default AuthProvider;
