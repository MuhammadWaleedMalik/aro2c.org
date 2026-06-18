// src/context/NotificationContext.tsx
"use client";

import React, { createContext, useContext, useState, useCallback } from "react";
import { FaCheckCircle, FaExclamationCircle, FaInfoCircle, FaExclamationTriangle, FaTimes } from "react-icons/fa";

export type NotificationType = "success" | "error" | "info" | "warning";

export interface Toast {
  id: string;
  message: string;
  type: NotificationType;
  duration?: number;
}

interface NotificationContextType {
  showNotification: (message: string, type: NotificationType, duration?: number) => void;
}

const NotificationContext = createContext<NotificationContextType | undefined>(undefined);

export function NotificationProvider({ children }: { children: React.ReactNode }) {
  const [toasts, setToasts] = useState<Toast[]>([]);

  const removeNotification = useCallback((id: string) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  }, []);

  const showNotification = useCallback(
    (message: string, type: NotificationType, duration = 4000) => {
      const id = "toast-" + Math.random().toString(36).substring(2, 9);
      const newToast: Toast = { id, message, type, duration };
      
      setToasts((prev) => [...prev, newToast]);

      // Remove after duration
      setTimeout(() => {
        removeNotification(id);
      }, duration);
    },
    [removeNotification]
  );

  // Helper to resolve styles & icons
  const getToastConfig = (type: NotificationType) => {
    switch (type) {
      case "success":
        return {
          icon: <FaCheckCircle className="text-emerald-500 text-lg flex-shrink-0" />,
          borderColor: "border-emerald-500/30",
          bgColor: "bg-emerald-50/90 backdrop-blur-md",
          textColor: "text-emerald-900",
          progressColor: "bg-emerald-500",
        };
      case "error":
        return {
          icon: <FaExclamationCircle className="text-rose-500 text-lg flex-shrink-0" />,
          borderColor: "border-rose-500/30",
          bgColor: "bg-rose-50/90 backdrop-blur-md",
          textColor: "text-rose-900",
          progressColor: "bg-rose-500",
        };
      case "warning":
        return {
          icon: <FaExclamationTriangle className="text-amber-500 text-lg flex-shrink-0" />,
          borderColor: "border-amber-500/30",
          bgColor: "bg-amber-50/90 backdrop-blur-md",
          textColor: "text-amber-900",
          progressColor: "bg-amber-500",
        };
      case "info":
      default:
        return {
          icon: <FaInfoCircle className="text-indigo-500 text-lg flex-shrink-0" />,
          borderColor: "border-indigo-500/30",
          bgColor: "bg-indigo-50/90 backdrop-blur-md",
          textColor: "text-indigo-900",
          progressColor: "bg-indigo-500",
        };
    }
  };

  return (
    <NotificationContext.Provider value={{ showNotification }}>
      {children}

      {/* Floating Notifications Drawer */}
      <div className="fixed bottom-6 right-6 z-[9999] flex flex-col gap-3.5 max-w-sm w-full pointer-events-none">
        {toasts.map((toast) => {
          const config = getToastConfig(toast.type);
          return (
            <div
              key={toast.id}
              className={`pointer-events-auto w-full border ${config.borderColor} ${config.bgColor} shadow-2xl rounded-2xl p-4 flex gap-3 relative overflow-hidden transition-all duration-500 select-none animate-fade-in-up`}
              role="alert"
            >
              {/* Icon */}
              {config.icon}

              {/* Message */}
              <div className="flex-grow flex flex-col gap-0.5 text-left">
                <span className="text-[10px] font-black uppercase tracking-wider text-slate-400">
                  {toast.type} notification
                </span>
                <p className={`text-xs font-semibold leading-relaxed ${config.textColor}`}>
                  {toast.message}
                </p>
              </div>

              {/* Close Button */}
              <button
                onClick={() => removeNotification(toast.id)}
                className="text-slate-400 hover:text-slate-600 transition-colors p-0.5 self-start cursor-pointer"
              >
                <FaTimes className="text-xs" />
              </button>

              {/* Custom CSS Progress Indicator countdown */}
              <div className="absolute bottom-0 left-0 w-full h-[3px] bg-slate-200/40">
                <div
                  className={`h-full ${config.progressColor}`}
                  style={{
                    animationName: "shrink",
                    animationDuration: `${toast.duration || 4000}ms`,
                    animationTimingFunction: "linear",
                    animationFillMode: "forwards",
                  }}
                ></div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Tiny CSS injection for the progress animation */}
      <style jsx global>{`
        @keyframes shrink {
          from {
            width: 100%;
          }
          to {
            width: 0%;
          }
        }
        @keyframes fadeInUp {
          from {
            opacity: 0;
            transform: translateY(12px) scale(0.95);
          }
          to {
            opacity: 1;
            transform: translateY(0) scale(1);
          }
        }
        .animate-fade-in-up {
          animation: fadeInUp 0.35s cubic-bezier(0.16, 1, 0.3, 1) forwards;
        }
      `}</style>
    </NotificationContext.Provider>
  );
}

export function useNotification() {
  const context = useContext(NotificationContext);
  if (context === undefined) {
    throw new Error("useNotification must be used within a NotificationProvider");
  }
  return context;
}
