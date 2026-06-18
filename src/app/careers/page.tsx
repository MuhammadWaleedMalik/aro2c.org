// src/app/careers/page.tsx
import React from "react";
import Link from "next/link";
import { FaArrowRight } from "react-icons/fa";

export default function CareersPage() {
  const openings = [
    { title: "Senior AI/ML Engineer", dept: "Engineering", location: "Remote", type: "Full-time" },
    { title: "Product Manager - Cash Application", dept: "Product", location: "New York, NY", type: "Full-time" },
    { title: "Enterprise Account Executive", dept: "Sales", location: "Chicago, IL", type: "Full-time" },
    { title: "Customer Success Manager", dept: "Customer Success", location: "Remote", type: "Full-time" },
    { title: "Frontend Engineer (React/Next.js)", dept: "Engineering", location: "Remote", type: "Full-time" },
    { title: "Data Analyst - AR Operations", dept: "Analytics", location: "Austin, TX", type: "Full-time" },
  ];
  return (
    <div className="w-full min-h-screen bg-white">
      <section className="bg-gradient-to-br from-slate-50 via-indigo-50/20 to-white py-20 px-4 border-b border-slate-100">
        <div className="max-w-4xl mx-auto text-center">
          <span className="text-xs font-black uppercase tracking-widest text-brand-purple block mb-3">Careers</span>
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-slate-800 tracking-tight mb-4">Join the aro2c Team</h1>
          <p className="text-base text-slate-500 font-semibold max-w-2xl mx-auto leading-relaxed">Help us build the future of B2B financial automation. We are looking for passionate people who want to make a real impact.</p>
        </div>
      </section>
      <section className="py-16 px-4">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-2xl font-extrabold text-slate-800 mb-8 text-center">Open Positions</h2>
          <div className="flex flex-col gap-4">
            {openings.map((job, i) => (
              <div key={i} className="bg-slate-50 border border-slate-200/60 rounded-xl p-5 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 hover:shadow-md transition-all">
                <div>
                  <h3 className="text-sm font-extrabold text-slate-800">{job.title}</h3>
                  <p className="text-xs text-slate-500 font-semibold mt-0.5">{job.dept} &middot; {job.location} &middot; {job.type}</p>
                </div>
                <Link href="/contact" className="text-xs font-extrabold text-brand-purple hover:underline flex items-center gap-1 flex-shrink-0">
                  Apply Now <FaArrowRight className="text-[10px]" />
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
