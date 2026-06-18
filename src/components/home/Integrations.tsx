// src/components/home/Integrations.tsx
"use client";

import React from "react";
import { FaDatabase, FaExchangeAlt, FaPlug, FaLock } from "react-icons/fa";

export default function Integrations() {
  const erps = [
    { name: "Oracle NetSuite", desc: "Native API connector supporting real-time customer invoice sync and ledger clearing.", status: "Certified Connector" },
    { name: "SAP S/4HANA", desc: "Robust enterprise bridge for complex double-entry GL journal ledger reconciliations.", status: "SAP Partner Built" },
    { name: "Microsoft Dynamics", desc: "Automated ledger updates spanning Business Central and Dynamics 365 Operations.", status: "Direct Integration" },
    { name: "Oracle ERP Cloud", desc: "Direct payment network posting to Oracle General Ledger dashboards.", status: "Validated Adapter" },
    { name: "Sage Intacct", desc: "Ideal for mid-market wholesalers to sync online credit scores and dunning cycles.", status: "Quick Install" },
    { name: "QuickBooks Enterprise", desc: "Frictionless setup for smaller distributors to accept ACH and cards instantly.", status: "Plug & Play" },
  ];

  return (
    <section className="w-full py-20 bg-white border-b border-slate-100" id="integrations">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Left Block: Core value of integrations (Col 5) */}
          <div className="lg:col-span-5 flex flex-col gap-6 text-left">
            <div className="inline-flex items-center gap-2 bg-indigo-50 border border-indigo-100/50 rounded-full px-4.5 py-1.5 w-fit">
              <FaPlug className="text-brand-purple text-xs" />
              <span className="text-xs font-black tracking-widest text-brand-purple uppercase">ERP CONNECTIVITY</span>
            </div>

            <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-slate-800 leading-tight">
              Integrates Seamlessly With Your Existing ERP
            </h2>

            <p className="text-sm sm:text-base text-slate-600 leading-relaxed font-semibold">
              No expensive migration or custom coding required. aro2c features direct API bridges to over 200 leading financial ERP platforms, letting our AI read billing lists and write cash entries back instantly.
            </p>

            <div className="flex flex-col gap-4 mt-2">
              <div className="flex gap-3 items-start text-xs text-slate-600">
                <div className="w-8 h-8 rounded-lg bg-slate-50 border border-slate-200 flex items-center justify-center text-sm flex-shrink-0 text-slate-500">
                  <FaDatabase />
                </div>
                <div>
                  <span className="font-extrabold text-slate-800 block">Bi-Directional Auto Sync</span>
                  <span className="text-slate-500 font-semibold leading-relaxed">Changes in customer ledger accounts post to both systems in real-time.</span>
                </div>
              </div>
              
              <div className="flex gap-3 items-start text-xs text-slate-600">
                <div className="w-8 h-8 rounded-lg bg-slate-50 border border-slate-200 flex items-center justify-center text-sm flex-shrink-0 text-slate-500">
                  <FaLock />
                </div>
                <div>
                  <span className="font-extrabold text-slate-800 block">SOC-2 Type II Secure</span>
                  <span className="text-slate-500 font-semibold leading-relaxed">Enterprise-grade encryption filters all data interactions securely.</span>
                </div>
              </div>
            </div>

          </div>

          {/* Right Block: ERP list grid (Col 7) */}
          <div className="lg:col-span-7 w-full grid grid-cols-1 sm:grid-cols-2 gap-4">
            {erps.map((erp, idx) => (
              <div 
                key={idx}
                className="bg-slate-50 border border-slate-200/60 rounded-2xl p-5 hover:bg-white hover:shadow-xl hover:border-brand-purple/20 transition-all duration-300 group flex flex-col justify-between min-h-[170px]"
              >
                <div>
                  <div className="flex justify-between items-center mb-3">
                    <span className="text-base font-black text-slate-800 tracking-tight group-hover:text-brand-purple transition-all">
                      {erp.name}
                    </span>
                    <div className="w-2 h-2 rounded-full bg-brand-emerald"></div>
                  </div>
                  <p className="text-xs text-slate-500 font-semibold leading-relaxed mb-4">
                    {erp.desc}
                  </p>
                </div>
                <div className="bg-slate-100 text-slate-500 font-extrabold text-[9px] rounded-md px-2.5 py-1 w-fit group-hover:bg-brand-purple/5 group-hover:text-brand-purple transition-all uppercase tracking-wider">
                  {erp.status}
                </div>
              </div>
            ))}
          </div>

        </div>

      </div>
    </section>
  );
}
