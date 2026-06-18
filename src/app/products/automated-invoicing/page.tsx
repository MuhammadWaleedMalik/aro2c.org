// src/app/products/automated-invoicing/page.tsx
"use client";
import React from "react";
import Link from "next/link";
import { FaFileInvoiceDollar, FaCheck, FaArrowRight } from "react-icons/fa";

export default function AutomatedInvoicingPage() {
  const features = [
    "Multi-channel invoice delivery: Email, AP portals, EDI, paper mail",
    "Direct API bridges to 260+ AP customer accounting portals",
    "Interactive PDF invoices with embedded instant-pay buttons",
    "Dynamic audit trails showing delivery, open, and payment timestamps",
    "Automatic format conversion to match customer portal requirements",
    "Batch processing with scheduled delivery windows",
  ];
  return (
    <div className="w-full min-h-screen bg-white">
      <section className="bg-gradient-to-br from-slate-50 via-indigo-50/20 to-white py-20 px-4 border-b border-slate-100">
        <div className="max-w-5xl mx-auto text-center">
          <div className="w-16 h-16 rounded-2xl bg-blue-100 flex items-center justify-center text-2xl text-blue-600 mx-auto mb-6"><FaFileInvoiceDollar /></div>
          <span className="text-xs font-black uppercase tracking-widest text-brand-purple block mb-3">Product</span>
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-slate-800 tracking-tight mb-4">Automated Invoicing</h1>
          <p className="text-base text-slate-500 font-semibold max-w-2xl mx-auto leading-relaxed">Digitize and deliver multi-channel invoices instantly. Ensure every invoice reaches the right system in the right format.</p>
          <div className="flex items-center justify-center gap-4 mt-8">
            <Link href="/contact" className="bg-brand-purple hover:bg-brand-purple-hover text-white text-sm font-extrabold rounded-full px-8 py-3.5 shadow-lg transition-all flex items-center gap-2">Request Demo <FaArrowRight className="text-xs" /></Link>
            <Link href="/pricing" className="border border-slate-300 text-slate-700 text-sm font-extrabold rounded-full px-8 py-3.5 hover:bg-slate-50 transition-all">View Pricing</Link>
          </div>
        </div>
      </section>
      <section className="py-16 px-4"><div className="max-w-4xl mx-auto"><h2 className="text-2xl font-extrabold text-slate-800 mb-8 text-center">Key Capabilities</h2><div className="grid grid-cols-1 md:grid-cols-2 gap-4">{features.map((f, i) => (<div key={i} className="flex items-start gap-3 bg-slate-50 border border-slate-200/60 rounded-xl p-4 hover:shadow-md transition-all"><div className="w-5 h-5 rounded-full bg-brand-purple/10 flex items-center justify-center mt-0.5 flex-shrink-0"><FaCheck className="text-brand-purple text-[8px]" /></div><span className="text-sm font-semibold text-slate-700">{f}</span></div>))}</div></div></section>
      <section className="py-16 px-4 bg-slate-50 border-t border-slate-100"><div className="max-w-4xl mx-auto grid grid-cols-1 sm:grid-cols-3 gap-6 text-center"><div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm"><span className="block text-3xl font-black text-slate-800">6 Days</span><span className="text-xs font-bold text-slate-400 uppercase tracking-wide">DSO Reduction</span></div><div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm"><span className="block text-3xl font-black text-slate-800">100%</span><span className="text-xs font-bold text-slate-400 uppercase tracking-wide">E-invoice Adoption</span></div><div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm"><span className="block text-3xl font-black text-slate-800">260+</span><span className="text-xs font-bold text-slate-400 uppercase tracking-wide">AP Portal Connectors</span></div></div></section>
      <section className="py-16 px-4 text-center"><h2 className="text-2xl font-extrabold text-slate-800 mb-4">Automate Your Invoice Delivery</h2><Link href="/signup" className="inline-flex items-center gap-2 bg-brand-purple hover:bg-brand-purple-hover text-white text-sm font-extrabold rounded-full px-8 py-3.5 shadow-lg transition-all">Start Free Trial <FaArrowRight className="text-xs" /></Link></section>
    </div>
  );
}
