// src/app/about/page.tsx
import React from "react";
import Link from "next/link";
import { FaArrowRight } from "react-icons/fa";

export default function AboutPage() {
  return (
    <div className="w-full min-h-screen bg-white">
      <section className="bg-gradient-to-br from-slate-50 via-indigo-50/20 to-white py-20 px-4 border-b border-slate-100">
        <div className="max-w-4xl mx-auto text-center">
          <span className="text-xs font-black uppercase tracking-widest text-brand-purple block mb-3">Company</span>
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-slate-800 tracking-tight mb-4">About aro2c</h1>
          <p className="text-base text-slate-500 font-semibold max-w-2xl mx-auto leading-relaxed">
            We are on a mission to eliminate the friction in B2B financial transactions. Our AI-powered order-to-cash platform helps thousands of businesses accelerate cash flow and reduce manual work.
          </p>
        </div>
      </section>
      <section className="py-16 px-4">
        <div className="max-w-4xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-10">
          <div>
            <h2 className="text-2xl font-extrabold text-slate-800 mb-4">Our Mission</h2>
            <p className="text-sm text-slate-600 leading-relaxed font-medium mb-4">aro2c was founded with a singular vision: to transform the way businesses manage their accounts receivable. We believe that by leveraging artificial intelligence and modern cloud infrastructure, every company can achieve faster payments, lower DSO, and healthier cash flow.</p>
            <p className="text-sm text-slate-600 leading-relaxed font-medium">Our platform processes over $150 billion in B2B transactions annually, serving enterprises across manufacturing, wholesale distribution, technology, and logistics sectors.</p>
          </div>
          <div>
            <h2 className="text-2xl font-extrabold text-slate-800 mb-4">Our Values</h2>
            <ul className="flex flex-col gap-3">
              <li className="bg-slate-50 p-4 rounded-xl border border-slate-200/60"><span className="font-extrabold text-slate-800 block text-sm">Innovation First</span><span className="text-xs text-slate-500 font-semibold">We continuously push the boundaries of what AI can do for financial operations.</span></li>
              <li className="bg-slate-50 p-4 rounded-xl border border-slate-200/60"><span className="font-extrabold text-slate-800 block text-sm">Customer Obsession</span><span className="text-xs text-slate-500 font-semibold">Every feature we build starts with understanding our customers pain points.</span></li>
              <li className="bg-slate-50 p-4 rounded-xl border border-slate-200/60"><span className="font-extrabold text-slate-800 block text-sm">Trust & Security</span><span className="text-xs text-slate-500 font-semibold">SOC-2 Type II certified. We treat your financial data with the highest care.</span></li>
            </ul>
          </div>
        </div>
      </section>
      <section className="py-16 px-4 bg-slate-50 border-t border-slate-100 text-center">
        <h2 className="text-2xl font-extrabold text-slate-800 mb-4">Want to Join Our Team?</h2>
        <div className="flex items-center justify-center gap-4">
          <Link href="/careers" className="bg-brand-purple hover:bg-brand-purple-hover text-white text-sm font-extrabold rounded-full px-8 py-3.5 shadow-lg transition-all flex items-center gap-2">View Open Positions <FaArrowRight className="text-xs" /></Link>
          <Link href="/contact" className="border border-slate-300 text-slate-700 text-sm font-extrabold rounded-full px-8 py-3.5 hover:bg-slate-50 transition-all">Contact Us</Link>
        </div>
      </section>
    </div>
  );
}
