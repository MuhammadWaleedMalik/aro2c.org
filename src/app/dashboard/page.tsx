// src/app/dashboard/page.tsx
"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import ProtectedRoute from "@/components/ProtectedRoute";
import { useAuth } from "@/context/AuthContext";
import { useNotification } from "@/context/NotificationContext";
import {
  FaChartLine, FaFileInvoiceDollar, FaCoins, FaUserCheck,
  FaCreditCard, FaSignOutAlt, FaRobot, FaCheckCircle, FaBell,
  FaUser, FaTrashAlt, FaBan, FaShieldAlt, FaMapMarkerAlt, FaEnvelope,
  FaPhone, FaDatabase, FaLock, FaUsers, FaUnlock, FaSave,
  FaChevronRight,
} from "react-icons/fa";

function DashboardContent() {
  const { user, logout, updateUserSession } = useAuth();
  const { showNotification } = useNotification();
  const [activeTab, setActiveTab] = useState("overview");

  // Admin Dashboard States
  const [adminUsers, setAdminUsers] = useState<any[]>([]);
  const [loadingUsers, setLoadingUsers] = useState(false);
  const [siteContact, setSiteContact] = useState({
    email: "",
    phone: "",
    address: ""
  });
  const [savingContact, setSavingContact] = useState(false);

  // Standard User Mock Data
  const metrics = [
    { label: "Cash Reconciled Today", value: "$1,842,600", change: "+12.4%", icon: <FaCoins className="text-brand-emerald" /> },
    { label: "Open Invoices", value: "347", change: "-8 today", icon: <FaFileInvoiceDollar className="text-brand-purple" /> },
    { label: "DSO (Current)", value: "34 Days", change: "-3 vs last mo", icon: <FaChartLine className="text-blue-500" /> },
    { label: "Credit Apps Pending", value: "12", change: "5 auto-approved", icon: <FaUserCheck className="text-amber-500" /> },
  ];

  const transactions = [
    { id: "TXN-90281", customer: "Horizon Logistics", amount: "$48,200.00", status: "Matched", method: "Wire" },
    { id: "TXN-90282", customer: "Apex Corp", amount: "$12,500.00", status: "Pending Review", method: "ACH" },
    { id: "TXN-90283", customer: "CoreTech Solutions", amount: "$95,000.00", status: "Matched", method: "Virtual Card" },
    { id: "TXN-90284", customer: "Alpha Tradings", amount: "$6,800.00", status: "Dispute Filed", method: "Check" },
    { id: "TXN-90285", customer: "Beta Distributors", amount: "$34,100.00", status: "Matched", method: "Wire" },
  ];

  const alerts = [
    { text: "Autopilot sent dunning reminder to Apex Corp (Invoice #8921)", time: "2 mins ago" },
    { text: "Credit application from NovaTech Industries auto-approved ($150K)", time: "15 mins ago" },
    { text: "Wire deposit $95,000 matched to CoreTech invoices #20993-20994", time: "28 mins ago" },
  ];

  // Fetch admin dashboard details (Users and Contact parameters)
  const fetchAdminData = async () => {
    if (user?.role !== "admin") return;
    setLoadingUsers(true);
    try {
      // 1. Fetch Users
      const resUsers = await fetch("/api/admin/users");
      const dataUsers = await resUsers.json();
      if (resUsers.ok) {
        setAdminUsers(dataUsers.users);
      } else {
        showNotification(dataUsers.error || "Failed to load registered users.", "error");
      }
    } catch (err) {
      showNotification("Error connecting to admin console APIs.", "error");
    } finally {
      setLoadingUsers(false);
    }
  };

  const fetchContactInfo = async () => {
    try {
      const res = await fetch("/api/contact-info");
      const data = await res.json();
      if (res.ok) {
        setSiteContact(data);
      }
    } catch (err) {
      console.error("Error loading contact parameters", err);
    }
  };

  useEffect(() => {
    fetchContactInfo();
    if (user?.role === "admin") {
      fetchAdminData();
    }
  }, [user]);

  // Admin: Delete User
  const handleDeleteUser = async (userId: string) => {
    if (!window.confirm("Are you absolutely sure you want to permanently delete this user account? This cannot be undone.")) return;
    try {
      const res = await fetch(`/api/admin/users?userId=${userId}`, { method: "DELETE" });
      const data = await res.json();
      
      if (res.ok) {
        showNotification("User account permanently deleted from aro2c records.", "success");
        // Update user state session if deleted own or refresh registry list
        setAdminUsers(prev => prev.filter(u => u.id !== userId));
      } else {
        showNotification(data.error || "Failed to delete user.", "error");
      }
    } catch (err) {
      showNotification("Communication failure during deletion.", "error");
    }
  };

  // Admin: Toggle Suspend/Activate subscription package
  const handleToggleSuspend = async (targetUser: any) => {
    const isSuspended = targetUser.packageStatus === "suspended";
    const action = isSuspended ? "reactivate" : "suspend";
    const actionText = isSuspended ? "reactivate" : "suspend / seize";

    if (!window.confirm(`Are you sure you want to ${actionText} this user's package subscription?`)) return;

    try {
      const res = await fetch("/api/admin/suspend", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ userId: targetUser.id, action })
      });
      const data = await res.json();

      if (res.ok) {
        showNotification(`User package subscription set to ${isSuspended ? "Active" : "Suspended"}.`, "success");
        setAdminUsers(prev => prev.map(u => u.id === targetUser.id ? data.user : u));
      } else {
        showNotification(data.error || "Failed to change subscription status.", "error");
      }
    } catch (err) {
      showNotification("Communication error updating suspension state.", "error");
    }
  };

  // Admin: Save Contact Info overrides
  const handleSaveContactInfo = async (e: React.FormEvent) => {
    e.preventDefault();
    setSavingContact(true);
    try {
      const res = await fetch("/api/contact-info", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(siteContact)
      });
      const data = await res.json();

      if (res.ok) {
        showNotification("Dynamic global website contact parameters updated.", "success");
        setSiteContact(data.contactInfo);
      } else {
        showNotification(data.error || "Failed to update contact info.", "error");
      }
    } catch (err) {
      showNotification("Communication error updating contact parameter records.", "error");
    } finally {
      setSavingContact(false);
    }
  };

  // Standard User state helper
  const isSuspended = user?.role !== "admin" && user?.packageStatus === "suspended";
  const activePackage = user?.activePackage;

  // Render Admin Console Dashboard View
  if (user?.role === "admin") {
    const totalUsers = adminUsers.length;
    const basicPlans = adminUsers.filter(u => u.activePackage === "Basic").length;
    const standardPlans = adminUsers.filter(u => u.activePackage === "Standard").length;
    const premiumPlans = adminUsers.filter(u => u.activePackage === "Premium").length;
    const suspendedPlans = adminUsers.filter(u => u.packageStatus === "suspended").length;

    return (
      <div className="w-full min-h-screen bg-slate-100 pb-16">
        {/* Top Header Panel */}
        <div className="bg-slate-900 text-white px-6 py-4 flex items-center justify-between shadow-md">
          <div className="flex items-center gap-3">
            <Link href="/" className="flex items-center gap-2">
              <div className="w-6 h-6 rounded border-2 border-brand-emerald flex items-center justify-center transform rotate-45 bg-brand-emerald/10">
                <div className="w-2.5 h-2.5 border-t border-l border-brand-emerald"></div>
              </div>
              <span className="text-lg font-extrabold tracking-tight">aro2c</span>
            </Link>
            <span className="text-[10px] bg-brand-purple/20 text-brand-purple border border-brand-purple/30 rounded px-2.5 py-0.5 font-black uppercase tracking-wider flex items-center gap-1.5">
              <FaShieldAlt className="text-xs" /> System Admin Panel
            </span>
          </div>
          <div className="flex items-center gap-4">
            <div className="hidden sm:block text-right">
              <span className="block text-xs font-extrabold text-white">{user?.fullName}</span>
              <span className="block text-[9px] text-brand-emerald font-black uppercase tracking-widest">Root Administrator</span>
            </div>
            <button
              onClick={logout}
              className="flex items-center gap-1.5 bg-slate-800 hover:bg-red-950 hover:text-red-300 border border-slate-700 hover:border-red-900/50 text-xs font-bold px-3 py-2 rounded-lg transition-colors cursor-pointer"
            >
              <FaSignOutAlt /> Log Out
            </button>
          </div>
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 flex flex-col gap-8">
          
          {/* Admin Dashboard Telemetry Metrics */}
          <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
            <div className="bg-white border border-slate-200 rounded-2xl p-5 shadow-sm">
              <div className="flex items-center justify-between mb-2">
                <span className="text-[10px] font-black text-slate-400 uppercase tracking-wider">Registered Accounts</span>
                <FaUsers className="text-indigo-500 text-sm" />
              </div>
              <span className="block text-2xl font-black text-slate-800">{totalUsers}</span>
            </div>

            <div className="bg-white border border-slate-200 rounded-2xl p-5 shadow-sm">
              <div className="flex items-center justify-between mb-2">
                <span className="text-[10px] font-black text-slate-400 uppercase tracking-wider">Basic Packages</span>
                <FaCoins className="text-blue-500 text-sm" />
              </div>
              <span className="block text-2xl font-black text-slate-800">{basicPlans}</span>
            </div>

            <div className="bg-white border border-slate-200 rounded-2xl p-5 shadow-sm">
              <div className="flex items-center justify-between mb-2">
                <span className="text-[10px] font-black text-slate-400 uppercase tracking-wider">Standard Packages</span>
                <FaUserCheck className="text-brand-purple text-sm" />
              </div>
              <span className="block text-2xl font-black text-slate-800">{standardPlans}</span>
            </div>

            <div className="bg-white border border-slate-200 rounded-2xl p-5 shadow-sm">
              <div className="flex items-center justify-between mb-2">
                <span className="text-[10px] font-black text-slate-400 uppercase tracking-wider">Premium Packages</span>
                <FaCreditCard className="text-amber-500 text-sm" />
              </div>
              <span className="block text-2xl font-black text-slate-800">{premiumPlans}</span>
            </div>

            <div className="bg-white border border-slate-200 rounded-2xl p-5 shadow-sm col-span-2 md:col-span-1">
              <div className="flex items-center justify-between mb-2">
                <span className="text-[10px] font-black text-red-400 uppercase tracking-wider">Seized Packages</span>
                <FaBan className="text-red-500 text-sm" />
              </div>
              <span className="block text-2xl font-black text-red-600">{suspendedPlans}</span>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
            
            {/* User Management Module (Col 8) */}
            <div className="lg:col-span-8 bg-white border border-slate-200 rounded-3xl shadow-sm overflow-hidden flex flex-col justify-between">
              <div>
                <div className="p-5 border-b border-slate-100 flex items-center justify-between bg-slate-50/50">
                  <div>
                    <h2 className="text-sm font-extrabold text-slate-800 uppercase tracking-wider">Registered Users Registry</h2>
                    <span className="text-[10px] text-slate-400 font-semibold block mt-0.5">Manage user credentials, dunning roles, subscription models and package locks.</span>
                  </div>
                  <FaDatabase className="text-slate-400 text-sm" />
                </div>
                
                {loadingUsers ? (
                  <div className="py-20 text-center animate-pulse text-xs font-bold text-slate-400">
                    Querying vault databases...
                  </div>
                ) : adminUsers.length === 0 ? (
                  <div className="py-20 text-center text-xs font-bold text-slate-400">
                    No registered user accounts found in the database.
                  </div>
                ) : (
                  <div className="overflow-x-auto">
                    <table className="w-full text-xs text-left">
                      <thead>
                        <tr className="bg-slate-50 border-b border-slate-200 text-slate-400 font-bold uppercase tracking-wider select-none text-[10px]">
                          <th className="p-3">Profile Info</th>
                          <th className="p-3">Age & Experience</th>
                          <th className="p-3">Needs Description</th>
                          <th className="p-3">Active Subscription</th>
                          <th className="p-3 text-right">Actions</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-slate-100">
                        {adminUsers.map((u) => {
                          const hasCard = !!u.cardDetails;
                          return (
                            <tr key={u.id} className="hover:bg-slate-50 transition-colors">
                              {/* Display Profile */}
                              <td className="p-3">
                                <span className="block font-black text-slate-800">{u.fullName}</span>
                                <span className="block text-[10px] text-slate-500 font-bold mt-0.5">Email: {u.email}</span>
                                <span className="block text-[10px] text-slate-400 font-bold">Username: @{u.name}</span>
                              </td>
                              
                              {/* Age & Experience */}
                              <td className="p-3">
                                <span className="block font-bold text-slate-700">{u.age} yrs old</span>
                                <span className="block text-[10px] text-slate-500 font-bold">{u.experience} yrs exp</span>
                              </td>

                              {/* Needs / Profile Desc */}
                              <td className="p-3 max-w-[180px]">
                                <p className="text-[10px] font-semibold text-slate-500 leading-relaxed truncate" title={u.description}>
                                  {u.description || <span className="italic text-slate-350">No description provided</span>}
                                </p>
                              </td>

                              {/* Subscription Plans & Billing Card details */}
                              <td className="p-3">
                                {u.activePackage ? (
                                  <div className="flex flex-col gap-1">
                                    <div className="flex items-center gap-1.5">
                                      <span className="font-extrabold text-slate-800">{u.activePackage}</span>
                                      <span className={`text-[9px] px-1.5 py-0.5 rounded font-black uppercase tracking-wider ${
                                        u.packageStatus === "suspended"
                                          ? "bg-red-50 text-red-500 border border-red-200"
                                          : "bg-emerald-50 text-emerald-600 border border-emerald-200"
                                      }`}>
                                        {u.packageStatus}
                                      </span>
                                    </div>
                                    {hasCard && (
                                      <span className="text-[9px] text-slate-400 font-semibold tracking-wider block font-mono" title={`Holder: ${u.cardDetails.cardholderName}`}>
                                        Card: {u.cardDetails.cardNumber} ({u.cardDetails.expiry})
                                      </span>
                                    )}
                                  </div>
                                ) : (
                                  <span className="text-[10px] text-slate-400 font-semibold italic">No Package Subscribed</span>
                                )}
                              </td>

                              {/* User Management Actions */}
                              <td className="p-3 text-right">
                                <div className="inline-flex gap-2">
                                  {/* Toggle Package Lock */}
                                  {u.activePackage && (
                                    <button
                                      onClick={() => handleToggleSuspend(u)}
                                      className={`p-2 rounded-lg border transition-all cursor-pointer flex items-center justify-center text-xs ${
                                        u.packageStatus === "suspended"
                                          ? "border-emerald-250 bg-emerald-50 text-emerald-600 hover:bg-emerald-100"
                                          : "border-red-200 bg-red-50 text-red-500 hover:bg-red-100"
                                      }`}
                                      title={u.packageStatus === "suspended" ? "Reactivate package" : "Suspend (Seize) package"}
                                    >
                                      {u.packageStatus === "suspended" ? <FaUnlock /> : <FaBan />}
                                    </button>
                                  )}

                                  {/* Delete user account */}
                                  <button
                                    onClick={() => handleDeleteUser(u.id)}
                                    className="p-2 rounded-lg border border-slate-200 hover:border-red-200 bg-slate-50 hover:bg-red-50 text-slate-400 hover:text-red-500 transition-all cursor-pointer flex items-center justify-center text-xs"
                                    title="Permanently delete user profile"
                                  >
                                    <FaTrashAlt />
                                  </button>
                                </div>
                              </td>
                            </tr>
                          );
                        })}
                      </tbody>
                    </table>
                  </div>
                )}
              </div>
            </div>

            {/* Dynamic Website Information Editor (Col 4) */}
            <div className="lg:col-span-4 flex flex-col gap-6">
              
              {/* Site Details Editor Card */}
              <div className="bg-white border border-slate-200 rounded-3xl shadow-sm p-6 text-left flex flex-col gap-5">
                <div>
                  <h2 className="text-sm font-extrabold text-slate-800 uppercase tracking-wider flex items-center gap-1.5">
                    <FaMapMarkerAlt className="text-brand-purple text-xs" /> Dynamic Website Contact
                  </h2>
                  <span className="text-[10px] text-slate-400 font-semibold block mt-0.5">
                    Override the telephone line, headquarters physical location and email. Edits show globally instantly.
                  </span>
                </div>

                <form onSubmit={handleSaveContactInfo} className="flex flex-col gap-4">
                  {/* Global Email */}
                  <div className="flex flex-col gap-1">
                    <label className="text-[10px] font-black text-slate-400 uppercase tracking-wider">Dynamic Direct Email</label>
                    <div className="relative">
                      <FaEnvelope className="absolute left-3 top-3 text-slate-400 text-xs pointer-events-none" />
                      <input
                        type="email"
                        required
                        placeholder="contact@company.com"
                        value={siteContact.email}
                        onChange={(e) => setSiteContact({ ...siteContact, email: e.target.value })}
                        className="w-full pl-9 pr-4 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs font-semibold outline-none focus:border-brand-purple focus:bg-white transition-all text-slate-800"
                      />
                    </div>
                  </div>

                  {/* Global Telephone */}
                  <div className="flex flex-col gap-1">
                    <label className="text-[10px] font-black text-slate-400 uppercase tracking-wider">Dynamic Phone Hotline</label>
                    <div className="relative">
                      <FaPhone className="absolute left-3 top-3 text-slate-400 text-xs pointer-events-none" />
                      <input
                        type="text"
                        required
                        placeholder="+1 (800) 555-0199"
                        value={siteContact.phone}
                        onChange={(e) => setSiteContact({ ...siteContact, phone: e.target.value })}
                        className="w-full pl-9 pr-4 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs font-semibold outline-none focus:border-brand-purple focus:bg-white transition-all text-slate-800"
                      />
                    </div>
                  </div>

                  {/* Global Headquarters Address */}
                  <div className="flex flex-col gap-1">
                    <label className="text-[10px] font-black text-slate-400 uppercase tracking-wider">Headquarters Address</label>
                    <div className="relative">
                      <FaMapMarkerAlt className="absolute left-3 top-3 text-slate-400 text-xs pointer-events-none" />
                      <input
                        type="text"
                        required
                        placeholder="500 Howard St, San Francisco, CA"
                        value={siteContact.address}
                        onChange={(e) => setSiteContact({ ...siteContact, address: e.target.value })}
                        className="w-full pl-9 pr-4 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs font-semibold outline-none focus:border-brand-purple focus:bg-white transition-all text-slate-800"
                      />
                    </div>
                  </div>

                  <button
                    type="submit"
                    disabled={savingContact}
                    className="w-full py-3 bg-brand-purple hover:bg-brand-purple-hover text-white text-xs font-extrabold rounded-xl shadow hover:shadow-md transition-all flex items-center justify-center gap-2 cursor-pointer uppercase tracking-widest disabled:opacity-50"
                  >
                    <FaSave className="text-xs" />
                    {savingContact ? "Saving Edits..." : "Save Site Details"}
                  </button>
                </form>
              </div>

              {/* Active Security notice */}
              <div className="bg-[#eaf4ef] border border-brand-emerald/15 rounded-3xl p-5 text-left text-xs flex gap-3">
                <FaShieldAlt className="text-brand-emerald text-lg mt-0.5 flex-shrink-0" />
                <div>
                  <span className="font-extrabold text-slate-800 block">Encrypted Database Storage</span>
                  <p className="text-slate-600 font-semibold leading-relaxed mt-1">
                    Database overrides are verified via Node.js synchronous filesystem write calls. Cryptographic operations remain compliant.
                  </p>
                </div>
              </div>

            </div>

          </div>

        </div>
      </div>
    );
  }

  // Render User Dashboard View
  return (
    <div className="w-full min-h-screen bg-slate-100">
      {/* Dynamic Header Top Bar */}
      <div className="bg-slate-900 text-white px-6 py-4 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <Link href="/" className="flex items-center gap-2">
            <div className="w-6 h-6 rounded border-2 border-brand-emerald flex items-center justify-center transform rotate-45 bg-brand-emerald/10">
              <div className="w-2.5 h-2.5 border-t border-l border-brand-emerald"></div>
            </div>
            <span className="text-lg font-extrabold tracking-tight">aro2c</span>
          </Link>
          <span className="text-[10px] bg-brand-purple/20 text-brand-purple border border-brand-purple/30 rounded px-2 py-0.5 font-black uppercase tracking-wider">Dashboard</span>
        </div>
        <div className="flex items-center gap-4">
          <div className="hidden sm:flex items-center gap-2 text-xs font-bold text-slate-400">
            <FaBell className="text-brand-emerald" />
            <span>3 new alerts</span>
          </div>
          <div className="hidden sm:block text-right">
            <span className="block text-xs font-extrabold text-white">{user?.fullName}</span>
            <span className="block text-[9px] text-slate-400 font-bold">
              User Profile &middot; @{user?.name}
            </span>
          </div>
          <button
            onClick={logout}
            className="flex items-center gap-1.5 bg-slate-800 hover:bg-slate-700 text-xs font-bold px-3 py-2 rounded-lg transition-colors cursor-pointer"
          >
            <FaSignOutAlt /> Log Out
          </button>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 flex flex-col gap-6">

        {/* 1. SEIZED/SUSPENDED BILLING NOTICE LOCKOUT */}
        {isSuspended && (
          <div className="w-full bg-red-50 border-2 border-red-500/20 rounded-3xl p-6 sm:p-8 text-left shadow-lg flex flex-col md:flex-row gap-5 items-center justify-between animate-fade-in-up">
            <div className="flex gap-4 items-start">
              <div className="w-12 h-12 rounded-2xl bg-red-100 text-red-500 flex items-center justify-center flex-shrink-0 text-xl shadow-inner">
                <FaLock className="animate-pulse" />
              </div>
              <div className="flex flex-col gap-1">
                <h3 className="text-base font-extrabold text-red-950">Subscription Package Seized / Suspended</h3>
                <p className="text-xs text-red-700 font-bold leading-relaxed">
                  Your accounts receivable dashboard has been temporarily locked by the administrator. Premium AI cash applications, automated credit lines and autopilot dunning features are currently paused.
                </p>
                <span className="text-[10px] text-red-400 font-black tracking-wide uppercase mt-1">Please contact the billing representative at admin@gmail.com</span>
              </div>
            </div>
            <a
              href={`mailto:admin@gmail.com?subject=Reactivate aro2c account (@${user?.name})`}
              className="px-6 py-3 bg-red-600 hover:bg-red-700 text-white text-xs font-extrabold rounded-full transition-all shadow-md flex-shrink-0 uppercase tracking-wider"
            >
              Contact Administrator
            </a>
          </div>
        )}

        {/* 2. NO SUBSCRIPTION PACKAGE SELECTED NOTICE */}
        {!activePackage && !isSuspended && (
          <div className="w-full bg-gradient-to-r from-brand-purple/95 to-slate-900 text-white rounded-3xl p-6 sm:p-8 text-left shadow-2xl flex flex-col md:flex-row gap-5 items-center justify-between relative overflow-hidden animate-fade-in-up">
            <div className="absolute top-0 right-0 w-48 h-48 bg-brand-emerald/10 rounded-full blur-2xl pointer-events-none"></div>
            <div className="flex gap-4 items-start relative z-10">
              <div className="w-12 h-12 rounded-2xl bg-white/10 text-brand-emerald flex items-center justify-center flex-shrink-0 text-xl shadow">
                <FaCreditCard />
              </div>
              <div className="flex flex-col gap-1.5 max-w-xl">
                <h3 className="text-base font-extrabold text-slate-100">Activate order-to-cash platform automation</h3>
                <p className="text-xs text-slate-300 font-semibold leading-relaxed">
                  You are currently on our free trial sandbox. Upgrade to a premium plan to unlock 99.2% accurate AI cash application matching, autonomous Collections Autopilot, and instant bureau credit scoring approvals.
                </p>
              </div>
            </div>
            <Link
              href="/pricing"
              className="px-6 py-3 bg-brand-emerald hover:bg-brand-emerald/90 text-slate-900 text-xs font-black rounded-full transition-all shadow-lg hover:shadow-xl flex-shrink-0 uppercase tracking-widest relative z-10 flex items-center gap-1.5"
            >
              Choose Package <FaChevronRight className="text-[10px]" />
            </Link>
          </div>
        )}

        {/* 3. PLAN ACTIVE SUMMARY BOX */}
        {activePackage && !isSuspended && (
          <div className="w-full bg-white border border-slate-200 rounded-3xl p-5 shadow-sm text-left flex flex-col sm:flex-row gap-4 items-center justify-between">
            <div className="flex gap-3 items-center">
              <div className="w-10 h-10 rounded-xl bg-brand-emerald/10 text-brand-emerald flex items-center justify-center text-lg flex-shrink-0 shadow-inner">
                <FaCheckCircle />
              </div>
              <div className="flex flex-col">
                <span className="text-[9px] uppercase font-black text-slate-400 tracking-wider">Plan Active Status</span>
                <span className="text-sm font-extrabold text-slate-800">
                  Subscribed to the {activePackage} Package
                </span>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <span className="text-[10px] bg-brand-emerald/10 text-brand-emerald border border-brand-emerald/20 px-3 py-1 rounded-full font-black uppercase tracking-wider">
                Active & Secured
              </span>
              <Link
                href="/pricing"
                className="text-xs font-black text-brand-purple hover:underline"
              >
                Manage Plan &rarr;
              </Link>
            </div>
          </div>
        )}

        {/* Main Dashboard Workspace (Partially faded out if suspended) */}
        <div className={`transition-all duration-300 flex flex-col gap-6 ${isSuspended ? "opacity-30 pointer-events-none select-none filter blur-[1px]" : ""}`}>
          
          {/* Metrics Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {metrics.map((m, idx) => (
              <div key={idx} className="bg-white border border-slate-200 rounded-2xl p-5 shadow-sm hover:shadow-md transition-all text-left">
                <div className="flex items-center justify-between mb-3">
                  <span className="text-xs font-bold text-slate-400 uppercase tracking-wider">{m.label}</span>
                  <div className="w-8 h-8 rounded-lg bg-slate-50 flex items-center justify-center">{m.icon}</div>
                </div>
                <span className="block text-2xl font-black text-slate-800">{m.value}</span>
                <span className="text-xs font-bold text-brand-emerald mt-1 block">{m.change}</span>
              </div>
            ))}
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            
            {/* Transactions Table (Col 8) */}
            <div className="lg:col-span-8 bg-white border border-slate-200 rounded-2xl shadow-sm overflow-hidden">
              <div className="p-5 border-b border-slate-100 flex items-center justify-between">
                <h2 className="text-sm font-extrabold text-slate-800 uppercase tracking-wider text-left">Recent Transactions</h2>
                <div className="flex gap-2">
                  {["overview", "disputes", "pending"].map(tab => (
                    <button
                      key={tab}
                      onClick={() => setActiveTab(tab)}
                      className={`px-3 py-1 rounded-lg text-[11px] font-bold transition-all cursor-pointer ${
                        activeTab === tab ? "bg-brand-purple text-white" : "bg-slate-100 text-slate-500 hover:bg-slate-200"
                      }`}
                    >
                      {tab.charAt(0).toUpperCase() + tab.slice(1)}
                    </button>
                  ))}
                </div>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full text-xs">
                  <thead>
                    <tr className="bg-slate-50 border-b border-slate-200 text-slate-400 font-bold uppercase tracking-wider text-left">
                      <th className="p-3">ID</th>
                      <th className="p-3">Customer</th>
                      <th className="p-3">Amount</th>
                      <th className="p-3">Method</th>
                      <th className="p-3">Status</th>
                    </tr>
                  </thead>
                  <tbody>
                    {transactions.map((tx, idx) => (
                      <tr key={idx} className="border-t border-slate-100 hover:bg-slate-50 transition-colors text-left">
                        <td className="p-3 font-bold text-slate-600">{tx.id}</td>
                        <td className="p-3 font-bold text-slate-800">{tx.customer}</td>
                        <td className="p-3 font-extrabold text-slate-800">{tx.amount}</td>
                        <td className="p-3 text-slate-500 font-semibold">{tx.method}</td>
                        <td className="p-3">
                          <span className={`px-2 py-0.5 rounded text-[10px] font-black uppercase ${
                            tx.status === "Matched" ? "bg-brand-emerald/10 text-brand-emerald" :
                            tx.status === "Dispute Filed" ? "bg-red-50 text-red-500" :
                            "bg-amber-50 text-amber-600"
                          }`}>
                            {tx.status}
                          </span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            {/* Activity Feed (Col 4) */}
            <div className="lg:col-span-4 bg-white border border-slate-200 rounded-2xl shadow-sm p-5 flex flex-col gap-4 text-left">
              <div className="flex items-center justify-between">
                <h2 className="text-sm font-extrabold text-slate-800 uppercase tracking-wider">Autopilot Activity</h2>
                <FaRobot className="text-brand-purple" />
              </div>
              <div className="flex flex-col gap-3">
                {alerts.map((a, idx) => (
                  <div key={idx} className="flex items-start gap-2.5 text-xs">
                    <div className="w-2 h-2 rounded-full bg-brand-emerald mt-1.5 flex-shrink-0"></div>
                    <div>
                      <p className="font-semibold text-slate-700 leading-relaxed">{a.text}</p>
                      <span className="text-[10px] text-slate-400 font-bold">{a.time}</span>
                    </div>
                  </div>
                ))}
              </div>
              <Link
                href="/products/collections"
                className="mt-auto w-full text-center py-2.5 bg-slate-50 hover:bg-slate-100 text-xs font-bold text-slate-600 rounded-xl border border-slate-200 transition-all block"
              >
                View All Collections Activity
              </Link>
            </div>

          </div>

          {/* Quick Actions Panel */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mt-2">
            <Link href="/products/credit-management" className="bg-white border border-slate-200 rounded-2xl p-5 text-center hover:shadow-md hover:-translate-y-0.5 transition-all block">
              <FaUserCheck className="text-xl text-brand-purple mx-auto mb-2" />
              <span className="text-xs font-extrabold text-slate-800 block">Credit Management</span>
            </Link>
            <Link href="/products/cash-application" className="bg-white border border-slate-200 rounded-2xl p-5 text-center hover:shadow-md hover:-translate-y-0.5 transition-all block">
              <FaCoins className="text-xl text-amber-500 mx-auto mb-2" />
              <span className="text-xs font-extrabold text-slate-800 block">Cash Application</span>
            </Link>
            <Link href="/products/payments-network" className="bg-white border border-slate-200 rounded-2xl p-5 text-center hover:shadow-md hover:-translate-y-0.5 transition-all block">
              <FaCreditCard className="text-xl text-blue-500 mx-auto mb-2" />
              <span className="text-xs font-extrabold text-slate-800 block">Payments Network</span>
            </Link>
            <Link href="/pricing" className="bg-white border border-slate-200 rounded-2xl p-5 text-center hover:shadow-md hover:-translate-y-0.5 transition-all block">
              <FaCheckCircle className="text-xl text-brand-emerald mx-auto mb-2" />
              <span className="text-xs font-extrabold text-slate-800 block">Manage Subscriptions</span>
            </Link>
          </div>

        </div>

      </div>
    </div>
  );
}

export default function DashboardPage() {
  return (
    <ProtectedRoute>
      <DashboardContent />
    </ProtectedRoute>
  );
}
