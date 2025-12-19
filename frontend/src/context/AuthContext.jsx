import { createContext, useContext, useState } from "react";
import { loginApi } from "../api/auth.api";

const AuthContext = createContext(null);

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(
    JSON.parse(localStorage.getItem("user")) || null
  );
  const [token, setToken] = useState(localStorage.getItem("token"));

  const login = async (credentials) => {
    const res = await loginApi(credentials);

    const { token, role } = res.data;

    localStorage.setItem("token", token);
    localStorage.setItem("user", JSON.stringify({ role }));

    setToken(token);
    setUser({ role });

    return role; // IMPORTANT
  };

  const logout = () => {
    localStorage.clear();
    setUser(null);
    setToken(null);
  };

  return (
    <AuthContext.Provider value={{ user, token, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);
