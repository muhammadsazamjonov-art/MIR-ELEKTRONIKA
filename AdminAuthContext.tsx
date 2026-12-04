"use client";

import React, { createContext, useContext, useState, useEffect } from "react";
import { AdminUser } from "@/lib/types";

interface AdminAuthContextType {
  isAdminAuthenticated: boolean;
  currentAdmin: AdminUser | null;
  adminToken: string | null;
  loginWithCode: (code: string, username?: string) => Promise<{ success: boolean; message: string }>;
  logoutAdmin: () => void;
  isAuthModalOpen: boolean;
  setIsAuthModalOpen: (open: boolean) => void;
}

const AdminAuthContext = createContext<AdminAuthContextType | undefined>(undefined);

export function AdminAuthProvider({ children }: { children: React.ReactNode }) {
  const [isAdminAuthenticated, setIsAdminAuthenticated] = useState(false);
  const [currentAdmin, setCurrentAdmin] = useState<AdminUser | null>(null);
  const [adminToken, setAdminToken] = useState<string | null>(null);
  const [isAuthModalOpen, setIsAuthModalOpen] = useState(false);
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    try {
      const savedToken = localStorage.getItem("roboshop_admin_token");
      const savedAdmin = localStorage.getItem("roboshop_admin_user");
      if (savedToken && savedAdmin) {
        setAdminToken(savedToken);
        setCurrentAdmin(JSON.parse(savedAdmin));
        setIsAdminAuthenticated(true);
      }
    } catch (e) {
      console.error("Error restoring admin auth:", e);
    } finally {
      setIsLoaded(true);
    }
  }, []);

  const loginWithCode = async (code: string, username?: string) => {
    try {
      const res = await fetch("/api/admin/auth", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ code: code.trim(), username: username?.trim() }),
      });

      const data = await res.json();
      if (data.success) {
        setIsAdminAuthenticated(true);
        setCurrentAdmin(data.admin);
        setAdminToken(data.token);
        localStorage.setItem("roboshop_admin_token", data.token);
        localStorage.setItem("roboshop_admin_user", JSON.stringify(data.admin));
        return { success: true, message: data.message };
      } else {
        return { success: false, message: data.message || "Noto'g'ri admin kodi!" };
      }
    } catch {
      return { success: false, message: "Tarmoq yoki tizim xatosi" };
    }
  };

  const logoutAdmin = () => {
    setIsAdminAuthenticated(false);
    setCurrentAdmin(null);
    setAdminToken(null);
    localStorage.removeItem("roboshop_admin_token");
    localStorage.removeItem("roboshop_admin_user");
  };

  return (
    <AdminAuthContext.Provider
      value={{
        isAdminAuthenticated: isLoaded ? isAdminAuthenticated : false,
        currentAdmin,
        adminToken,
        loginWithCode,
        logoutAdmin,
        isAuthModalOpen,
        setIsAuthModalOpen,
      }}
    >
      {children}
    </AdminAuthContext.Provider>
  );
}

export function useAdminAuth() {
  const context = useContext(AdminAuthContext);
  if (!context) {
    throw new Error("useAdminAuth must be used within an AdminAuthProvider");
  }
  return context;
}
