// src/app/contact/page.tsx
"use client";

import React, { useState, useEffect } from "react";
import { FaCheckCircle, FaBuilding, FaUser, FaEnvelope, FaSlidersH, FaServer, FaMapMarkerAlt, FaPhone } from "react-icons/fa";

export default function ContactPage() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    company: "",
    erp: "netsuite",
    volume: "10m",
  });
  const [submitted, setSubmitted] = useState(false);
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
      .catch(err => console.error("Error fetching contact info on contact page:", err));
  }, []);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (formData.name && formData.email && formData.company) {
      setSubmitted(true);
    }
  };

  return (
    <div className="w-full min-h-screen bg-slate-50 py-16 px-4 sm:px-6 lg:px-8 relative overflow-hidden">
      {/* Background shapes */}
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-brand-purple/5 rounded-full blur-[120px] pointer-events-none"></div>
      <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-brand-emerald/5 rounded-full blur-[100px] pointer-events-none"></div>

      <div className="max-w-4xl mx-auto bg-white border border-slate-200 shadow-2xl rounded-3xl p-8 lg:p-12 relative z-10 animate-fade-in-up">
        
        {!submitted ? (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
            
            {/* Left: Info details (Col 5) */}
            <div className="lg:col-span-5 flex flex-col gap-6 text-left">
              <span className="text-xs font-black tracking-widest text-brand-purple uppercase">Schedule a Demo</span>
              <h1 className="text-3xl font-extrabold text-slate-800 leading-tight">
                Unlock Free AR Diagnostics
              </h1>
              <p className="text-sm text-slate-500 font-semibold leading-relaxed">
                Connect with our expert team to review your credit approvals, dunning logs, and cash receipt processing times. 
              </p>

              <div className="flex flex-col gap-4 mt-2">
                <div className="flex items-center gap-3 text-xs font-bold text-slate-600">
                  <div className="w-6 h-6 rounded-full bg-brand-emerald/10 text-brand-emerald flex items-center justify-center flex-shrink-0">
                    <FaCheckCircle />
                  </div>
                  <span>Detailed 4-Point DSO Analysis</span>
                </div>
                <div className="flex items-center gap-3 text-xs font-bold text-slate-600">
                  <div className="w-6 h-6 rounded-full bg-brand-emerald/10 text-brand-emerald flex items-center justify-center flex-shrink-0">
                    <FaCheckCircle />
                  </div>
                  <span>Custom ERP Compatibility Check</span>
                </div>
                <div className="flex items-center gap-3 text-xs font-bold text-slate-600">
                  <div className="w-6 h-6 rounded-full bg-brand-emerald/10 text-brand-emerald flex items-center justify-center flex-shrink-0">
                    <FaCheckCircle />
                  </div>
                  <span>Platform Sandbox Tour Access</span>
                </div>
              </div>

              {/* Dynamic Headquarters Info Card */}
              <div className="mt-4 p-4 rounded-2xl bg-slate-50 border border-slate-200 flex flex-col gap-3 text-xs">
                <span className="font-extrabold uppercase tracking-wider text-slate-400">Headquarters & Support</span>
                
                <div className="flex items-start gap-2">
                  <FaMapMarkerAlt className="text-brand-emerald mt-0.5" />
                  <div className="flex flex-col">
                    <span className="font-bold text-slate-700">Office Address</span>
                    <span className="text-slate-500">{contact.address}</span>
                  </div>
                </div>

                <div className="flex items-start gap-2">
                  <FaEnvelope className="text-brand-purple mt-0.5" />
                  <div className="flex flex-col">
                    <span className="font-bold text-slate-700">Email Address</span>
                    <a href={`mailto:${contact.email}`} className="text-brand-purple font-extrabold hover:underline">{contact.email}</a>
                  </div>
                </div>

                <div className="flex items-start gap-2">
                  <FaPhone className="text-slate-400 mt-0.5" />
                  <div className="flex flex-col">
                    <span className="font-bold text-slate-700">Phone Hotline</span>
                    <a href={`tel:${contact.phone}`} className="text-slate-600 font-extrabold hover:text-slate-800">{contact.phone}</a>
                  </div>
                </div>
              </div>
            </div>

            {/* Right: Form (Col 7) */}
            <form onSubmit={handleSubmit} className="lg:col-span-7 flex flex-col gap-5">
              <div className="flex flex-col gap-1 text-left">
                <label className="text-xs font-bold text-slate-500 uppercase">Contact Name</label>
                <div className="relative">
                  <FaUser className="absolute left-3.5 top-3.5 text-slate-400 text-sm" />
                  <input 
                    type="text" 
                    required
                    placeholder="Enter your name" 
                    value={formData.name}
                    onChange={(e) => setFormData({...formData, name: e.target.value})}
                    className="w-full pl-10 pr-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-sm font-semibold outline-none focus:border-brand-purple focus:bg-white transition-all text-slate-800"
                  />
                </div>
              </div>

              <div className="flex flex-col gap-1 text-left">
                <label className="text-xs font-bold text-slate-500 uppercase">Business Email</label>
                <div className="relative">
                  <FaEnvelope className="absolute left-3.5 top-3.5 text-slate-400 text-sm" />
                  <input 
                    type="email" 
                    required
                    placeholder="name@company.com" 
                    value={formData.email}
                    onChange={(e) => setFormData({...formData, email: e.target.value})}
                    className="w-full pl-10 pr-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-sm font-semibold outline-none focus:border-brand-purple focus:bg-white transition-all text-slate-800"
                  />
                </div>
              </div>

              <div className="flex flex-col gap-1 text-left">
                <label className="text-xs font-bold text-slate-500 uppercase">Company Name</label>
                <div className="relative">
                  <FaBuilding className="absolute left-3.5 top-3.5 text-slate-400 text-sm" />
                  <input 
                    type="text" 
                    required
                    placeholder="Enter business name" 
                    value={formData.company}
                    onChange={(e) => setFormData({...formData, company: e.target.value})}
                    className="w-full pl-10 pr-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-sm font-semibold outline-none focus:border-brand-purple focus:bg-white transition-all text-slate-800"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="flex flex-col gap-1 text-left">
                  <label className="text-xs font-bold text-slate-500 uppercase">Active ERP System</label>
                  <div className="relative">
                    <FaServer className="absolute left-3.5 top-3.5 text-slate-400 text-sm pointer-events-none" />
                    <select 
                      value={formData.erp}
                      onChange={(e) => setFormData({...formData, erp: e.target.value})}
                      className="w-full pl-10 pr-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-sm font-semibold outline-none focus:border-brand-purple focus:bg-white transition-all text-slate-700 appearance-none cursor-pointer"
                    >
                      <option value="netsuite">NetSuite</option>
                      <option value="sap">SAP</option>
                      <option value="dynamics">MS Dynamics</option>
                      <option value="oracle">Oracle Cloud</option>
                      <option value="sage">Sage Intacct</option>
                      <option value="other">Other / Custom</option>
                    </select>
                  </div>
                </div>

                <div className="flex flex-col gap-1 text-left">
                  <label className="text-xs font-bold text-slate-500 uppercase">Monthly Invoice Volume</label>
                  <div className="relative">
                    <FaSlidersH className="absolute left-3.5 top-3.5 text-slate-400 text-sm pointer-events-none" />
                    <select 
                      value={formData.volume}
                      onChange={(e) => setFormData({...formData, volume: e.target.value})}
                      className="w-full pl-10 pr-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-sm font-semibold outline-none focus:border-brand-purple focus:bg-white transition-all text-slate-700 appearance-none cursor-pointer"
                    >
                      <option value="1m">&lt; $5M / Month</option>
                      <option value="10m">$5M - $25M / Month</option>
                      <option value="50m">$25M - $100M / Month</option>
                      <option value="100m">&gt; $100M / Month</option>
                    </select>
                  </div>
                </div>
              </div>

              <button 
                type="submit"
                className="w-full py-4 mt-2 bg-brand-purple hover:bg-brand-purple-hover text-white font-extrabold text-sm rounded-full shadow-lg hover:shadow-xl transition-all duration-300 uppercase tracking-widest cursor-pointer"
              >
                Submit Demo Request
              </button>
            </form>

          </div>
        ) : (
          <div className="text-center py-10 flex flex-col gap-5 max-w-lg mx-auto">
            <div className="w-16 h-16 rounded-full bg-brand-emerald/10 text-brand-emerald flex items-center justify-center text-3xl mx-auto shadow-inner">
              <FaCheckCircle className="animate-bounce" />
            </div>
            <h2 className="text-2xl font-black text-slate-800 tracking-tight">
              Request Filed Successfully!
            </h2>
            <p className="text-sm text-slate-600 font-semibold leading-relaxed">
              Hi <span className="text-brand-purple font-extrabold">{formData.name}</span>! We've received your request for <span className="font-extrabold text-slate-800">{formData.company}</span>. 
            </p>
            <div className="bg-slate-50 border border-slate-200/80 rounded-2xl p-5 text-left text-xs flex flex-col gap-2.5">
              <span className="font-extrabold uppercase tracking-widest text-slate-400 block pb-1 border-b border-slate-200">Personalized Insights</span>
              <div className="flex justify-between">
                <span className="text-slate-500 font-bold">Compatible ERP Connection:</span>
                <span className="text-brand-purple font-extrabold uppercase">{formData.erp} adapter active</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-500 font-bold">Calculated DSO Target:</span>
                <span className="text-brand-emerald font-extrabold">Reduce by 12-18 days</span>
              </div>
            </div>
            <p className="text-xs text-slate-400 font-bold">
              An account representative will connect within 4 hours to activate your sandbox credentials.
            </p>
          </div>
        )}

      </div>
    </div>
  );
}
