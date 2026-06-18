// src/app/signup/page.tsx
"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useAuth } from "@/context/AuthContext";
import { 
  FaUser, 
  FaEnvelope, 
  FaLock, 
  FaChevronRight, 
  FaCheckCircle, 
  FaAddressCard, 
  FaHourglassHalf, 
  FaBriefcase, 
  FaAlignLeft 
} from "react-icons/fa";

export default function SignupPage() {
  const { signup, isAuthenticated, isLoading } = useAuth();
  const router = useRouter();
  const [formData, setFormData] = useState({
    name: "",
    fullName: "",
    email: "",
    password: "",
    description: "",
    experience: "",
    age: "",
  });
  const [error, setError] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");

    if (
      !formData.name ||
      !formData.fullName ||
      !formData.email ||
      !formData.password ||
      !formData.age ||
      !formData.experience
    ) {
      setError("Please fill out all required fields.");
      return;
    }

    const ageNum = Number(formData.age);
    const expNum = Number(formData.experience);

    if (isNaN(ageNum) || ageNum <= 0) {
      setError("Please enter a valid age.");
      return;
    }

    if (isNaN(expNum) || expNum < 0) {
      setError("Please enter valid years of experience.");
      return;
    }

    const res = await signup({
      name: formData.name,
      fullName: formData.fullName,
      email: formData.email,
      password: formData.password,
      description: formData.description,
      experience: expNum,
      age: ageNum,
    });

    if (res.success) {
      router.push("/dashboard");
    } else {
      setError(res.error || "Failed to create account.");
    }
  };

  if (isAuthenticated) {
    router.push("/dashboard");
    return null;
  }

  return (
    <div className="w-full min-h-screen bg-slate-50 py-16 px-4 sm:px-6 lg:px-8 relative overflow-hidden flex items-center justify-center">
      <div className="absolute top-0 left-0 w-[500px] h-[500px] bg-brand-emerald/5 rounded-full blur-[120px] pointer-events-none"></div>
      <div className="absolute bottom-0 right-0 w-[400px] h-[400px] bg-brand-purple/5 rounded-full blur-[100px] pointer-events-none"></div>

      <div className="max-w-xl w-full bg-white border border-slate-200 shadow-2xl rounded-3xl p-8 relative z-10 animate-fade-in-up">
        <div className="flex flex-col items-center gap-2 mb-6">
          <Link href="/" className="flex items-center gap-2 group">
            <div className="w-8 h-8 rounded border-2 border-brand-emerald flex items-center justify-center transform rotate-45 bg-brand-emerald/5">
              <div className="w-3.5 h-3.5 border-t border-l border-brand-emerald"></div>
            </div>
            <span className="text-2xl font-extrabold tracking-tight text-slate-800 flex items-center">
              aro2c<span className="w-1.5 h-1.5 bg-brand-emerald rounded-full ml-0.5"></span>
            </span>
          </Link>
          <span className="text-xs font-bold text-slate-400 uppercase tracking-widest mt-1">Create Your Account</span>
        </div>

        <form onSubmit={handleSubmit} className="flex flex-col gap-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {/* Username */}
            <div className="flex flex-col gap-1 text-left">
              <label className="text-xs font-bold text-slate-500 uppercase">Username *</label>
              <div className="relative">
                <FaUser className="absolute left-3.5 top-3 text-slate-400 text-sm" />
                <input
                  type="text"
                  required
                  placeholder="johndoe"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  className="w-full pl-10 pr-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs font-semibold outline-none focus:border-brand-purple focus:bg-white transition-all text-slate-800"
                />
              </div>
            </div>

            {/* Full Name */}
            <div className="flex flex-col gap-1 text-left">
              <label className="text-xs font-bold text-slate-500 uppercase">Full Name *</label>
              <div className="relative">
                <FaAddressCard className="absolute left-3.5 top-3 text-slate-400 text-sm" />
                <input
                  type="text"
                  required
                  placeholder="John Doe"
                  value={formData.fullName}
                  onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
                  className="w-full pl-10 pr-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs font-semibold outline-none focus:border-brand-purple focus:bg-white transition-all text-slate-800"
                />
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {/* Email */}
            <div className="flex flex-col gap-1 text-left">
              <label className="text-xs font-bold text-slate-500 uppercase">Business Email *</label>
              <div className="relative">
                <FaEnvelope className="absolute left-3.5 top-3 text-slate-400 text-sm" />
                <input
                  type="email"
                  required
                  placeholder="name@company.com"
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  className="w-full pl-10 pr-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs font-semibold outline-none focus:border-brand-purple focus:bg-white transition-all text-slate-800"
                />
              </div>
            </div>

            {/* Password */}
            <div className="flex flex-col gap-1 text-left">
              <label className="text-xs font-bold text-slate-500 uppercase">Password *</label>
              <div className="relative">
                <FaLock className="absolute left-3.5 top-3 text-slate-400 text-sm" />
                <input
                  type="password"
                  required
                  placeholder="••••••••"
                  value={formData.password}
                  onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                  className="w-full pl-10 pr-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs font-semibold outline-none focus:border-brand-purple focus:bg-white transition-all text-slate-800"
                />
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {/* Age */}
            <div className="flex flex-col gap-1 text-left">
              <label className="text-xs font-bold text-slate-500 uppercase">Age *</label>
              <div className="relative">
                <FaHourglassHalf className="absolute left-3.5 top-3 text-slate-400 text-sm" />
                <input
                  type="number"
                  required
                  placeholder="28"
                  value={formData.age}
                  onChange={(e) => setFormData({ ...formData, age: e.target.value })}
                  className="w-full pl-10 pr-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs font-semibold outline-none focus:border-brand-purple focus:bg-white transition-all text-slate-800"
                />
              </div>
            </div>

            {/* Experience */}
            <div className="flex flex-col gap-1 text-left">
              <label className="text-xs font-bold text-slate-500 uppercase">Experience (Years) *</label>
              <div className="relative">
                <FaBriefcase className="absolute left-3.5 top-3 text-slate-400 text-sm" />
                <input
                  type="number"
                  required
                  placeholder="5"
                  value={formData.experience}
                  onChange={(e) => setFormData({ ...formData, experience: e.target.value })}
                  className="w-full pl-10 pr-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs font-semibold outline-none focus:border-brand-purple focus:bg-white transition-all text-slate-800"
                />
              </div>
            </div>
          </div>

          {/* Description */}
          <div className="flex flex-col gap-1 text-left">
            <label className="text-xs font-bold text-slate-500 uppercase">Corporate Profile / Description</label>
            <div className="relative">
              <FaAlignLeft className="absolute left-3.5 top-3 text-slate-400 text-sm pointer-events-none" />
              <textarea
                placeholder="Briefly describe your company's accounts receivable automation requirements..."
                value={formData.description}
                rows={2}
                onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                className="w-full pl-10 pr-4 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs font-semibold outline-none focus:border-brand-purple focus:bg-white transition-all text-slate-800 resize-none"
              />
            </div>
          </div>

          {error && (
            <p className="text-xs text-red-500 font-bold text-left">{error}</p>
          )}

          <button
            type="submit"
            disabled={isLoading}
            className="w-full py-3 mt-2 bg-brand-purple hover:bg-brand-purple-hover text-white font-extrabold text-xs rounded-full shadow-lg hover:shadow-xl transition-all duration-300 uppercase tracking-widest cursor-pointer disabled:opacity-50 flex items-center justify-center gap-2"
          >
            {isLoading ? "Creating Account..." : "Create Free Account"}
            <FaChevronRight className="text-[10px]" />
          </button>
        </form>

        <div className="mt-4 text-center">
          <p className="text-xs text-slate-500 font-semibold">
            Already have an account?{" "}
            <Link href="/login" className="text-brand-purple font-extrabold hover:underline">
              Sign In
            </Link>
          </p>
        </div>

        <div className="mt-4 flex flex-col gap-1.5 text-[9px] text-slate-400 font-semibold text-left">
          <div className="flex items-center gap-1.5"><FaCheckCircle className="text-brand-emerald" /> No credit card required to sign up</div>
          <div className="flex items-center gap-1.5"><FaCheckCircle className="text-brand-emerald" /> SOC-2 Type II secure financial vault architecture</div>
        </div>
      </div>
    </div>
  );
}
