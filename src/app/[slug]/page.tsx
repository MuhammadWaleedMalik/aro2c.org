"use client";
import React from "react";
import Link from "next/link";
import { FaArrowRight, FaLayerGroup } from "react-icons/fa";
import { useParams } from "next/navigation";

export default function GenericPage() {
  const params = useParams();
  const slug = params?.slug as string;

  const title = slug ? slug.split('-').map(word => word.charAt(0).toUpperCase() + word.slice(1)).join(' ') : "Page";

  return (
    <div className="w-full min-h-[70vh] flex flex-col items-center justify-center py-20 px-4 bg-white">
      <div className="w-16 h-16 rounded-2xl bg-brand-emerald/10 flex items-center justify-center text-3xl text-brand-emerald mx-auto mb-8">
        <FaLayerGroup />
      </div>
      <h1 className="text-4xl md:text-5xl font-extrabold text-slate-800 tracking-tight mb-6 text-center">
        {title}
      </h1>
      <p className="text-lg text-slate-500 font-semibold max-w-2xl mx-auto text-center leading-relaxed mb-10">
        We are currently updating our {title} content to bring you the best experience. Please check back soon!
      </p>
      <div className="flex flex-col sm:flex-row items-center justify-center gap-4 w-full max-w-md mx-auto">
        <Link href="/" className="w-full sm:w-auto border border-slate-300 text-slate-700 text-sm font-extrabold rounded-full px-8 py-3.5 hover:bg-slate-50 transition-all text-center">
          Back to Home
        </Link>
        <Link href="/contact" className="w-full sm:w-auto bg-brand-purple hover:bg-brand-purple-hover text-white text-sm font-extrabold rounded-full px-8 py-3.5 shadow-lg transition-all flex items-center justify-center gap-2">
          Contact Us <FaArrowRight className="text-xs" />
        </Link>
      </div>
    </div>
  );
}
