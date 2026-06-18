// src/app/leadership/page.tsx
import React from "react";

export default function LeadershipPage() {
  const leaders = [
    { name: "Jonathan Reed", role: "Chief Executive Officer", bio: "20+ years in fintech. Previously VP at Oracle Financial Services." },
    { name: "Dr. Amara Osei", role: "Chief Technology Officer", bio: "AI researcher turned enterprise architect. Led ML teams at Google Cloud." },
    { name: "Michael Torres", role: "Chief Revenue Officer", bio: "Scaled B2B SaaS revenues from $10M to $200M ARR across three companies." },
    { name: "Sarah Lin", role: "Chief Financial Officer", bio: "Former controller at Deloitte. Expert in corporate treasury operations." },
    { name: "David Kapoor", role: "VP of Engineering", bio: "Full-stack architect with deep expertise in distributed payment systems." },
    { name: "Rachel Andersen", role: "VP of Customer Success", bio: "Built customer success orgs serving 500+ enterprise accounts." },
  ];
  return (
    <div className="w-full min-h-screen bg-white">
      <section className="bg-gradient-to-br from-slate-50 via-indigo-50/20 to-white py-20 px-4 border-b border-slate-100">
        <div className="max-w-4xl mx-auto text-center">
          <span className="text-xs font-black uppercase tracking-widest text-brand-purple block mb-3">Company</span>
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-slate-800 tracking-tight mb-4">Our Leadership</h1>
          <p className="text-base text-slate-500 font-semibold max-w-2xl mx-auto leading-relaxed">Meet the executives driving innovation in order-to-cash automation.</p>
        </div>
      </section>
      <section className="py-16 px-4">
        <div className="max-w-5xl mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {leaders.map((l, i) => (
            <div key={i} className="bg-slate-50 border border-slate-200/60 rounded-2xl p-6 hover:shadow-lg transition-all text-center">
              <div className="w-16 h-16 rounded-full bg-brand-purple/10 flex items-center justify-center text-xl font-black text-brand-purple mx-auto mb-4">
                {l.name.split(" ").map(n => n[0]).join("")}
              </div>
              <h3 className="text-sm font-extrabold text-slate-800">{l.name}</h3>
              <span className="text-xs text-brand-purple font-bold block mt-0.5">{l.role}</span>
              <p className="text-xs text-slate-500 font-semibold mt-3 leading-relaxed">{l.bio}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
