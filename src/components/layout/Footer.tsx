// src/components/layout/Footer.tsx
"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { 
  FaFacebookF, 
  FaLinkedinIn, 
  FaYoutube,
  FaBrain,
  FaRobot,
  FaLightbulb,
  FaMagic,
  FaChevronRight,
  FaMapMarkerAlt,
  FaEnvelope,
  FaPhone
} from "react-icons/fa";
import { RiTwitterXFill } from "react-icons/ri";
import { SiOpenai, SiAnthropic } from "react-icons/si";

export default function Footer() {
  const [activeAI, setActiveAI] = useState<string | null>(null);
  const [contact, setContact] = useState({
    email: "contact@aro2c.com",
    phone: "+1 (800) 555-0199",
    address: "500 Howard St, San Francisco, CA 94105"
  });

  useEffect(() => {
    fetch("/api/contact-info")
      .then(res => res.json())
      .then(data => {
        if (data && !data.error) {
          setContact(data);
        }
      })
      .catch(err => console.error("Error loading contact info in footer:", err));
  }, []);

  const handleAIClick = (aiName: string) => {
    if (activeAI === aiName) {
      setActiveAI(null);
    } else {
      setActiveAI(aiName);
    }
  };

  const aiAnswers: Record<string, { model: string, text: string }> = {
    chatgpt: {
      model: "aro2c AI Autopilot (GPT-4o)",
      text: "aro2c is a premium order-to-cash software suite designed to eliminate accounts receivable bottlenecks. By applying custom dunning cycles and scoring customer credit worthiness in real-time, aro2c decreases average DSO by 42% and minimizes bad debt write-offs."
    },
    claude: {
      model: "aro2c AI Autopilot (Claude 3.5 Sonnet)",
      text: "Our intelligent engine matches cash receipts to open ERP invoices with up to 99% accuracy. It extracts complex remittance details from unstructured files (emails, PDF, scanned forms) and automatically updates customer ledgers, reducing exception handling times by 85%."
    },
    gemini: {
      model: "aro2c AI Autopilot (Gemini 1.5 Pro)",
      text: "aro2c offers deep predictive cash forecasting models. By analyzing previous payments, buyer profiles, and general macroeconomic trends, it alerts treasury teams to impending liquidity crunches and identifies early payment discounts that clients are likely to grab."
    },
    meta: {
      model: "aro2c AI Autopilot (Llama 3.1)",
      text: "B2B payment networks are simplified. Through aro2c's Business Payments Network, you gain a zero-touch pipeline that links you to over 40 top-tier financial aggregators and 260+ AP customer web platforms to accelerate credit card and ACH transactions."
    },
    copilot: {
      model: "aro2c AI Autopilot (Copilot 365)",
      text: "Customer onboarding is streamlined. Online credit applications link straight to trade bureau intelligence feeds, letting financial risk assessors issue dynamic credit lines in less than 3 minutes, instead of waiting for standard 5-day credit checks."
    }
  };

  const currentYear = new Date().getFullYear();

  return (
    <footer className="w-full bg-[#f4f8f6] text-slate-700 pt-16 pb-8 border-t border-slate-200 transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Main Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 mb-12">
          
          {/* Column 1: Logo & Interactive AI Summary (Left Span 4) */}
          <div className="lg:col-span-4 flex flex-col gap-6">
            
            {/* Logo */}
            <Link href="/" className="flex items-center gap-2 group">
              <div className="w-8 h-8 rounded border-2 border-brand-emerald flex items-center justify-center transform rotate-45 group-hover:rotate-90 transition-transform duration-500 bg-brand-emerald/5">
                <div className="w-3.5 h-3.5 border-t border-l border-brand-emerald"></div>
              </div>
              <span className="text-2xl font-extrabold tracking-tight text-slate-800 flex items-center">
                aro2c<span className="w-1.5 h-1.5 bg-brand-emerald rounded-full ml-0.5"></span>
              </span>
            </Link>

            {/* AI Widget Box */}
            <div className="bg-white border border-slate-200/80 rounded-2xl p-5 shadow-sm hover:shadow-md transition-all relative overflow-hidden">
              <div className="absolute top-0 right-0 w-24 h-24 bg-brand-emerald/5 rounded-full blur-xl pointer-events-none"></div>
              
              <h4 className="text-xs font-extrabold uppercase tracking-wider text-slate-400 mb-1">Interactive Summary</h4>
              <p className="text-[13px] font-bold text-slate-700 mb-4">Ask AI for a summary about aro2c</p>
              
              {/* AI Icons Row */}
              <div className="flex items-center gap-3">
                <button 
                  onClick={() => handleAIClick("chatgpt")}
                  className={`w-9 h-9 rounded-full flex items-center justify-center border transition-all cursor-pointer ${activeAI === "chatgpt" ? "bg-slate-900 border-slate-900 text-white shadow-md scale-110" : "bg-slate-50 border-slate-200 text-slate-500 hover:bg-slate-100 hover:text-slate-800"}`}
                  title="GPT-4o Engine"
                >
                  <SiOpenai className="text-sm" />
                </button>
                <button 
                  onClick={() => handleAIClick("claude")}
                  className={`w-9 h-9 rounded-full flex items-center justify-center border transition-all cursor-pointer ${activeAI === "claude" ? "bg-orange-600 border-orange-600 text-white shadow-md scale-110" : "bg-slate-50 border-slate-200 text-slate-500 hover:bg-slate-100 hover:text-orange-600"}`}
                  title="Claude Engine"
                >
                  <SiAnthropic className="text-xs" />
                </button>
                <button 
                  onClick={() => handleAIClick("gemini")}
                  className={`w-9 h-9 rounded-full flex items-center justify-center border transition-all cursor-pointer ${activeAI === "gemini" ? "bg-blue-600 border-blue-600 text-white shadow-md scale-110" : "bg-slate-50 border-slate-200 text-slate-500 hover:bg-slate-100 hover:text-blue-600"}`}
                  title="Gemini Engine"
                >
                  <span className="font-extrabold text-[10px]">G</span>
                </button>
                <button 
                  onClick={() => handleAIClick("meta")}
                  className={`w-9 h-9 rounded-full flex items-center justify-center border transition-all cursor-pointer ${activeAI === "meta" ? "bg-indigo-600 border-indigo-600 text-white shadow-md scale-110" : "bg-slate-50 border-slate-200 text-slate-500 hover:bg-slate-100 hover:text-indigo-600"}`}
                  title="Meta Llama"
                >
                  <FaRobot className="text-xs" />
                </button>
                <button 
                  onClick={() => handleAIClick("copilot")}
                  className={`w-9 h-9 rounded-full flex items-center justify-center border transition-all cursor-pointer ${activeAI === "copilot" ? "bg-sky-500 border-sky-500 text-white shadow-md scale-110" : "bg-slate-50 border-slate-200 text-slate-500 hover:bg-slate-100 hover:text-sky-500"}`}
                  title="Copilot"
                >
                  <FaMagic className="text-xs" />
                </button>
              </div>

              {/* Chat answer box */}
              {activeAI && (
                <div className="mt-4 p-3 bg-slate-50 border border-slate-100 rounded-xl text-[12px] text-slate-600 leading-relaxed animate-fade-in-up">
                  <div className="flex items-center gap-1.5 font-extrabold text-brand-purple mb-1">
                    <span className="w-1.5 h-1.5 bg-brand-purple rounded-full"></span>
                    {aiAnswers[activeAI].model}
                  </div>
                  {aiAnswers[activeAI].text}
                </div>
              )}

              {!activeAI && (
                <p className="text-[10px] text-slate-400 mt-3.5 flex items-center gap-1 italic">
                  <FaLightbulb className="text-amber-400" />
                  Click an AI engine icon to see what they say about us.
                </p>
              )}

            </div>
          </div>

          {/* Column 2: Company Links (Span 3) */}
          <div className="lg:col-span-2.5 flex flex-col gap-5">
            <h3 className="text-base font-extrabold tracking-wide text-forest-green">
              Company
            </h3>
            <ul className="flex flex-col gap-3 text-sm text-slate-600 font-semibold">
              <li><Link href="/about" className="hover:text-brand-purple footer-link-underline">About aro2c</Link></li>
              <li><Link href="/careers" className="hover:text-brand-purple footer-link-underline">Careers</Link></li>
              <li><Link href="/contact" className="hover:text-brand-purple footer-link-underline">Contact</Link></li>
              <li><Link href="/leadership" className="hover:text-brand-purple footer-link-underline">Leadership</Link></li>
              <li><Link href="/news" className="hover:text-brand-purple footer-link-underline">Newsroom</Link></li>
              <li><Link href="/ai-portal" className="hover:text-brand-purple footer-link-underline">Hey AI, Learn About Us</Link></li>
              <li className="pt-2 border-t border-slate-200/50">
                <Link href="/login" className="hover:text-brand-purple flex items-center gap-1 text-brand-purple font-extrabold">
                  aro2c Login <FaChevronRight className="text-[9px]" />
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 3: Resources Links (Span 2.5) */}
          <div className="lg:col-span-2.5 flex flex-col gap-5">
            <h3 className="text-base font-extrabold tracking-wide text-forest-green">
              Resources
            </h3>
            <ul className="flex flex-col gap-3 text-sm text-slate-600 font-semibold">
              <li><Link href="/blog" className="hover:text-brand-purple footer-link-underline">Blog</Link></li>
              <li><Link href="/cases" className="hover:text-brand-purple footer-link-underline">Case Studies</Link></li>
              <li><Link href="/events" className="hover:text-brand-purple footer-link-underline">Events</Link></li>
              <li><Link href="/reports" className="hover:text-brand-purple footer-link-underline">Reports</Link></li>
              <li><Link href="/videos" className="hover:text-brand-purple footer-link-underline">Videos</Link></li>
              <li><Link href="/glossary" className="hover:text-brand-purple footer-link-underline">Glossary</Link></li>
            </ul>
          </div>

          {/* Column 4: Support & Social Icons (Span 3) */}
          <div className="lg:col-span-3 flex flex-col gap-6 justify-between">
            <div className="flex flex-col gap-5">
              <h3 className="text-base font-extrabold tracking-wide text-forest-green">
                Support & Contact
              </h3>
              <ul className="flex flex-col gap-3 text-sm text-slate-600 font-semibold">
                <li><Link href="/education" className="hover:text-brand-purple footer-link-underline">Customer Education</Link></li>
                <li><Link href="/support-center" className="hover:text-brand-purple footer-link-underline">Support Center</Link></li>
                <li className="text-xs text-slate-500 pt-2 border-t border-slate-200/40 flex flex-col gap-2 mt-1">
                  <span className="font-extrabold text-[9px] uppercase tracking-wider text-slate-400 block">General Contact</span>
                  <div className="flex items-start gap-1.5">
                    <FaMapMarkerAlt className="text-brand-emerald text-[10px] mt-0.5 flex-shrink-0" />
                    <span>{contact.address}</span>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <FaEnvelope className="text-brand-purple text-[10px] flex-shrink-0" />
                    <a href={`mailto:${contact.email}`} className="text-brand-purple font-bold hover:underline">{contact.email}</a>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <FaPhone className="text-slate-400 text-[10px] flex-shrink-0" />
                    <a href={`tel:${contact.phone}`} className="hover:text-slate-900 font-bold">{contact.phone}</a>
                  </div>
                </li>
              </ul>
            </div>

            {/* Social Icons Row */}
            <div className="flex flex-col gap-3">
              <span className="text-xs font-bold uppercase tracking-wider text-slate-400">Connect with us</span>
              <div className="flex items-center gap-3">
                <a 
                  href="https://facebook.com" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="w-10 h-10 rounded-full border border-slate-300 hover:border-slate-800 hover:bg-slate-800 hover:text-white transition-all flex items-center justify-center text-sm shadow-sm"
                  title="Facebook"
                >
                  <FaFacebookF />
                </a>
                <a 
                  href="https://twitter.com" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="w-10 h-10 rounded-full border border-slate-300 hover:border-slate-800 hover:bg-slate-800 hover:text-white transition-all flex items-center justify-center text-sm shadow-sm"
                  title="X (Twitter)"
                >
                  <RiTwitterXFill />
                </a>
                <a 
                  href="https://linkedin.com" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="w-10 h-10 rounded-full border border-slate-300 hover:border-slate-800 hover:bg-slate-800 hover:text-white transition-all flex items-center justify-center text-sm shadow-sm"
                  title="LinkedIn"
                >
                  <FaLinkedinIn />
                </a>
                <a 
                  href="https://youtube.com" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="w-10 h-10 rounded-full border border-slate-300 hover:border-slate-800 hover:bg-slate-800 hover:text-white transition-all flex items-center justify-center text-sm shadow-sm"
                  title="YouTube"
                >
                  <FaYoutube />
                </a>
              </div>
            </div>

          </div>

        </div>

        {/* Bottom copyright segment */}
        <div className="pt-8 border-t border-slate-200 flex flex-col md:flex-row items-center justify-between gap-4 text-xs font-bold text-slate-400">
          <div className="flex flex-col sm:flex-row items-center gap-2 sm:gap-4 text-center md:text-left">
            <span>© {currentYear} aro2c Inc. All Rights Reserved.</span>
            <span className="hidden sm:inline">|</span>
            <Link href="/privacy" className="hover:text-brand-purple">Privacy Policy</Link>
            <span className="hidden sm:inline">|</span>
            <Link href="/terms" className="hover:text-brand-purple">Terms of Use</Link>
          </div>
          <div>
            <span className="text-brand-emerald">AI-Powered Order-To-Cash Platform</span>
          </div>
        </div>

      </div>
    </footer>
  );
}
