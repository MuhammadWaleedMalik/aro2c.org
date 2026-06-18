"use client";
import React from "react";
import Link from "next/link";
import { FaArrowRight, FaBuilding } from "react-icons/fa";
import { useParams } from "next/navigation";

export default function IndustryPage() {
  const params = useParams();
  const slug = params?.slug as string;

  const title = slug ? slug.split('-').map(word => word.charAt(0).toUpperCase() + word.slice(1)).join(' ') : "Industry";

  return (
    <div className="w-full min-h-[70vh] flex flex-col items-center justify-center py-20 px-4 bg-slate-50">
      <div className="w-20 h-20 rounded-3xl bg-brand-purple/10 flex items-center justify-center text-4xl text-brand-purple mx-auto mb-8 shadow-sm">
        <FaBuilding />
      </div>
      <span className="text-xs font-black uppercase tracking-widest text-brand-purple block mb-3 text-center">Industry Solution</span>
      <h1 className="text-4xl md:text-5xl font-extrabold text-slate-800 tracking-tight mb-6 text-center">
        {title} Solutions
      </h1>
      <p className="text-lg text-slate-500 font-semibold max-w-2xl mx-auto text-center leading-relaxed mb-10">
        Tailored Order-To-Cash automation strategies designed specifically for the unique challenges of the {title} sector.
      </p>
      <div className="flex flex-col sm:flex-row items-center justify-center gap-4 w-full max-w-md mx-auto">
        <Link href="/contact" className="w-full sm:w-auto bg-brand-purple hover:bg-brand-purple-hover text-white text-sm font-extrabold rounded-full px-8 py-3.5 shadow-lg transition-all flex items-center justify-center gap-2">
          Contact Sales <FaArrowRight className="text-xs" />
        </Link>
        <Link href="/" className="w-full sm:w-auto border border-slate-300 text-slate-700 text-sm font-extrabold rounded-full px-8 py-3.5 hover:bg-slate-200 transition-all text-center">
          Back to Home
        </Link>
      </div>
    </div>
  );
}
