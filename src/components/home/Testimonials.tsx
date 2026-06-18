// src/components/home/Testimonials.tsx
"use client";

import React, { useState } from "react";
import { FaQuoteLeft, FaChevronLeft, FaChevronRight, FaStar } from "react-icons/fa";

export default function Testimonials() {
  const [activeIndex, setActiveIndex] = useState(0);

  const reviews = [
    {
      quote: "Before aro2c, we were drowning in manual payment spreadsheets and chasing late-paying customers via dozens of daily email chains. aro2c Autopilot automated our collections and matching workflows, cutting our DSO by 16 days in just two quarters.",
      author: "Sarah Jenkins",
      role: "VP of Global Treasury",
      company: "Dynacor Manufacturing Group",
      savings: "16 Days DSO Reduced",
      stars: 5
    },
    {
      quote: "The cash application auto-matcher is like magic. We receive thousands of digital virtual cards and complicated partial payments weekly. aro2c parses and matches them against open SAP ERP items with over 99% accuracy automatically.",
      author: "Marcus Vance",
      role: "Director of Accounts Receivable",
      company: "Apex Wholesale Corp",
      savings: "99.4% Automated Match Rate",
      stars: 5
    },
    {
      quote: "Onboarding new corporate accounts used to take our credit team 4-5 business days of manual bureau checks. With aro2c's online digital credit portal, we approve credit lines in under 3 minutes, giving our B2B store sales a huge lift.",
      author: "Elena Rostova",
      role: "Chief Financial Officer",
      company: "CoreTech Solutions Inc",
      savings: "Manual Work Slashed by 85%",
      stars: 5
    }
  ];

  const handleNext = () => {
    setActiveIndex((prev) => (prev + 1) % reviews.length);
  };

  const handlePrev = () => {
    setActiveIndex((prev) => (prev - 1 + reviews.length) % reviews.length);
  };

  return (
    <section className="w-full py-20 bg-slate-50 border-b border-slate-100" id="resources">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Quote Icon Indicator */}
        <div className="flex justify-center mb-6">
          <div className="w-14 h-14 rounded-full bg-brand-purple/10 text-brand-purple flex items-center justify-center text-xl shadow-inner">
            <FaQuoteLeft />
          </div>
        </div>

        {/* Content Block */}
        <div className="text-center flex flex-col gap-6">
          
          <div className="flex items-center justify-center gap-1 text-amber-400">
            {[...Array(reviews[activeIndex].stars)].map((_, i) => (
              <FaStar key={i} />
            ))}
          </div>

          <p className="text-lg sm:text-2xl font-extrabold text-slate-800 italic leading-relaxed tracking-tight max-w-4xl mx-auto">
            "{reviews[activeIndex].quote}"
          </p>

          <div className="mt-2">
            <span className="block text-base font-extrabold text-slate-800">
              {reviews[activeIndex].author}
            </span>
            <span className="block text-xs text-slate-500 font-bold uppercase tracking-wider mt-0.5">
              {reviews[activeIndex].role} — {reviews[activeIndex].company}
            </span>
          </div>

          {/* ROI Metric Badge */}
          <div className="bg-brand-emerald/10 text-brand-emerald border border-brand-emerald/20 text-xs font-black rounded-full px-5 py-2 w-fit mx-auto uppercase tracking-widest mt-2 shadow-sm">
            VERIFIED ROI: {reviews[activeIndex].savings}
          </div>

          {/* Carousel Buttons */}
          <div className="flex items-center justify-center gap-4 mt-8">
            <button 
              onClick={handlePrev}
              className="w-10 h-10 rounded-full border border-slate-300 hover:border-brand-purple hover:bg-brand-purple hover:text-white transition-all flex items-center justify-center text-sm cursor-pointer shadow-sm bg-white"
              title="Previous Quote"
            >
              <FaChevronLeft />
            </button>
            
            <div className="flex items-center gap-2">
              {reviews.map((_, idx) => (
                <button
                  key={idx}
                  onClick={() => setActiveIndex(idx)}
                  className={`w-2.5 h-2.5 rounded-full transition-all cursor-pointer ${
                    activeIndex === idx ? "w-6 bg-brand-purple" : "bg-slate-300 hover:bg-slate-400"
                  }`}
                />
              ))}
            </div>

            <button 
              onClick={handleNext}
              className="w-10 h-10 rounded-full border border-slate-300 hover:border-brand-purple hover:bg-brand-purple hover:text-white transition-all flex items-center justify-center text-sm cursor-pointer shadow-sm bg-white"
              title="Next Quote"
            >
              <FaChevronRight />
            </button>
          </div>

        </div>

      </div>
    </section>
  );
}
