// src/components/home/CTA.tsx
"use client";

import React, { useState } from "react";
import Link from "next/link";
import { FaCalculator, FaArrowRight, FaMagic } from "react-icons/fa";

export default function CTA() {
  const [revenue, setRevenue] = useState(50); // Millions
  const [calculatedSavings, setCalculatedSavings] = useState(140000); // Default for 50M

  const handleRevenueChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = Number(e.target.value);
    setRevenue(value);
    // Rough simulated formula: DSO reduction + labor hours saved = ~$2800 per Million
    const savings = value * 2800;
    setCalculatedSavings(savings);
  };

  return (
    <section className="w-full py-20 bg-brand-purple text-white relative overflow-hidden" id="partners">
      {/* Decorative Grids & Glow */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(255,255,255,0.05)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.05)_1px,transparent_1px)] bg-[size:3rem_3rem] pointer-events-none"></div>
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-white/10 rounded-full blur-[120px] pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Left Block: Messaging (Col 6) */}
          <div className="lg:col-span-6 flex flex-col gap-6 text-left">
            <div className="inline-flex items-center gap-2 bg-white/10 border border-white/20 rounded-full px-4 py-1.5 w-fit">
              <FaMagic className="text-brand-emerald animate-pulse text-xs" />
              <span className="text-xs font-black tracking-widest uppercase">FREE ROE ESTIMATOR</span>
            </div>

            <h2 className="text-3xl sm:text-4xl md:text-5xl font-black tracking-tight leading-[1.1] text-white">
              Ready to Accelerate Your Capital Flows?
            </h2>

            <p className="text-base text-indigo-100 font-medium leading-relaxed max-w-xl">
              Calculate your corporate savings in real-time or request an custom invoice matching audit. Learn how aro2c can streamline your credit limits, B2B shops, and Collections.
            </p>

            <div className="flex flex-col sm:flex-row items-center gap-4 mt-2">
              <Link 
                href="/contact"
                className="w-full sm:w-auto text-center bg-brand-emerald hover:bg-brand-emerald-hover text-slate-950 text-sm font-extrabold rounded-full px-8 py-4 shadow-xl hover:-translate-y-0.5 transition-all duration-300 flex items-center justify-center gap-2"
              >
                Schedule Custom Demo
                <FaArrowRight className="text-xs" />
              </Link>
              
              <Link 
                href="/contact"
                className="w-full sm:w-auto text-center border border-white/40 hover:border-white hover:bg-white/5 text-white text-sm font-extrabold rounded-full px-8 py-4 transition-all duration-300"
              >
                Download Platform Datasheet
              </Link>
            </div>

          </div>

          {/* Right Block: ROI Calculator Widget (Col 6) */}
          <div className="lg:col-span-6">
            <div className="bg-slate-950/70 border border-white/10 backdrop-blur-md rounded-3xl p-6 sm:p-8 shadow-2xl flex flex-col gap-6">
              
              <div className="flex items-center gap-2.5 pb-4 border-b border-white/10">
                <FaCalculator className="text-brand-emerald text-lg" />
                <span className="text-xs font-extrabold uppercase tracking-widest text-slate-300">Annual Savings Calculator</span>
              </div>

              {/* Slider Input */}
              <div className="flex flex-col gap-3">
                <div className="flex justify-between items-center text-xs font-bold">
                  <span className="text-slate-400">Your Annual Business Revenue:</span>
                  <span className="text-white text-base font-extrabold">${revenue} Million</span>
                </div>
                
                <input 
                  type="range" 
                  min="5" 
                  max="500" 
                  step="5" 
                  value={revenue} 
                  onChange={handleRevenueChange}
                  className="w-full h-2 bg-slate-800 rounded-lg appearance-none cursor-pointer accent-brand-emerald"
                />
                
                <div className="flex justify-between text-[10px] text-slate-500 font-extrabold">
                  <span>$5M</span>
                  <span>$250M</span>
                  <span>$500M</span>
                </div>
              </div>

              {/* Outputs */}
              <div className="bg-white/5 border border-white/5 rounded-2xl p-5 text-center flex flex-col gap-1 relative overflow-hidden">
                <div className="absolute -top-10 -right-10 w-24 h-24 bg-brand-emerald/10 rounded-full blur-xl pointer-events-none"></div>
                
                <span className="text-xs font-black text-slate-400 uppercase tracking-widest">Estimated Annual Savings</span>
                <span className="text-3xl sm:text-4xl font-black tracking-tight text-brand-emerald mt-1">
                  ${calculatedSavings.toLocaleString()} / year
                </span>
                
                <p className="text-[10px] text-indigo-200 mt-2 font-semibold italic">
                  *Based on average 40% DSO Reduction, automated cash app posting, and zero-touch virtual card routing.
                </p>
              </div>

              <Link 
                href="/contact"
                className="w-full text-center py-3 bg-white hover:bg-slate-50 text-slate-900 text-xs font-black rounded-xl transition-all shadow-md uppercase tracking-wider"
              >
                Request exact cost analysis report →
              </Link>

            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
