import { createContext, useState } from "react";

export const AuthContext = createContext();

export function AuthProvider({ children }) {
  const [user, setUser] = useState(() => {
    const saved = localStorage.getItem("active_user");
    return saved ? JSON.parse(saved) : null;
  });

  const [registeredUsers, setRegisteredUsers] = useState(() => {
    const saved = localStorage.getItem("registered_users");
    return saved ? JSON.parse(saved) : [];
  });

  const register = (userData) => {
    const newUser = {
      ...userData,
      role: "user",
    };

    const updated = [...registeredUsers, newUser];
    setRegisteredUsers(updated);
    localStorage.setItem("registered_users", JSON.stringify(updated));
  };

  const login = (userData) => {
    setUser(userData);
    localStorage.setItem("active_user", JSON.stringify(userData));
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem("active_user");
  };

  return (
    <AuthContext.Provider
      value={{ user, registeredUsers, register, login, logout }}
    >
      {children}
    </AuthContext.Provider>
  );
}