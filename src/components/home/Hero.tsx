// src/components/home/Hero.tsx
"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { FaPlay, FaArrowRight, FaChartLine, FaCheckCircle, FaRobot, FaMoneyBillWave } from "react-icons/fa";

export default function Hero() {
  const [dso, setDso] = useState(48);
  const [accuracy, setAccuracy] = useState(94.5);
  const [activeTab, setActiveTab] = useState("collections");
  const [activityFeed, setActivityFeed] = useState([
    { id: 1, text: "Acme Corp credit application approved", time: "Just now", type: "credit" },
    { id: 2, text: "Invoice #8792 matched (99% confidence)", time: "2 mins ago", type: "cash" },
    { id: 3, text: "Autopilot sent reminder to Apex Ltd", time: "10 mins ago", type: "autopilot" }
  ]);

  // Simulate real-time dashboard data changes
  useEffect(() => {
    const interval = setInterval(() => {
      // Slowly fluctuate DSO downwards to simulate automation results
      setDso(prev => {
        if (prev <= 32) return 48; // Reset cycle
        return prev - 1;
      });
      // Fluctuate match accuracy
      setAccuracy(prev => {
        const delta = (Math.random() - 0.3) * 0.4;
        const next = prev + delta;
        return Number(Math.max(94, Math.min(99.8, next)).toFixed(1));
      });
    }, 4000);

    return () => clearInterval(interval);
  }, []);

  return (
    <section className="relative w-full overflow-hidden bg-gradient-to-br from-slate-50 via-indigo-50/20 to-white pt-24 pb-20 border-b border-slate-100">
      {/* Decorative Grid Lines Background */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#cbd5e1_1px,transparent_1px),linear-gradient(to_bottom,#cbd5e1_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)] opacity-30 pointer-events-none"></div>

      {/* Radiant Glow Spots */}
      <div className="absolute top-1/4 left-1/4 w-[500px] h-[500px] bg-brand-purple/5 rounded-full blur-[120px] pointer-events-none"></div>
      <div className="absolute bottom-1/4 right-1/4 w-[400px] h-[400px] bg-brand-emerald/5 rounded-full blur-[100px] pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Left Column: Core Value Proposition */}
          <div className="lg:col-span-6 flex flex-col gap-6 text-left animate-fade-in-up">
            
            {/* Top Badge */}
            <div className="inline-flex items-center gap-2 bg-indigo-50 border border-indigo-200/50 rounded-full px-4.5 py-1.5 w-fit">
              <FaRobot className="text-brand-purple text-xs animate-bounce" />
              <span className="text-xs font-extrabold tracking-wider text-brand-purple uppercase">Agentic AI Order-to-Cash Suite</span>
            </div>

            <h1 className="text-4xl sm:text-5xl md:text-6xl font-extrabold tracking-tight text-slate-800 leading-[1.08] mb-1">
              Automate Your <br />
              <span className="text-gradient-purple font-extrabold">Order-to-Cash</span>. <br />
              Accelerate Cash Flow.
            </h1>

            <p className="text-base sm:text-lg text-slate-600 font-medium leading-relaxed max-w-xl">
              aro2c integrates state-of-the-art Generative AI with enterprise financial workflows to slash DSO by 40%, automate invoice matching at 99%, and maximize capital efficiency.
            </p>

            {/* Interactive CTA buttons */}
            <div className="flex flex-col sm:flex-row items-center gap-4 mt-2">
              <Link 
                href="/contact"
                className="w-full sm:w-auto text-center bg-brand-purple hover:bg-brand-purple-hover text-white text-sm font-extrabold rounded-full px-8 py-4 shadow-xl hover:shadow-2xl hover:-translate-y-1 transition-all duration-300 flex items-center justify-center gap-2 group"
              >
                Book Free Assessment
                <FaArrowRight className="text-xs group-hover:translate-x-1.5 transition-transform duration-300" />
              </Link>
              
              <Link 
                href="/#autopilot"
                className="w-full sm:w-auto text-center bg-white hover:bg-slate-50 text-slate-700 hover:text-brand-purple text-sm font-extrabold rounded-full px-8 py-4 shadow-md border border-slate-200 transition-all duration-300 flex items-center justify-center gap-2"
              >
                <div className="w-6 h-6 rounded-full bg-slate-100 flex items-center justify-center text-[10px]">
                  <FaPlay />
                </div>
                See Autopilot in Action
              </Link>
            </div>

            {/* Micro value highlights */}
            <div className="grid grid-cols-3 gap-4 pt-6 border-t border-slate-200/60 mt-4 text-center sm:text-left">
              <div>
                <span className="block text-2xl font-black text-slate-800">40%+</span>
                <span className="text-xs font-bold text-slate-400 uppercase tracking-wide">DSO Reduction</span>
              </div>
              <div>
                <span className="block text-2xl font-black text-slate-800">99.2%</span>
                <span className="text-xs font-bold text-slate-400 uppercase tracking-wide">AI Cash Match</span>
              </div>
              <div>
                <span className="block text-2xl font-black text-slate-800">&lt;3 Min</span>
                <span className="text-xs font-bold text-slate-400 uppercase tracking-wide">Credit Approval</span>
              </div>
            </div>

          </div>

          {/* Right Column: Simulated Live Dashboard Preview */}
          <div className="lg:col-span-6 animate-fade-in-up delay-100">
            <div className="bg-slate-900 text-white rounded-3xl p-6 shadow-2xl border border-slate-800 relative interactive-glow overflow-hidden">
              
              {/* Header decor */}
              <div className="absolute top-0 left-0 right-0 h-1.5 bg-gradient-to-r from-brand-purple via-brand-emerald to-purple-500"></div>
              
              {/* Dashboard Navbar */}
              <div className="flex items-center justify-between pb-4 border-b border-slate-800">
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 rounded-full bg-brand-emerald pulse-bubble"></div>
                  <span className="text-xs font-black tracking-wider text-slate-300 uppercase">aro2c Autopilot Live</span>
                </div>
                <div className="flex items-center gap-2 bg-slate-800 rounded-lg p-1 text-[11px] font-bold text-slate-400">
                  <button 
                    onClick={() => setActiveTab("collections")}
                    className={`px-3 py-1 rounded-md transition-all ${activeTab === "collections" ? "bg-brand-purple text-white shadow" : "hover:text-white"}`}
                  >
                    Collections
                  </button>
                  <button 
                    onClick={() => setActiveTab("matching")}
                    className={`px-3 py-1 rounded-md transition-all ${activeTab === "matching" ? "bg-brand-purple text-white shadow" : "hover:text-white"}`}
                  >
                    Cash Matching
                  </button>
                </div>
              </div>

              {/* Central metrics card */}
              <div className="grid grid-cols-2 gap-4 py-5">
                <div className="bg-slate-800/50 rounded-2xl p-4 border border-slate-800/80">
                  <div className="flex items-center justify-between mb-1.5">
                    <span className="text-xs font-bold text-slate-400">Days Sales Outstanding (DSO)</span>
                    <FaChartLine className="text-brand-emerald text-sm" />
                  </div>
                  <div className="flex items-baseline gap-2">
                    <span className="text-3xl font-black tracking-tight text-white">{dso} Days</span>
                    <span className="text-xs font-bold text-brand-emerald">-29% yoy</span>
                  </div>
                </div>
                
                <div className="bg-slate-800/50 rounded-2xl p-4 border border-slate-800/80">
                  <div className="flex items-center justify-between mb-1.5">
                    <span className="text-xs font-bold text-slate-400">Match Accuracy</span>
                    <FaCheckCircle className="text-brand-purple text-sm animate-pulse" />
                  </div>
                  <div className="flex items-baseline gap-2">
                    <span className="text-3xl font-black tracking-tight text-white">{accuracy}%</span>
                    <span className="text-xs font-bold text-brand-purple">Autonomous</span>
                  </div>
                </div>
              </div>

              {/* Dynamic activity feed */}
              <div className="flex flex-col gap-3.5 bg-slate-950/70 rounded-2xl p-4.5 border border-slate-800/40">
                <div className="flex justify-between items-center pb-2 border-b border-slate-800/60">
                  <span className="text-xs font-extrabold uppercase tracking-wider text-slate-400">Automation Logs</span>
                  <span className="text-[10px] text-brand-emerald font-black">ACTIVE MONITOR</span>
                </div>
                
                <div className="flex flex-col gap-3">
                  {activityFeed.map(feed => (
                    <div key={feed.id} className="flex justify-between items-start gap-4 text-xs">
                      <div className="flex gap-2.5 items-start">
                        <div className={`w-2 h-2 rounded-full mt-1.5 flex-shrink-0 ${
                          feed.type === "credit" ? "bg-brand-emerald" : feed.type === "cash" ? "bg-brand-purple" : "bg-purple-500"
                        }`}></div>
                        <span className="font-semibold text-slate-300 leading-relaxed">{feed.text}</span>
                      </div>
                      <span className="text-[10px] text-slate-500 font-bold flex-shrink-0">{feed.time}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Interactive simulated console block */}
              <div className="mt-5 p-4 bg-slate-950 rounded-xl border border-slate-800/80 flex items-center justify-between gap-4">
                <div className="flex items-center gap-3">
                  <div className="w-9 h-9 rounded-full bg-brand-purple/20 flex items-center justify-center text-sm text-brand-purple">
                    <FaMoneyBillWave className="animate-spin-slow" />
                  </div>
                  <div>
                    <span className="block text-xs font-bold text-slate-400">Current Ledger Queue</span>
                    <span className="text-[13px] font-black text-white">$14,892,100 Processed Today</span>
                  </div>
                </div>
                <div className="bg-brand-emerald/10 text-brand-emerald font-extrabold text-[10px] rounded px-2.5 py-1 border border-brand-emerald/20 uppercase tracking-wider">
                  Operational
                </div>
              </div>

            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
