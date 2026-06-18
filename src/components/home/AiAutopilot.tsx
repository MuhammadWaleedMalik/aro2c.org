// src/components/home/AiAutopilot.tsx
"use client";

import React, { useState } from "react";
import { FaRobot, FaPaperPlane, FaUser, FaCheck, FaExclamationTriangle, FaHourglassHalf } from "react-icons/fa";

export default function AiAutopilot() {
  const [activeScenario, setActiveScenario] = useState("remind");

  const scenarios = [
    { id: "remind", label: "Remind Late Payer", icon: "✉️" },
    { id: "dispute", label: "Resolve Short-Pay Dispute", icon: "⚖️" },
    { id: "pdf", label: "Scan Scanned Remittance PDF", icon: "📄" },
  ];

  const chatLogs: Record<string, {
    userPrompt: string;
    aiResponse: React.ReactNode;
    status: string;
    savings: string;
  }> = {
    remind: {
      userPrompt: "Draft a firm but polite reminder email to Apex Ltd who is 15 days past due on Invoice #8921. Reference their typical payment schedules.",
      status: "COMPLETED IN 1.2s",
      savings: "Saves 15 mins of agent research",
      aiResponse: (
        <div className="flex flex-col gap-2.5">
          <p className="text-slate-300">
            Checking payment habits... Apex Ltd typically pays on Friday afternoons via ACH. I have prepared the following draft:
          </p>
          <div className="bg-slate-900 border border-slate-800 rounded-xl p-3.5 text-xs font-semibold text-slate-300 leading-relaxed">
            <span className="block text-slate-500 font-extrabold uppercase mb-1">Subject: Open Invoice #8921 - Apex Ltd</span>
            Dear Accounts Payable Team,<br /><br />
            Our records indicate that Invoice #8921 ($48,150.00), issued on April 10, is now 15 days past due. <br /><br />
            We understand that your team usually schedules bank payments on Friday afternoons. If it would be helpful, you can authorize payment instantly using our secure ACH gateway by clicking below. Please let us know if there is anything we can assist with.
          </div>
          <button className="bg-brand-emerald text-slate-950 font-black text-xs py-2 rounded-lg mt-1 hover:bg-brand-emerald-hover transition-colors">
            Approve & Send Draft Automatically
          </button>
        </div>
      )
    },
    dispute: {
      userPrompt: "Resolve the dispute from client Omega Distributors who short-paid Invoice #7741 by $1,200.00, citing damaged freight items.",
      status: "ROUTED & FILED IN 2.1s",
      savings: "Saves 4 hours of phone inquiries",
      aiResponse: (
        <div className="flex flex-col gap-2.5">
          <p className="text-slate-300">
            Scanning shipping manifests... I found matching Bill of Lading #BOL-990 where item #D-12 was reported crushed by freight carriers. 
          </p>
          <div className="flex flex-col gap-2 bg-slate-900 border border-slate-800 rounded-xl p-3 text-xs">
            <div className="flex justify-between text-slate-400">
              <span>Original Invoice #7741</span>
              <span>$12,000.00</span>
            </div>
            <div className="flex justify-between text-slate-400 border-t border-slate-900 pt-1.5">
              <span>Short Payment Amount</span>
              <span>$10,800.00</span>
            </div>
            <div className="flex justify-between text-brand-emerald font-bold border-t border-slate-900 pt-1.5">
              <span>Damaged Claim Match (BOL-990)</span>
              <span>$1,200.00 (100% Match)</span>
            </div>
          </div>
          <p className="text-xs text-slate-400 italic">
            Action taken: Autopilot generated a matching credit memo ($1,200) inside NetSuite ERP and updated Omega's balance as fully resolved.
          </p>
        </div>
      )
    },
    pdf: {
      userPrompt: "Process this scanned image file of a remittance advice check received from Client Beta Logistics.",
      status: "PARSED IN 1.8s",
      savings: "Eliminates manual ERP entering",
      aiResponse: (
        <div className="flex flex-col gap-2.5">
          <p className="text-slate-300">
            Applying OCR scanner... Extracted Check #CHK-88392 for $35,000.00. remitted invoices detected:
          </p>
          <div className="flex flex-col gap-2 bg-slate-900 border border-slate-800 rounded-xl p-3 text-xs">
            <div className="flex items-center justify-between text-brand-emerald font-bold">
              <span>Match Invoice #90112</span>
              <span>$20,000.00 (Match: 100%)</span>
            </div>
            <div className="flex items-center justify-between text-brand-emerald font-bold border-t border-slate-900 pt-1.5">
              <span>Match Invoice #90113</span>
              <span>$15,000.00 (Match: 100%)</span>
            </div>
          </div>
          <div className="bg-brand-purple/20 border border-brand-purple/20 rounded-lg p-2.5 text-center text-xs">
            <span className="font-extrabold text-white">Reconciliation Action:</span>
            <span className="block text-slate-300 mt-0.5">Payment reconciled and posted to SAP ERP database. Ledger balanced!</span>
          </div>
        </div>
      )
    }
  };

  return (
    <section className="w-full py-20 bg-slate-900 text-white relative overflow-hidden" id="autopilot">
      {/* Decorative Blur Backgrounds */}
      <div className="absolute top-0 right-0 w-[400px] h-[400px] bg-brand-purple/10 rounded-full blur-[120px] pointer-events-none"></div>
      <div className="absolute bottom-0 left-0 w-[300px] h-[300px] bg-brand-emerald/5 rounded-full blur-[100px] pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Left Block: Description (Col 5) */}
          <div className="lg:col-span-5 flex flex-col gap-6 text-left">
            <div className="inline-flex items-center gap-2 bg-brand-purple/20 border border-brand-purple/30 rounded-full px-4.5 py-1.5 w-fit">
              <FaRobot className="text-brand-purple text-xs" />
              <span className="text-xs font-black tracking-widest text-brand-purple uppercase">aro2c Autopilot</span>
            </div>

            <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight">
              Meet Autopilot. Your Autonomous AR Specialist.
            </h2>

            <p className="text-sm sm:text-base text-slate-300 leading-relaxed font-semibold">
              Unlike traditional accounts receivable bots that simply send nagging reminder emails, aro2c Autopilot possesses deep contextual awareness of transaction histories and buyer habits. It makes intelligent decisions, files credit lines, parses scanned checks, and updates your ERP systems automatically.
            </p>

            {/* Checklist */}
            <div className="flex flex-col gap-3.5 pt-2">
              <div className="flex items-start gap-3 text-xs text-slate-300">
                <div className="w-5 h-5 rounded-full bg-brand-emerald/10 text-brand-emerald flex items-center justify-center flex-shrink-0 mt-0.5">
                  <FaCheck />
                </div>
                <div>
                  <span className="font-bold text-white block">Understands Natural Prompts</span>
                  <span className="text-slate-400">Ask simple questions about credit limits or past invoice payouts.</span>
                </div>
              </div>
              
              <div className="flex items-start gap-3 text-xs text-slate-300">
                <div className="w-5 h-5 rounded-full bg-brand-emerald/10 text-brand-emerald flex items-center justify-center flex-shrink-0 mt-0.5">
                  <FaCheck />
                </div>
                <div>
                  <span className="font-bold text-white block">Continuous Multi-Source Sync</span>
                  <span className="text-slate-400">Pulls banking wire feeds, AP system reports, and credit agency scores.</span>
                </div>
              </div>
            </div>

          </div>

          {/* Right Block: Interactive AI Chat Sandbox Console (Col 7) */}
          <div className="lg:col-span-7 w-full">
            <div className="bg-slate-950 rounded-2xl border border-slate-800 p-5 shadow-2xl relative overflow-hidden flex flex-col gap-4">
              
              {/* Console header */}
              <div className="flex justify-between items-center pb-3.5 border-b border-slate-800">
                <div className="flex items-center gap-2">
                  <div className="w-8 h-8 rounded-full bg-brand-purple flex items-center justify-center text-sm">
                    <FaRobot />
                  </div>
                  <div>
                    <span className="block text-xs font-black text-white">aro2c Autopilot Core</span>
                    <span className="text-[10px] text-slate-500 font-extrabold uppercase">{chatLogs[activeScenario].status}</span>
                  </div>
                </div>
                
                <div className="bg-brand-emerald/10 text-brand-emerald border border-brand-emerald/20 text-[10px] font-bold rounded px-2 py-0.5">
                  {chatLogs[activeScenario].savings}
                </div>
              </div>

              {/* Scenario Toggles */}
              <div className="grid grid-cols-3 gap-2">
                {scenarios.map((scen) => (
                  <button
                    key={scen.id}
                    onClick={() => setActiveScenario(scen.id)}
                    className={`p-2.5 rounded-xl border text-xs font-bold transition-all cursor-pointer ${
                      activeScenario === scen.id
                        ? "bg-brand-purple border-brand-purple text-white shadow-md"
                        : "bg-slate-900 border-slate-800 text-slate-400 hover:border-slate-700 hover:text-white"
                    }`}
                  >
                    <span className="block text-base mb-1">{scen.icon}</span>
                    <span className="line-clamp-1">{scen.label}</span>
                  </button>
                ))}
              </div>

              {/* Chat Bubble Container */}
              <div className="flex flex-col gap-4 py-3 min-h-[220px]">
                {/* User Prompt */}
                <div className="flex items-start gap-3 bg-slate-900 p-3.5 rounded-2xl border border-slate-800 max-w-[85%] self-start">
                  <div className="w-7 h-7 rounded-full bg-slate-800 flex items-center justify-center text-slate-400 flex-shrink-0 text-xs">
                    <FaUser />
                  </div>
                  <p className="text-xs font-semibold text-slate-300 leading-relaxed">
                    {chatLogs[activeScenario].userPrompt}
                  </p>
                </div>

                {/* AI Response */}
                <div className="flex items-start gap-3 bg-brand-purple/5 p-4 rounded-2xl border border-brand-purple/10 max-w-[90%] self-end">
                  <div className="w-7 h-7 rounded-full bg-brand-purple flex items-center justify-center text-white flex-shrink-0 text-xs mt-0.5">
                    <FaRobot />
                  </div>
                  <div className="text-xs leading-relaxed font-semibold text-slate-200 w-full">
                    {chatLogs[activeScenario].aiResponse}
                  </div>
                </div>
              </div>

              {/* Sandbox Mock Input Bar */}
              <div className="mt-2 flex gap-2 items-center bg-slate-900 border border-slate-800 rounded-xl px-3 py-2 text-xs text-slate-500">
                <FaRobot className="text-brand-purple text-sm animate-pulse" />
                <input 
                  type="text" 
                  readOnly 
                  placeholder="Select a scenario above to command Autopilot..." 
                  className="bg-transparent border-none outline-none w-full text-slate-400"
                />
                <button className="w-8 h-8 rounded-lg bg-brand-purple text-white flex items-center justify-center flex-shrink-0">
                  <FaPaperPlane className="text-xs" />
                </button>
              </div>

            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
