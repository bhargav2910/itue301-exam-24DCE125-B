import { createContext, useContext, useState } from "react";

const MediSlotAuthContext = createContext(null);

export function MediSlotAuthProvider({ children }) {
  const [user, setUser] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem("user")) || null;
    } catch {
      return null;
    }
  });

  const [token, setToken] = useState(() => localStorage.getItem("token"));
  const role = user?.role || null;

  const login = (userData, authToken) => {
    setUser(userData);
    setToken(authToken);
    localStorage.setItem("user", JSON.stringify(userData));
    localStorage.setItem("token", authToken);
  };

  const logout = () => {
    setUser(null);
    setToken(null);
    localStorage.removeItem("user");
    localStorage.removeItem("token");
  };

  return (
    <MediSlotAuthContext.Provider value={{ user, token, role, login, logout }}>
      {children}
    </MediSlotAuthContext.Provider>
  );
}

export function useMediSlotAuth() {
  return useContext(MediSlotAuthContext);
}
