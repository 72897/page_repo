import React, { createContext, useContext, useMemo, useState } from "react";
import { createAuth } from "./auth";

const AuthContext = createContext(null);
export const useAuth = () => useContext(AuthContext);

export default function AuthProvider({ children }) {
  const auth = useMemo(() => createAuth(), []);
  const [user, setUser] = useState(() => auth.currentUser());

  const value = {
    user,
    signup: async (form) => setUser(await auth.signup(form)),
    login: async (email, password) => setUser(await auth.login(email, password)),
    logout: () => {
      auth.logout();
      setUser(null);
    },
    updateName: (firstName, lastName) => setUser(auth.updateName(user.email, firstName, lastName)),
    deleteAccount: async (password) => {
      await auth.deleteAccount(user.email, password);
      setUser(null);
    },
    changePassword: (current, next) => auth.changePassword(user.email, current, next),
  };
  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}
