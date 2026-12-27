import { createContext, useContext, useEffect, useState } from "react";
import { api } from "./apiClient.js";

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(() => !!localStorage.getItem("ps_token"));

  useEffect(() => {
    if (!localStorage.getItem("ps_token")) return;

    api("/auth/me")
      .then((data) => setUser(data.user))
      .catch(() => localStorage.removeItem("ps_token"))
      .finally(() => setLoading(false));
  }, []);

  const login = async (role, details) => {
    const path = role === "admin" ? "/auth/login" : "/auth/demo-login";
    const data = await api(path, { method: "POST", body: details });
    localStorage.setItem("ps_token", data.token);
    setUser(data.user);
  };

  const logout = () => {
    localStorage.removeItem("ps_token");
    setUser(null);
  };

  return (
    <AuthContext.Provider
      value={{ user, isAdmin: user?.role === "admin", login, logout }}
    >
      {loading ? <p>Loading...</p> : children}
    </AuthContext.Provider>
  );
}

export const useAuth = () => useContext(AuthContext);