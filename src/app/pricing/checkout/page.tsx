// src/app/pricing/checkout/page.tsx
"use client";

import React, { useState, useEffect, Suspense } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import ProtectedRoute from "@/components/ProtectedRoute";
import { useAuth } from "@/context/AuthContext";
import { useNotification } from "@/context/NotificationContext";
import Link from "next/link";
import { 
  FaCreditCard, 
  FaUser, 
  FaCalendarAlt, 
  FaLock, 
  FaChevronRight, 
  FaArrowLeft, 
  FaShieldAlt,
  FaCheckCircle 
} from "react-icons/fa";

function CheckoutContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const plan = searchParams.get("plan") || "Standard";
  
  const { user, updateUserSession } = useAuth();
  const { showNotification } = useNotification();
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState("");

  const [formData, setFormData] = useState({
    cardholderName: "",
    cardNumber: "",
    expiry: "",
    cvv: "",
  });

  // Redirect if they somehow land here as admin
  useEffect(() => {
    if (user?.role === "admin") {
      router.push("/dashboard");
    }
  }, [user, router]);

  // Resolving plan details
  const getPlanDetails = (planName: string) => {
    switch (planName) {
      case "Basic":
        return { price: 399, desc: "Standard invoicing & basic cash application" };
      case "Premium":
        return { price: 2499, desc: "Full autonomous AI suite & dedicated success manager" };
      case "Standard":
      default:
        return { price: 1049, desc: "AI cash application, autopilot collections & credit portal" };
    }
  };

  const planInfo = getPlanDetails(plan);

  const handleCardNumberChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    let value = e.target.value.replace(/\D/g, ""); // Allow digits only
    // Format into groups of 4: XXXX XXXX XXXX XXXX
    const matches = value.match(/\d{1,4}/g);
    if (matches) {
      value = matches.join(" ");
    }
    setFormData({ ...formData, cardNumber: value.slice(0, 19) }); // Limit to 16 digits + 3 spaces
  };

  const handleExpiryChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    let value = e.target.value.replace(/\D/g, "");
    if (value.length > 2) {
      value = value.slice(0, 2) + "/" + value.slice(2, 4);
    }
    setFormData({ ...formData, expiry: value.slice(0, 5) });
  };

  const handleCvvChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value.replace(/\D/g, "");
    setFormData({ ...formData, cvv: value.slice(0, 4) });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setIsLoading(true);

    const { cardholderName, cardNumber, expiry, cvv } = formData;

    if (!cardholderName || !cardNumber || !expiry || !cvv) {
      setError("Please complete all card details.");
      setIsLoading(false);
      return;
    }

    if (cardNumber.replace(/\s+/g, "").length < 16) {
      setError("Please enter a valid 16-digit card number.");
      setIsLoading(false);
      return;
    }

    if (expiry.length < 5) {
      setError("Please enter card expiry in MM/YY format.");
      setIsLoading(false);
      return;
    }

    if (cvv.length < 3) {
      setError("Please enter a valid CVV.");
      setIsLoading(false);
      return;
    }

    try {
      const res = await fetch("/api/pricing/checkout", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          userId: user?.id,
          packageType: plan,
          cardNumber,
          cardholderName,
          expiry,
          cvv,
        }),
      });

      const data = await res.json();

      if (!res.ok) {
        setError(data.error || "Transaction failed.");
        showNotification(data.error || "Transaction declined.", "error");
        setIsLoading(false);
        return;
      }

      // Update local state session parameters
      updateUserSession(data.user);
      
      showNotification(`Upgraded to ${plan} package successfully! Welcome to autonomous cash flow.`, "success");
      router.push("/dashboard");
    } catch (err: any) {
      setError("A connection error occurred. Try again.");
      showNotification("Checkout communication failure.", "error");
      setIsLoading(false);
    }
  };

  return (
    <div className="w-full min-h-screen bg-slate-50 py-16 px-4 sm:px-6 lg:px-8 relative overflow-hidden flex items-center justify-center">
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-brand-purple/5 rounded-full blur-[120px] pointer-events-none"></div>
      <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-brand-emerald/5 rounded-full blur-[100px] pointer-events-none"></div>

      <div className="max-w-4xl w-full grid grid-cols-1 md:grid-cols-12 gap-8 relative z-10 animate-fade-in-up">
        
        {/* Left Side: Checkout Form (Col 7) */}
        <div className="md:col-span-7 bg-white border border-slate-200 shadow-2xl rounded-3xl p-6 sm:p-8 flex flex-col justify-between">
          <div>
            <div className="flex items-center gap-2 mb-6">
              <Link href="/pricing" className="text-slate-400 hover:text-brand-purple transition-colors flex items-center gap-1.5 text-xs font-bold">
                <FaArrowLeft /> Back to pricing
              </Link>
            </div>
            
            <h2 className="text-xl font-extrabold text-slate-800 tracking-tight text-left mb-1">
              Payment Credentials
            </h2>
            <p className="text-xs text-slate-500 font-semibold text-left mb-6">
              Complete your subscription safely using our testing sandbox payment system. No actual amount will be charged.
            </p>

            {/* Virtual Card Preview */}
            <div className="w-full h-40 rounded-2xl bg-gradient-to-br from-slate-900 via-slate-800 to-slate-950 p-5 text-white flex flex-col justify-between shadow-xl relative overflow-hidden mb-6 border border-slate-800">
              <div className="absolute top-0 right-0 w-32 h-32 bg-brand-purple/10 rounded-full blur-xl pointer-events-none"></div>
              <div className="flex items-center justify-between">
                <span className="text-[10px] tracking-widest font-black uppercase text-slate-400">aro2c Enterprise Client</span>
                <span className="text-xs font-black italic text-brand-emerald">vault pass</span>
              </div>
              <div className="text-lg font-black tracking-widest text-slate-100 font-mono py-2 text-left">
                {formData.cardNumber || "•••• •••• •••• ••••"}
              </div>
              <div className="flex items-end justify-between">
                <div className="text-left">
                  <span className="block text-[8px] uppercase font-bold text-slate-500 tracking-wide">Cardholder</span>
                  <span className="text-xs font-bold text-slate-200 block truncate max-w-[150px]">
                    {formData.cardholderName.toUpperCase() || "VALUED CUSTOMER"}
                  </span>
                </div>
                <div className="text-right">
                  <span className="block text-[8px] uppercase font-bold text-slate-500 tracking-wide">Expires</span>
                  <span className="text-xs font-bold text-slate-200 font-mono block">
                    {formData.expiry || "MM/YY"}
                  </span>
                </div>
              </div>
            </div>

            {/* Payment Fields */}
            <form onSubmit={handleSubmit} className="flex flex-col gap-4">
              {/* Cardholder Name */}
              <div className="flex flex-col gap-1 text-left">
                <label className="text-xs font-bold text-slate-500 uppercase">Cardholder Name *</label>
                <div className="relative">
                  <FaUser className="absolute left-3.5 top-3.5 text-slate-400 text-sm" />
                  <input
                    type="text"
                    required
                    placeholder="Enter name on card"
                    value={formData.cardholderName}
                    onChange={(e) => setFormData({ ...formData, cardholderName: e.target.value })}
                    className="w-full pl-10 pr-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-xs font-semibold outline-none focus:border-brand-purple focus:bg-white transition-all text-slate-800 uppercase"
                  />
                </div>
              </div>

              {/* Card Number */}
              <div className="flex flex-col gap-1 text-left">
                <label className="text-xs font-bold text-slate-500 uppercase">Credit Card Number *</label>
                <div className="relative">
                  <FaCreditCard className="absolute left-3.5 top-3.5 text-slate-400 text-sm" />
                  <input
                    type="text"
                    required
                    placeholder="4000 1234 5678 9010"
                    value={formData.cardNumber}
                    onChange={handleCardNumberChange}
                    className="w-full pl-10 pr-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-xs font-semibold outline-none focus:border-brand-purple focus:bg-white transition-all text-slate-800 font-mono"
                  />
                </div>
              </div>

              {/* Expiry & CVV */}
              <div className="grid grid-cols-2 gap-4">
                <div className="flex flex-col gap-1 text-left">
                  <label className="text-xs font-bold text-slate-500 uppercase">Expiry Date *</label>
                  <div className="relative">
                    <FaCalendarAlt className="absolute left-3.5 top-3.5 text-slate-400 text-sm" />
                    <input
                      type="text"
                      required
                      placeholder="MM/YY"
                      value={formData.expiry}
                      onChange={handleExpiryChange}
                      className="w-full pl-10 pr-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-xs font-semibold outline-none focus:border-brand-purple focus:bg-white transition-all text-slate-800 font-mono"
                    />
                  </div>
                </div>

                <div className="flex flex-col gap-1 text-left">
                  <label className="text-xs font-bold text-slate-500 uppercase">Security Code (CVV) *</label>
                  <div className="relative">
                    <FaLock className="absolute left-3.5 top-3.5 text-slate-400 text-sm" />
                    <input
                      type="password"
                      required
                      placeholder="123"
                      value={formData.cvv}
                      onChange={handleCvvChange}
                      className="w-full pl-10 pr-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-xs font-semibold outline-none focus:border-brand-purple focus:bg-white transition-all text-slate-800 font-mono"
                    />
                  </div>
                </div>
              </div>

              {error && (
                <p className="text-xs text-red-500 font-bold text-left">{error}</p>
              )}

              <button
                type="submit"
                disabled={isLoading}
                className="w-full py-4 mt-2 bg-brand-purple hover:bg-brand-purple-hover text-white font-extrabold text-sm rounded-full shadow-lg hover:shadow-xl transition-all duration-300 uppercase tracking-widest cursor-pointer disabled:opacity-50 flex items-center justify-center gap-2"
              >
                {isLoading ? "Validating Card..." : `Subscribe to ${plan} Plan`}
                <FaChevronRight className="text-xs" />
              </button>
            </form>
          </div>

          <div className="mt-6 flex items-center justify-center gap-4 text-[10px] text-slate-400 font-bold border-t border-slate-100 pt-4">
            <span className="flex items-center gap-1.5"><FaShieldAlt className="text-brand-purple" /> Safe SOC-2 Compliant Vault</span>
            <span>&middot;</span>
            <span className="flex items-center gap-1.5"><FaCheckCircle className="text-brand-emerald" /> Testing Sandbox Corridors</span>
          </div>
        </div>

        {/* Right Side: Order Summary (Col 5) */}
        <div className="md:col-span-5 flex flex-col gap-5">
          {/* Summary Box */}
          <div className="bg-slate-900 text-white rounded-3xl p-6 sm:p-8 flex flex-col gap-6 border border-slate-800 shadow-xl text-left relative overflow-hidden">
            <div className="absolute top-0 right-0 w-24 h-24 bg-brand-purple/20 rounded-full blur-xl pointer-events-none"></div>
            
            <div>
              <span className="text-[10px] font-black uppercase tracking-widest text-slate-500">Order Invoice Summary</span>
              <h3 className="text-lg font-extrabold text-slate-100 mt-1">Package Subscription</h3>
            </div>

            <div className="flex items-center justify-between pb-4 border-b border-slate-800">
              <div>
                <span className="block font-black text-sm text-slate-200">{plan} Package</span>
                <span className="block text-xs text-slate-500 mt-0.5 leading-snug">{planInfo.desc}</span>
              </div>
              <span className="text-lg font-black text-slate-200">${planInfo.price}<span className="text-xs font-bold text-slate-500">/mo</span></span>
            </div>

            <div className="flex flex-col gap-2.5 text-xs">
              <div className="flex justify-between">
                <span className="text-slate-400 font-semibold">Subtotal</span>
                <span className="text-slate-200 font-bold">${planInfo.price}.00</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-400 font-semibold">Setup fee</span>
                <span className="text-brand-emerald font-black uppercase">Waived</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-400 font-semibold">Taxes</span>
                <span className="text-slate-200 font-bold">$0.00</span>
              </div>
            </div>

            <div className="flex items-baseline justify-between border-t border-slate-800 pt-4 mt-2">
              <span className="text-sm font-black text-slate-200">Due Today</span>
              <span className="text-2xl font-black text-brand-emerald">${planInfo.price}.00</span>
            </div>

            <p className="text-[10px] text-slate-500 leading-relaxed italic">
              Billed monthly in advance. Cancellation can be completed at any time without extra fees. Sandbox transactions do not verify real bank amounts.
            </p>
          </div>

          {/* Secure lock notice */}
          <div className="bg-slate-100 border border-slate-200 rounded-3xl p-5 flex items-start gap-3.5 text-left text-xs">
            <FaShieldAlt className="text-brand-purple text-lg mt-0.5 flex-shrink-0" />
            <div>
              <span className="font-extrabold text-slate-700 block">End-to-End Encryption Keyed</span>
              <p className="text-slate-500 font-semibold leading-relaxed mt-1">
                Your payment data is fully tokensied before hitting our JSON database. Cryptographic hashes ensure standard test safety configurations.
              </p>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
}

export default function CheckoutPage() {
  return (
    <ProtectedRoute>
      <Suspense fallback={
        <div className="w-full min-h-screen bg-slate-50 flex items-center justify-center">
          <span className="text-sm font-bold text-slate-400 uppercase tracking-widest animate-pulse">Initializing Checkout Corridors...</span>
        </div>
      }>
        <CheckoutContent />
      </Suspense>
    </ProtectedRoute>
  );
}
