// src/app/login/page.tsx
"use client";

import React, { useState, Suspense } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { useAuth } from "@/context/AuthContext";
import { FaEnvelope, FaBuilding, FaUser, FaChevronRight, FaExclamationTriangle, FaLock } from "react-icons/fa";

function LoginContent() {
  const { login, isAuthenticated, isLoading } = useAuth();
  const router = useRouter();
  const searchParams = useSearchParams();
  const unauthorized = searchParams.get("message") === "unauthorized";
  const [formData, setFormData] = useState({ email: "", password: "" });
  const [error, setError] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    if (formData.email && formData.password) {
      const res = await login(formData.email, formData.password);
      if (res.success) {
        router.push("/dashboard");
      } else {
        setError(res.error || "Authentication failed.");
      }
    }
  };

  if (isAuthenticated) {
    router.push("/dashboard");
    return null;
  }

  return (
    <div className="w-full min-h-screen bg-slate-50 py-20 px-4 sm:px-6 lg:px-8 relative overflow-hidden flex items-center justify-center">
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-brand-purple/5 rounded-full blur-[120px] pointer-events-none"></div>
      <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-brand-emerald/5 rounded-full blur-[100px] pointer-events-none"></div>

      <div className="max-w-md w-full bg-white border border-slate-200 shadow-2xl rounded-3xl p-8 relative z-10 animate-fade-in-up">
        <div className="flex flex-col items-center gap-2 mb-8">
          <Link href="/" className="flex items-center gap-2 group">
            <div className="w-8 h-8 rounded border-2 border-brand-emerald flex items-center justify-center transform rotate-45 bg-brand-emerald/5">
              <div className="w-3.5 h-3.5 border-t border-l border-brand-emerald"></div>
            </div>
            <span className="text-2xl font-extrabold tracking-tight text-slate-800 flex items-center">
              aro2c<span className="w-1.5 h-1.5 bg-brand-emerald rounded-full ml-0.5"></span>
            </span>
          </Link>
          <span className="text-xs font-bold text-slate-400 uppercase tracking-widest mt-1">Financial Portal Login</span>
        </div>

        {unauthorized && (
          <div className="mb-5 p-3 bg-amber-50 border border-amber-200 rounded-xl flex items-center gap-2 text-xs font-bold text-amber-700">
            <FaExclamationTriangle /> Please sign in to access this page.
          </div>
        )}

        <form onSubmit={handleSubmit} className="flex flex-col gap-5">
          <div className="flex flex-col gap-1 text-left">
            <label className="text-xs font-bold text-slate-500 uppercase">Registered Email</label>
            <div className="relative">
              <FaEnvelope className="absolute left-3.5 top-3.5 text-slate-400 text-sm" />
              <input
                type="email"
                required
                placeholder="analyst@enterprise.com"
                value={formData.email}
                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                className="w-full pl-10 pr-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-sm font-semibold outline-none focus:border-brand-purple focus:bg-white transition-all text-slate-800"
              />
            </div>
          </div>

          <div className="flex flex-col gap-1 text-left">
            <label className="text-xs font-bold text-slate-500 uppercase">Password</label>
            <div className="relative">
              <FaLock className="absolute left-3.5 top-3.5 text-slate-400 text-sm" />
              <input
                type="password"
                required
                placeholder="••••••••"
                value={formData.password}
                onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                className="w-full pl-10 pr-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-sm font-semibold outline-none focus:border-brand-purple focus:bg-white transition-all text-slate-800"
              />
            </div>
          </div>

          {error && (
            <p className="text-xs text-red-500 font-bold text-left">{error}</p>
          )}

          <button
            type="submit"
            disabled={isLoading}
            className="w-full py-3.5 mt-2 bg-brand-purple hover:bg-brand-purple-hover text-white font-extrabold text-xs rounded-full shadow-lg hover:shadow-xl transition-all duration-300 uppercase tracking-widest cursor-pointer disabled:opacity-50 flex items-center justify-center gap-2"
          >
            {isLoading ? "Authenticating..." : "Access Portal Hub"}
            <FaChevronRight className="text-[10px]" />
          </button>
        </form>

        <div className="mt-6 text-center">
          <p className="text-xs text-slate-500 font-semibold">
            New to aro2c?{" "}
            <Link href="/signup" className="text-brand-purple font-extrabold hover:underline">
              Create Free Account
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}

export default function LoginPage() {
  return (
    <Suspense
      fallback={
        <div className="w-full min-h-screen flex items-center justify-center bg-slate-50">
          <div className="flex flex-col items-center gap-4 animate-pulse">
            <div className="w-14 h-14 rounded-full bg-brand-purple/10 flex items-center justify-center text-brand-purple text-xl">
              <FaLock />
            </div>
            <span className="text-sm font-bold text-slate-400 uppercase tracking-widest">Loading Portal...</span>
          </div>
        </div>
      }
    >
      <LoginContent />
    </Suspense>
  );
}
