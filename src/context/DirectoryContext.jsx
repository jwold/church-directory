import { createContext, useContext, useState, useEffect } from "react";
import { sampleFamilies } from "../data/sampleData";

const DirectoryContext = createContext(null);

const SESSION_KEY = "church_dir_auth";
const APP_PASSWORD = import.meta.env.VITE_APP_PASSWORD || "grace2024";

export function DirectoryProvider({ children }) {
  const [families, setFamilies] = useState(sampleFamilies);
  const [isAuthenticated, setIsAuthenticated] = useState(false);

  useEffect(() => {
    const stored = sessionStorage.getItem(SESSION_KEY);
    if (stored === "true") setIsAuthenticated(true);
  }, []);

  function login(password) {
    if (password === APP_PASSWORD) {
      sessionStorage.setItem(SESSION_KEY, "true");
      setIsAuthenticated(true);
      return true;
    }
    return false;
  }

  function logout() {
    sessionStorage.removeItem(SESSION_KEY);
    setIsAuthenticated(false);
  }

  function importFamilies(newFamilies) {
    setFamilies(newFamilies);
  }

  return (
    <DirectoryContext.Provider value={{ families, isAuthenticated, login, logout, importFamilies }}>
      {children}
    </DirectoryContext.Provider>
  );
}

export function useDirectory() {
  return useContext(DirectoryContext);
}
