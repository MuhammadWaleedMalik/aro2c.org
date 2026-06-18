// src/app/pricing/page.tsx
"use client";

import React, { useState } from "react";
import Link from "next/link";
import { FaCheck, FaTimes, FaRocket, FaStar, FaCrown } from "react-icons/fa";
import { useAuth } from "@/context/AuthContext";

export default function PricingPage() {
  const [annual, setAnnual] = useState(true);
  const { isAuthenticated, user } = useAuth();

  const plans = [
    {
      name: "Basic",
      icon: <FaRocket className="text-blue-500" />,
      monthlyPrice: 499,
      annualPrice: 399,
      desc: "Perfect for small distributors starting their AR diagnostics journey.",
      features: [
        { text: "Standard invoicing (up to 500/mo)", included: true },
        { text: "Basic cash application matching", included: true },
        { text: "Email invoice delivery", included: true },
        { text: "1 ERP connector (QuickBooks/Sage)", included: true },
        { text: "Standard reporting dashboard", included: true },
        { text: "AI Autopilot collections", included: false },
        { text: "Credit management portal", included: false },
        { text: "B2B eCommerce storefront", included: false },
        { text: "Custom ERP API adapters", included: false },
        { text: "Dedicated success manager", included: false },
      ],
      cta: "Start Free Trial",
      popular: false,
    },
    {
      name: "Standard",
      icon: <FaStar className="text-brand-purple" />,
      monthlyPrice: 1299,
      annualPrice: 1049,
      desc: "Ideal for mid-market wholesalers automating collections and credit.",
      features: [
        { text: "Unlimited invoicing", included: true },
        { text: "AI cash application (95% match)", included: true },
        { text: "Multi-channel delivery (Email, Portal, EDI)", included: true },
        { text: "3 ERP connectors", included: true },
        { text: "Advanced analytics dashboard", included: true },
        { text: "AI Autopilot collections", included: true },
        { text: "Credit management portal", included: true },
        { text: "B2B eCommerce storefront", included: false },
        { text: "Custom ERP API adapters", included: false },
        { text: "Dedicated success manager", included: false },
      ],
      cta: "Start Free Trial",
      popular: true,
    },
    {
      name: "Premium",
      icon: <FaCrown className="text-amber-500" />,
      monthlyPrice: 2999,
      annualPrice: 2499,
      desc: "Full autonomous AI suite for enterprise-scale order-to-cash operations.",
      features: [
        { text: "Unlimited invoicing", included: true },
        { text: "AI cash application (99.2% match)", included: true },
        { text: "All delivery channels + AP portals", included: true },
        { text: "Unlimited ERP connectors", included: true },
        { text: "Executive analytics + forecasting", included: true },
        { text: "AI Autopilot collections", included: true },
        { text: "Credit management portal", included: true },
        { text: "B2B eCommerce storefront", included: true },
        { text: "Custom ERP API adapters", included: true },
        { text: "Dedicated success manager", included: true },
      ],
      cta: "Select Premium Plan",
      popular: false,
    },
  ];

  return (
    <div className="w-full min-h-screen bg-slate-50 py-20 px-4 sm:px-6 lg:px-8 relative overflow-hidden">
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[600px] bg-brand-purple/5 rounded-full blur-[120px] pointer-events-none"></div>

      <div className="max-w-7xl mx-auto relative z-10">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-14">
          <span className="text-xs font-black uppercase tracking-widest text-brand-purple mb-2 block">Pricing Plans</span>
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-slate-800 tracking-tight leading-tight">
            Simple, Transparent Pricing
          </h1>
          <p className="text-base text-slate-500 font-semibold mt-4 max-w-xl mx-auto">
            Choose the plan that fits your business. All plans include a 14-day free trial with no credit card required.
          </p>

          {/* Toggle */}
          <div className="flex items-center justify-center gap-3 mt-8">
            <span className={`text-sm font-bold ${!annual ? "text-slate-800" : "text-slate-400"}`}>Monthly</span>
            <button
              onClick={() => setAnnual(!annual)}
              className={`w-14 h-7 rounded-full relative transition-all duration-300 cursor-pointer ${annual ? "bg-brand-purple" : "bg-slate-300"}`}
            >
              <div className={`w-5 h-5 bg-white rounded-full absolute top-1 transition-all duration-300 shadow ${annual ? "left-8" : "left-1"}`}></div>
            </button>
            <span className={`text-sm font-bold ${annual ? "text-slate-800" : "text-slate-400"}`}>
              Annual <span className="text-brand-emerald text-xs font-black ml-1">Save 20%</span>
            </span>
          </div>
        </div>

        {/* Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
          {plans.map((plan, idx) => {
            const isActivePlan = user?.activePackage === plan.name;
            return (
              <div
                key={idx}
                className={`relative bg-white border rounded-3xl p-8 flex flex-col gap-6 transition-all duration-300 hover:shadow-xl ${
                  plan.popular
                    ? "border-brand-purple shadow-2xl scale-[1.02] ring-2 ring-brand-purple/20"
                    : "border-slate-200 shadow-lg hover:-translate-y-1"
                }`}
              >
                {plan.popular && (
                  <div className="absolute -top-3.5 left-1/2 -translate-x-1/2 bg-brand-purple text-white text-[10px] font-black uppercase tracking-widest px-4 py-1 rounded-full shadow">
                    Most Popular
                  </div>
                )}

                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-slate-50 border border-slate-200 flex items-center justify-center text-lg">
                    {plan.icon}
                  </div>
                  <div>
                    <h3 className="text-lg font-extrabold text-slate-800">{plan.name}</h3>
                  </div>
                </div>

                <div>
                  <div className="flex items-baseline gap-1">
                    <span className="text-4xl font-black text-slate-800">${annual ? plan.annualPrice : plan.monthlyPrice}</span>
                    <span className="text-sm font-bold text-slate-400">/month</span>
                  </div>
                  {annual && (
                    <span className="text-xs text-brand-emerald font-bold">Billed annually (${(annual ? plan.annualPrice : plan.monthlyPrice) * 12}/yr)</span>
                  )}
                </div>

                <p className="text-sm text-slate-500 font-semibold leading-relaxed">{plan.desc}</p>

                {/* Dynamic Auth-Dependent CTA */}
                {user?.role === "admin" ? (
                  <Link
                    href="/dashboard"
                    className="w-full text-center py-3.5 rounded-full text-sm font-extrabold bg-slate-800 hover:bg-slate-700 text-white transition-all shadow-md block"
                  >
                    Admin Console Panel
                  </Link>
                ) : isAuthenticated ? (
                  <Link
                    href={isActivePlan ? "#" : `/pricing/checkout?plan=${plan.name}`}
                    className={`w-full text-center py-3.5 rounded-full text-sm font-extrabold transition-all duration-300 shadow block ${
                      isActivePlan 
                        ? "bg-slate-100 text-slate-400 cursor-default border border-slate-200"
                        : plan.popular
                          ? "bg-brand-purple hover:bg-brand-purple-hover text-white"
                          : "bg-slate-100 hover:bg-slate-200 text-slate-800"
                    }`}
                  >
                    {isActivePlan ? "Current Active Plan" : `Select ${plan.name} Plan`}
                  </Link>
                ) : (
                  <Link
                    href={`/signup?plan=${plan.name}`}
                    className={`w-full text-center py-3.5 rounded-full text-sm font-extrabold transition-all duration-300 shadow block ${
                      plan.popular
                        ? "bg-brand-purple hover:bg-brand-purple-hover text-white"
                        : "bg-slate-100 hover:bg-slate-200 text-slate-800"
                    }`}
                  >
                    {plan.cta}
                  </Link>
                )}

                <div className="border-t border-slate-100 pt-5 flex flex-col gap-3">
                  {plan.features.map((feat, fi) => (
                    <div key={fi} className="flex items-center gap-2.5 text-xs">
                      {feat.included ? (
                        <FaCheck className="text-brand-emerald flex-shrink-0" />
                      ) : (
                        <FaTimes className="text-slate-300 flex-shrink-0" />
                      )}
                      <span className={`font-semibold ${feat.included ? "text-slate-700" : "text-slate-400"}`}>
                        {feat.text}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            );
          })}
        </div>

        {/* Bottom FAQ */}
        <div className="mt-16 text-center">
          <p className="text-sm text-slate-500 font-semibold">
            Need a custom enterprise solution?{" "}
            <Link href="/contact" className="text-brand-purple font-extrabold hover:underline">Contact our sales team</Link>
          </p>
        </div>
      </div>
    </div>
  );
}
