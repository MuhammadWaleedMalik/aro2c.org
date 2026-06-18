// src/app/products/payments-network/page.tsx
"use client";
import React from "react";
import Link from "next/link";
import { FaCreditCard, FaCheck, FaArrowRight } from "react-icons/fa";

export default function PaymentsNetworkPage() {
  const features = [
    "Unified merchant processing for ACH, wire, and card payments",
    "Automatic routing of digital virtual cards without manual keying",
    "Configurable fee steering to optimize interchange costs",
    "PCI-compliant tokenized transactions for buyer card protection",
    "Integrated remittance capture across all payment types",
    "Real-time payment status tracking and reconciliation",
  ];
  return (
    <div className="w-full min-h-screen bg-white">
      <section className="bg-gradient-to-br from-slate-50 via-indigo-50/20 to-white py-20 px-4 border-b border-slate-100">
        <div className="max-w-5xl mx-auto text-center">
          <div className="w-16 h-16 rounded-2xl bg-purple-100 flex items-center justify-center text-2xl text-purple-600 mx-auto mb-6"><FaCreditCard /></div>
          <span className="text-xs font-black uppercase tracking-widest text-brand-purple block mb-3">Product</span>
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-slate-800 tracking-tight mb-4">Payments Network</h1>
          <p className="text-base text-slate-500 font-semibold max-w-2xl mx-auto leading-relaxed">Simplify B2B collections with touchless transactions. Accept every payment type with optimized processing fees.</p>
          <div className="flex items-center justify-center gap-4 mt-8">
            <Link href="/contact" className="bg-brand-purple hover:bg-brand-purple-hover text-white text-sm font-extrabold rounded-full px-8 py-3.5 shadow-lg transition-all flex items-center gap-2">Request Demo <FaArrowRight className="text-xs" /></Link>
            <Link href="/pricing" className="border border-slate-300 text-slate-700 text-sm font-extrabold rounded-full px-8 py-3.5 hover:bg-slate-50 transition-all">View Pricing</Link>
          </div>
        </div>
      </section>
      <section className="py-16 px-4"><div className="max-w-4xl mx-auto"><h2 className="text-2xl font-extrabold text-slate-800 mb-8 text-center">Key Capabilities</h2><div className="grid grid-cols-1 md:grid-cols-2 gap-4">{features.map((f, i) => (<div key={i} className="flex items-start gap-3 bg-slate-50 border border-slate-200/60 rounded-xl p-4 hover:shadow-md transition-all"><div className="w-5 h-5 rounded-full bg-brand-purple/10 flex items-center justify-center mt-0.5 flex-shrink-0"><FaCheck className="text-brand-purple text-[8px]" /></div><span className="text-sm font-semibold text-slate-700">{f}</span></div>))}</div></div></section>
      <section className="py-16 px-4 bg-slate-50 border-t border-slate-100"><div className="max-w-4xl mx-auto grid grid-cols-1 sm:grid-cols-3 gap-6 text-center"><div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm"><span className="block text-3xl font-black text-slate-800">0 Min</span><span className="text-xs font-bold text-slate-400 uppercase tracking-wide">Touchless Card Processing</span></div><div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm"><span className="block text-3xl font-black text-slate-800">-1.8%</span><span className="text-xs font-bold text-slate-400 uppercase tracking-wide">Interchange Cost Savings</span></div><div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm"><span className="block text-3xl font-black text-slate-800">PCI DSS</span><span className="text-xs font-bold text-slate-400 uppercase tracking-wide">Level 1 Certified</span></div></div></section>
      <section className="py-16 px-4 text-center"><h2 className="text-2xl font-extrabold text-slate-800 mb-4">Optimize Your Payment Acceptance</h2><Link href="/signup" className="inline-flex items-center gap-2 bg-brand-purple hover:bg-brand-purple-hover text-white text-sm font-extrabold rounded-full px-8 py-3.5 shadow-lg transition-all">Start Free Trial <FaArrowRight className="text-xs" /></Link></section>
    </div>
  );
}
