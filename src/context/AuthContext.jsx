import { createContext, useState } from "react";

export const AuthContext = createContext();

export function AuthProvider({ children }) {
  const [user, setUser] = useState(
    JSON.parse(localStorage.getItem("user"))
  );

  const login = (email, password) => {
    const stored = JSON.parse(localStorage.getItem("user"));

    if (stored?.email === email && stored?.password === password) {
      setUser(stored);
      localStorage.setItem("loggedIn", true);
      return true;
    }
    return false;
  };

  const signup = (data) => {
    localStorage.setItem("user", JSON.stringify(data));
  };

  return (
    <AuthContext.Provider value={{ user, login, signup }}>
      {children}
    </AuthContext.Provider>
  );
}