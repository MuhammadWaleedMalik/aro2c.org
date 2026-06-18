// src/components/home/Features.tsx
"use client";

import React, { useState } from "react";
import Link from "next/link";
import { 
  FaUserCheck, 
  FaLaptopCode, 
  FaFileInvoiceDollar, 
  FaCreditCard, 
  FaCoins, 
  FaChartLine,
  FaCheck,
  FaArrowRight
} from "react-icons/fa";

export default function Features() {
  const [activeTab, setActiveTab] = useState("credit");

  const tabs = [
    { id: "credit", label: "Credit Management", icon: <FaUserCheck /> },
    { id: "ecommerce", label: "B2B eCommerce", icon: <FaLaptopCode /> },
    { id: "invoicing", label: "Automated Invoicing", icon: <FaFileInvoiceDollar /> },
    { id: "payments", label: "Payments Network", icon: <FaCreditCard /> },
    { id: "cashapp", label: "Cash Application", icon: <FaCoins /> },
    { id: "collections", label: "Collections", icon: <FaChartLine /> },
  ];

  const content: Record<string, {
    title: string;
    headline: string;
    description: string;
    points: string[];
    metrics: { val: string; desc: string }[];
    mockup: React.ReactNode;
  }> = {
    credit: {
      title: "Credit Management",
      headline: "Slash Onboarding Wait Times From Weeks To Minutes",
      description: "onboard premium clients with a frictionless online credit application that automatically compiles third-party trade risk data and recommends optimized credit lines.",
      points: [
        "Dynamic, branding-custom credit application form.",
        "Real-time bureau pulls (Dun & Bradstreet, Experian, Equifax).",
        "Automated custom credit scoring algorithm guidelines.",
        "Proactive portfolio alert monitoring for credit limit shifts."
      ],
      metrics: [
        { val: "3 Mins", desc: "Average Credit Approval" },
        { val: "85%", desc: "Manual Work Reduction" }
      ],
      mockup: (
        <div className="bg-slate-900 border border-slate-800 rounded-2xl p-5 text-white flex flex-col gap-4">
          <div className="flex items-center justify-between pb-3 border-b border-slate-800">
            <span className="text-[11px] font-bold text-slate-400">CREDIT SCORING ADVISOR</span>
            <span className="bg-brand-emerald/10 text-brand-emerald text-[10px] font-bold px-2 py-0.5 rounded border border-brand-emerald/20">RECOMMENDED</span>
          </div>
          <div className="flex flex-col gap-3">
            <div className="flex justify-between items-center bg-slate-950 p-3 rounded-xl border border-slate-800">
              <div>
                <span className="block text-[10px] text-slate-500 font-extrabold">APPLICANT</span>
                <span className="text-xs font-bold">Horizon Logistics Ltd</span>
              </div>
              <div className="text-right">
                <span className="block text-[10px] text-slate-500 font-extrabold">CREDIT LINE REQUEST</span>
                <span className="text-xs font-bold text-brand-purple">$250,000</span>
              </div>
            </div>
            <div className="grid grid-cols-2 gap-3">
              <div className="bg-slate-950/50 p-2.5 rounded-lg border border-slate-800 text-center">
                <span className="block text-[9px] text-slate-500 font-bold uppercase">Bureau Score</span>
                <span className="text-sm font-black text-brand-emerald">88 / 100</span>
              </div>
              <div className="bg-slate-950/50 p-2.5 rounded-lg border border-slate-800 text-center">
                <span className="block text-[9px] text-slate-500 font-bold uppercase">Bankruptcy Risk</span>
                <span className="text-sm font-black text-slate-300">Extremely Low</span>
              </div>
            </div>
            <div className="p-3 bg-brand-purple/10 border border-brand-purple/20 rounded-xl text-center">
              <span className="block text-[10px] text-slate-400 font-bold">aro2c AI Recommendation</span>
              <span className="text-xs font-black text-white mt-0.5 block">Approve $250,000 Credit Limit Automatically</span>
            </div>
          </div>
        </div>
      )
    },
    ecommerce: {
      title: "B2B eCommerce",
      headline: "Provide Modern Web Purchasing Tailored for Enterprise Buyers",
      description: "Empower customers with a turnkey web store and mobile buying portal that integrates contract-specific price tiers, real-time inventory levels, and fast payment pathways.",
      points: [
        "Fully branded, responsive mobile-friendly B2B storefront.",
        "Custom buyer pricing models mapped to existing ERP systems.",
        "Support for quick ordering, bulk re-orders, and quote requests.",
        "Built-in credit card tokenization and ACH payment routing."
      ],
      metrics: [
        { val: "30%+", desc: "Order Volume Escalation" },
        { val: "24/7", desc: "Self-Service Procurement" }
      ],
      mockup: (
        <div className="bg-slate-900 border border-slate-800 rounded-2xl p-5 text-white flex flex-col gap-4">
          <div className="flex items-center justify-between pb-3 border-b border-slate-800">
            <span className="text-[11px] font-bold text-slate-400">CUSTOMER B2B PROCUREMENT</span>
            <span className="text-brand-purple text-xs font-black">active cart</span>
          </div>
          <div className="flex flex-col gap-2">
            <div className="flex justify-between items-center bg-slate-950 p-3 rounded-lg border border-slate-800">
              <span className="text-xs font-bold">Grade-A Optical Diamond Windows (x5)</span>
              <span className="text-xs font-bold text-slate-400">$18,400.00</span>
            </div>
            <div className="flex justify-between items-center bg-slate-950 p-3 rounded-lg border border-slate-800">
              <span className="text-xs font-bold">Contract Volume Discount</span>
              <span className="text-xs font-bold text-brand-emerald">-$1,840.00</span>
            </div>
            <div className="border-t border-slate-800 pt-2.5 flex justify-between items-center font-black">
              <span className="text-xs text-slate-300">Total Purchase</span>
              <span className="text-sm text-brand-purple">$16,560.00</span>
            </div>
            <button className="w-full mt-2 py-2 bg-brand-purple hover:bg-brand-purple-hover text-xs font-bold rounded-lg text-white">
              Authorize Payment via Net-30 Account
            </button>
          </div>
        </div>
      )
    },
    invoicing: {
      title: "Automated Invoicing",
      headline: "Digitize and Deliver Multi-Channel Invoices Instantly",
      description: "Speed up invoice delivery across all digital customer checkpoints. Deliver clean, electronic invoices formatted exactly to customer portal criteria to prevent delay.",
      points: [
        "Multi-channel output (Email, AP portals, EDI, paper mail).",
        "Direct API bridges to 260+ standard AP accounting portals.",
        "Interactive PDF invoices with built-in instant pay buttons.",
        "Dynamic audit trails showing exactly when invoices are read."
      ],
      metrics: [
        { val: "6 Days", desc: "Average reduction in DSO" },
        { val: "100%", desc: "E-invoice Adoption" }
      ],
      mockup: (
        <div className="bg-slate-900 border border-slate-800 rounded-2xl p-5 text-white flex flex-col gap-4">
          <div className="flex items-center justify-between pb-3 border-b border-slate-800">
            <span className="text-[11px] font-bold text-slate-400">INVOICE ROUTING AUTOMATION</span>
            <span className="text-brand-purple text-xs font-bold">delivering</span>
          </div>
          <div className="flex flex-col gap-2.5">
            <div className="flex items-center justify-between text-xs text-slate-400">
              <span>Invoice #INV-2026-09</span>
              <span className="text-white font-extrabold">$84,100.00</span>
            </div>
            <div className="flex flex-col gap-2 bg-slate-950 p-3 rounded-lg border border-slate-800">
              <div className="flex items-center justify-between text-[10px]">
                <span className="text-slate-500 font-bold">Ariba Portal Adapter</span>
                <span className="text-brand-emerald font-bold">Delivered & Validated</span>
              </div>
              <div className="flex items-center justify-between text-[10px] pt-1.5 border-t border-slate-900">
                <span className="text-slate-500 font-bold">Coupa Portal Adapter</span>
                <span className="text-brand-emerald font-bold">Uploaded Successfully</span>
              </div>
              <div className="flex items-center justify-between text-[10px] pt-1.5 border-t border-slate-900">
                <span className="text-slate-500 font-bold">Email (Interactive PDF)</span>
                <span className="text-indigo-400 font-bold">Opened (2 mins ago)</span>
              </div>
            </div>
          </div>
        </div>
      )
    },
    payments: {
      title: "Payments Network",
      headline: "Simplify B2B Collections with Touchless Transactions",
      description: "Route payment transactions securely through the aro2c Business Payments Network. Automatically accept ACH, credit cards, and virtual cards with optimized processing fees.",
      points: [
        "Unified merchant processing for ACH, wire, and card payments.",
        "Automatic routing of digital virtual cards without manual keying.",
        "Configurable fee steering (guidelines to prompt buyers toward ACH).",
        "PCI-compliant tokenized transactions protecting buyer cards."
      ],
      metrics: [
        { val: "0 min", desc: "Touchless Card Processing" },
        { val: "-1.8%", desc: "Interchange Cost Savings" }
      ],
      mockup: (
        <div className="bg-slate-900 border border-slate-800 rounded-2xl p-5 text-white flex flex-col gap-4">
          <div className="flex items-center justify-between pb-3 border-b border-slate-800">
            <span className="text-[11px] font-bold text-slate-400">BUSINESS PAYMENTS GATEWAY</span>
            <span className="text-brand-emerald text-xs font-bold">optimized fee</span>
          </div>
          <div className="bg-slate-950 p-4 rounded-xl border border-slate-800 flex flex-col gap-2">
            <span className="text-[10px] text-slate-500 font-bold uppercase">PAYMENT OPTIMIZATION REPORT</span>
            <div className="flex items-center justify-between text-xs font-bold">
              <span>Preferred Payment</span>
              <span className="text-brand-emerald">ACH Auto-pay</span>
            </div>
            <div className="flex items-center justify-between text-xs font-bold border-t border-slate-900 pt-1.5">
              <span>Card Interchange Cost</span>
              <span className="text-brand-purple">Reduced by 22%</span>
            </div>
          </div>
        </div>
      )
    },
    cashapp: {
      title: "Cash Application",
      headline: "Apply Cash Receipts with Up to 99% Autonomous Matching",
      description: "Say goodbye to exhausting Excel spreadsheets and manual matching. Our machine-learning core automatically matches cash deposits against complex multi-item ERP invoices.",
      points: [
        "AI text recognition extracts remittance advice details from emails.",
        "High-accuracy payment matching spanning complex partial payments.",
        "Auto-reconciliation and immediate posting back to primary ERPs.",
        "Automated customer short-pay/over-pay deductions dispute routing."
      ],
      metrics: [
        { val: "99.2%", desc: "Autonomous Match Rate" },
        { val: "8x", desc: "Faster ERP Posting Speed" }
      ],
      mockup: (
        <div className="bg-slate-900 border border-slate-800 rounded-2xl p-5 text-white flex flex-col gap-4">
          <div className="flex items-center justify-between pb-3 border-b border-slate-800">
            <span className="text-[11px] font-bold text-slate-400">AI CASH APPLICATION ENGINE</span>
            <span className="bg-brand-emerald text-slate-900 font-black text-[9px] px-2 py-0.5 rounded">MATCHED</span>
          </div>
          <div className="flex flex-col gap-2 text-xs">
            <div className="flex justify-between items-center text-slate-400">
              <span>Wire Deposit Received</span>
              <span className="text-white font-extrabold">$145,200.00</span>
            </div>
            <div className="bg-slate-950 p-3 rounded-lg border border-slate-800">
              <span className="text-[10px] text-brand-purple font-extrabold uppercase">Match Resolution</span>
              <div className="flex items-center justify-between text-[11px] font-semibold mt-1">
                <span>Invoice #20993 (Closed)</span>
                <span className="text-white">$100,000.00</span>
              </div>
              <div className="flex items-center justify-between text-[11px] font-semibold mt-1.5 border-t border-slate-900 pt-1.5">
                <span>Invoice #20994 (Closed)</span>
                <span className="text-white">$45,200.00</span>
              </div>
            </div>
          </div>
        </div>
      )
    },
    collections: {
      title: "Collections Management",
      headline: "Drive Smarter Collections Workflows with Predictive Analytics",
      description: "Equip your collection agents with smart prioritized task lists, automated gentle dunning templates, and exact calculations of when customers will complete invoices.",
      points: [
        "Real-time customer risk profiling based on invoice patterns.",
        "Automated email follow-ups using custom corporate voices.",
        "Unified accounts receivable tracking console for team agents.",
        "Dunning letters triggered automatically based on aging boundaries."
      ],
      metrics: [
        { val: "-34%", desc: "Average Bad Debt Write-offs" },
        { val: "2.5x", desc: "Increased Agent Efficiency" }
      ],
      mockup: (
        <div className="bg-slate-900 border border-slate-800 rounded-2xl p-5 text-white flex flex-col gap-4">
          <div className="flex items-center justify-between pb-3 border-b border-slate-800">
            <span className="text-[11px] font-bold text-slate-400">PRIORITY COLLECTIONS PLANNER</span>
            <span className="text-brand-purple text-xs font-black">3 tasks pending</span>
          </div>
          <div className="flex flex-col gap-2.5">
            <div className="flex items-center justify-between text-xs bg-slate-950 p-3 rounded-lg border border-slate-800">
              <div>
                <span className="text-[9px] text-slate-500 font-extrabold block">HIGH DANGER PROFILE</span>
                <span className="font-bold">Apex Corp ($48,000)</span>
              </div>
              <button className="px-3 py-1 bg-brand-purple hover:bg-brand-purple-hover font-bold text-[10px] rounded">
                Send AI Reminder
              </button>
            </div>
            <div className="flex items-center justify-between text-xs bg-slate-950 p-3 rounded-lg border border-slate-800">
              <div>
                <span className="text-[9px] text-slate-500 font-extrabold block">PAST DUE 45 DAYS</span>
                <span className="font-bold">Alpha Tradings ($9,200)</span>
              </div>
              <span className="text-brand-emerald text-[10px] font-bold">Dunning Sent</span>
            </div>
          </div>
        </div>
      )
    }
  };

  return (
    <section className="w-full py-20 bg-slate-50 border-b border-slate-100" id="features">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-xs font-black uppercase tracking-widest text-brand-purple mb-2">Our Solutions Suite</h2>
          <p className="text-3xl font-extrabold text-slate-800 tracking-tight sm:text-4xl">
            The Complete Order-to-Cash Automation Platform
          </p>
          <p className="text-base text-slate-500 font-semibold mt-4">
            Replace fragmented manual processes with six cohesive, AI-accelerated accounts receivable models.
          </p>
        </div>

        {/* Tab Selection Row (Large screen grid, small screen horizontal scroll) */}
        <div className="flex overflow-x-auto lg:grid lg:grid-cols-6 gap-3 pb-4 mb-10 scrollbar-none border-b border-slate-200">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`flex-shrink-0 flex items-center justify-center gap-2.5 py-4 px-6 lg:px-2 rounded-xl text-sm font-bold border transition-all duration-300 cursor-pointer ${
                activeTab === tab.id
                  ? "bg-brand-purple border-brand-purple text-white shadow-lg"
                  : "bg-white border-slate-200 text-slate-600 hover:bg-slate-100 hover:text-slate-800"
              }`}
            >
              <span className="text-sm">{tab.icon}</span>
              <span>{tab.label}</span>
            </button>
          ))}
        </div>

        {/* Dynamic content card wrapper */}
        <div className="bg-white border border-slate-200 rounded-3xl p-8 lg:p-10 shadow-xl grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          
          {/* Left Block: Description & Metrics (Col 7) */}
          <div className="lg:col-span-7 flex flex-col gap-6 text-left">
            <span className="text-xs font-black text-brand-purple uppercase tracking-wider">{content[activeTab].title}</span>
            
            <h3 className="text-2xl sm:text-3xl font-extrabold text-slate-800 tracking-tight leading-tight">
              {content[activeTab].headline}
            </h3>
            
            <p className="text-sm sm:text-base text-slate-600 leading-relaxed font-medium">
              {content[activeTab].description}
            </p>

            {/* Checklist points */}
            <ul className="flex flex-col gap-3">
              {content[activeTab].points.map((pt, idx) => (
                <li key={idx} className="flex items-start gap-2.5 text-xs text-slate-600 font-semibold leading-relaxed">
                  <div className="w-4 h-4 rounded-full bg-brand-purple/10 flex items-center justify-center mt-0.5 flex-shrink-0 text-brand-purple text-[8px]">
                    <FaCheck />
                  </div>
                  <span>{pt}</span>
                </li>
              ))}
            </ul>

            {/* Metrics grids */}
            <div className="grid grid-cols-2 gap-4 pt-6 border-t border-slate-100 mt-2">
              {content[activeTab].metrics.map((met, idx) => (
                <div key={idx} className="bg-slate-50 border border-slate-100 p-4 rounded-2xl">
                  <span className="block text-2xl font-black text-slate-800">{met.val}</span>
                  <span className="text-xs font-bold text-slate-400 uppercase tracking-wide">{met.desc}</span>
                </div>
              ))}
            </div>

          </div>

          {/* Right Block: Simulated Dashboard UI Mockup (Col 5) */}
          <div className="lg:col-span-5 w-full flex flex-col justify-center">
            {content[activeTab].mockup}
            
            {/* View Full Product Link */}
            <Link 
              href="/contact"
              className="mt-6 flex items-center justify-center gap-1.5 text-sm font-extrabold text-brand-purple hover:underline self-center cursor-pointer"
            >
              Get detailed product demo
              <FaArrowRight className="text-xs" />
            </Link>
          </div>

        </div>

      </div>
    </section>
  );
}
