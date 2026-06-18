// src/context/AuthContext.tsx
"use client";

import React, { createContext, useContext, useState, useEffect } from "react";
import { useNotification } from "@/context/NotificationContext";

export interface User {
  id: string;
  email: string;
  name: string;
  fullName: string;
  description: string;
  experience: number;
  age: number;
  role: string; // "admin" | "user"
  activePackage?: string; // "Basic" | "Standard" | "Premium"
  packageStatus?: "active" | "suspended";
  cardDetails?: {
    cardNumber: string;
    cardholderName: string;
    expiry: string;
  };
}

interface AuthContextType {
  user: User | null;
  isAuthenticated: boolean;
  login: (email: string, password: string) => Promise<{ success: boolean; error?: string }>;
  signup: (userData: Omit<User, "id" | "role"> & { password: string }) => Promise<{ success: boolean; error?: string }>;
  updateUserSession: (updatedUser: User) => void;
  logout: () => void;
  isLoading: boolean;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const { showNotification } = useNotification();

  // Load session from localStorage on initialization
  useEffect(() => {
    const savedUser = localStorage.getItem("aro2c_user");
    if (savedUser) {
      try {
        setUser(JSON.parse(savedUser));
      } catch (e) {
        localStorage.removeItem("aro2c_user");
      }
    }
    setIsLoading(false);
  }, []);

  const login = async (email: string, password: string): Promise<{ success: boolean; error?: string }> => {
    setIsLoading(true);
    try {
      const res = await fetch("/api/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password }),
      });

      const data = await res.json();

      if (!res.ok) {
        setIsLoading(false);
        showNotification(data.error || "Authentication failed.", "error");
        return { success: false, error: data.error };
      }

      setUser(data.user);
      localStorage.setItem("aro2c_user", JSON.stringify(data.user));
      setIsLoading(false);
      showNotification(`Logged in successfully! Welcome back, ${data.user.name}.`, "success");
      return { success: true };
    } catch (err: any) {
      setIsLoading(false);
      showNotification("A network error occurred. Please try again.", "error");
      return { success: false, error: err.message };
    }
  };

  const signup = async (userData: Omit<User, "id" | "role"> & { password: string }): Promise<{ success: boolean; error?: string }> => {
    setIsLoading(true);
    try {
      const res = await fetch("/api/auth/signup", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(userData),
      });

      const data = await res.json();

      if (!res.ok) {
        setIsLoading(false);
        showNotification(data.error || "Registration failed.", "error");
        return { success: false, error: data.error };
      }

      setUser(data.user);
      localStorage.setItem("aro2c_user", JSON.stringify(data.user));
      setIsLoading(false);
      showNotification("Account created successfully! Welcome to aro2c.", "success");
      return { success: true };
    } catch (err: any) {
      setIsLoading(false);
      showNotification("A network error occurred. Please check your connection.", "error");
      return { success: false, error: err.message };
    }
  };

  const updateUserSession = (updatedUser: User) => {
    setUser(updatedUser);
    localStorage.setItem("aro2c_user", JSON.stringify(updatedUser));
  };

  const logout = async () => {
    setIsLoading(true);
    try {
      await fetch("/api/auth/logout", { method: "POST" });
    } catch (e) {
      console.warn("Logout endpoint fetch failed", e);
    }
    setUser(null);
    localStorage.removeItem("aro2c_user");
    setIsLoading(false);
    showNotification("Logged out successfully. See you soon!", "success");
  };

  const isAuthenticated = !!user;

  return (
    <AuthContext.Provider value={{ user, isAuthenticated, login, signup, updateUserSession, logout, isLoading }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error("useAuth must be used within an AuthProvider");
  }
  return context;
}
