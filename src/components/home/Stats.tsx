// src/components/home/Stats.tsx
"use client";

import React from "react";
import { FaGlobe, FaUniversity, FaUserFriends, FaRegCheckCircle } from "react-icons/fa";

export default function Stats() {
  const statsList = [
    {
      figure: "$150B+",
      label: "B2B Volume Transacted",
      desc: "Capital routed through our B2B payments network safely and securely.",
      icon: <FaUniversity className="text-brand-purple" />,
    },
    {
      figure: "40%+",
      label: "Reduction in DSO",
      desc: "Accelerating average collections speed to free up corporate working capital.",
      icon: <FaRegCheckCircle className="text-brand-emerald" />,
    },
    {
      figure: "99.2%",
      label: "Cash Match Accuracy",
      desc: "Autonomous invoice-to-payment resolution using generative models.",
      icon: <FaGlobe className="text-indigo-500" />,
    },
    {
      figure: "2,500+",
      label: "Enterprise Networks Connected",
      desc: "Connecting leading manufacturers, wholesalers, and ERP systems.",
      icon: <FaUserFriends className="text-amber-500" />,
    },
  ];

  return (
    <section className="w-full py-16 bg-white border-b border-slate-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Top Text Header */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <h2 className="text-xs font-black uppercase tracking-widest text-brand-purple mb-2">Corporate Scaling</h2>
          <p className="text-3xl font-extrabold text-slate-800 tracking-tight sm:text-4xl">
            Powering Order-to-Cash Workflows at Enterprise Scale
          </p>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {statsList.map((stat, idx) => (
            <div 
              key={idx}
              className="bg-slate-50 border border-slate-200/60 rounded-2xl p-6 shadow-sm hover:shadow-lg hover:-translate-y-1 transition-all duration-300 group relative overflow-hidden"
            >
              <div className="absolute top-0 right-0 w-16 h-16 bg-gradient-to-br from-brand-purple/5 to-transparent rounded-bl-full pointer-events-none group-hover:scale-125 transition-transform duration-500"></div>
              
              <div className="w-11 h-11 rounded-xl bg-white border border-slate-200/50 flex items-center justify-center text-lg mb-4 shadow-sm group-hover:bg-brand-purple group-hover:text-white transition-all">
                {stat.icon}
              </div>
              
              <span className="block text-3xl font-black text-slate-800 tracking-tight group-hover:text-gradient-purple transition-all mb-1">
                {stat.figure}
              </span>
              
              <h3 className="text-sm font-extrabold text-slate-700 mb-2">
                {stat.label}
              </h3>
              
              <p className="text-xs text-slate-500 leading-relaxed font-semibold">
                {stat.desc}
              </p>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
