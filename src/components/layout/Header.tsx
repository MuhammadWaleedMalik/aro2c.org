// src/components/layout/Header.tsx
"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useAuth } from "@/context/AuthContext";
import {
  FaSearch,
  FaChevronDown,
  FaBars,
  FaTimes,
  FaCreditCard,
  FaFileInvoiceDollar,
  FaCoins,
  FaUserCheck,
  FaChartBar,
  FaLaptopCode,
  FaBuilding,
  FaUsers,
  FaBriefcase,
  FaSignInAlt,
  FaUser,
  FaSignOutAlt,
  FaShieldAlt,
} from "react-icons/fa";

export default function Header() {
  const [isOpen, setIsOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState<string | null>(null);
  const [scrolled, setScrolled] = useState(false);
  const pathname = usePathname();
  const { user, isAuthenticated, logout } = useAuth();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const closeAll = () => {
    setIsOpen(false);
    setActiveDropdown(null);
  };

  const productItems = [
    { title: "Credit Management", desc: "Automate online credit applications & risk scoring.", icon: <FaUserCheck className="text-emerald-500" />, href: "/products/credit-management" },
    { title: "B2B eCommerce", desc: "Premium online web store designed for modern purchasing.", icon: <FaLaptopCode className="text-indigo-500" />, href: "/products/ecommerce" },
    { title: "Invoicing", desc: "Automate invoice generation and multi-channel delivery.", icon: <FaFileInvoiceDollar className="text-blue-500" />, href: "/products/automated-invoicing" },
    { title: "Payments Network", desc: "Accept cards and ACH through touchless transaction corridors.", icon: <FaCreditCard className="text-purple-500" />, href: "/products/payments-network" },
    { title: "Cash Application", desc: "High-accuracy AI matching of incoming checks & ACH.", icon: <FaCoins className="text-amber-500" />, href: "/products/cash-application" },
    { title: "Collections Management", desc: "AI dunning strategies and portfolio tracking dashboards.", icon: <FaChartBar className="text-rose-500" />, href: "/products/collections" },
  ];

  const industryItems = [
    { title: "Manufacturing", desc: "Streamline raw material supply invoicing and bulk collections.", href: "/industries/manufacturing" },
    { title: "Wholesale & Distribution", desc: "Manage highly complex high-volume payment streams.", href: "/industries/distribution" },
    { title: "Technology & SaaS", desc: "Automate monthly recurring contracts and subscription billing.", href: "/industries/tech" },
    { title: "Transportation & Logistics", desc: "Accelerate freight invoice delivery and billing audits.", href: "/industries/logistics" },
  ];

  const companyItems = [
    { title: "About Us", desc: "Our mission, values, and the story behind aro2c.", icon: <FaBuilding className="text-slate-500" />, href: "/about" },
    { title: "Leadership", desc: "Meet the executives driving the future of AR automation.", icon: <FaUsers className="text-brand-purple" />, href: "/leadership" },
    { title: "Careers", desc: "Join a team building the future of B2B finance.", icon: <FaBriefcase className="text-brand-emerald" />, href: "/careers" },
  ];

  const isActive = (href: string) => pathname === href;

  return (
    <header className="w-full z-50 transition-all duration-300">
      {/* 1. Announcement Bar */}
      <div className="w-full bg-brand-purple text-white text-center py-2.5 px-4 flex flex-col sm:flex-row items-center justify-center gap-3 text-xs md:text-sm font-semibold tracking-wide shadow-inner">
        <span>A New Way to Turn Payment Behavior into Actionable Signals</span>
        <Link
          href="/contact"
          className="border border-white text-white rounded-full px-5 py-1 text-xs font-bold bg-transparent hover:bg-white hover:text-brand-purple transition-all duration-300 flex-shrink-0"
        >
          See How
        </Link>
      </div>

      {/* 2. Main Sticky Navigation */}
      <nav
        className={`w-full transition-all duration-300 border-b border-slate-100 ${
          scrolled
            ? "fixed top-0 bg-white/95 backdrop-blur-md shadow-md py-3"
            : "relative bg-white py-4"
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">

          {/* Logo */}
          <Link
            href="/"
            className="flex items-center gap-2 group"
            onClick={closeAll}
          >
            <div className="w-8 h-8 rounded border-2 border-brand-emerald flex items-center justify-center transform rotate-45 group-hover:rotate-90 transition-transform duration-500 bg-brand-emerald/5">
              <div className="w-3.5 h-3.5 border-t border-l border-brand-emerald"></div>
            </div>
            <span className="text-2xl font-extrabold tracking-tight text-slate-800 flex items-center">
              aro2c<span className="w-1.5 h-1.5 bg-brand-emerald rounded-full ml-0.5"></span>
            </span>
          </Link>

          {/* Desktop Navigation Links */}
          <div className="hidden lg:flex items-center gap-6">

            {/* Products Dropdown */}
            <div
              className="relative"
              onMouseEnter={() => setActiveDropdown("products")}
              onMouseLeave={() => setActiveDropdown(null)}
            >
              <button className={`flex items-center gap-1.5 text-sm font-bold transition-colors py-2 cursor-pointer ${activeDropdown === "products" ? "text-brand-purple" : "text-slate-700 hover:text-brand-purple"}`}>
                Products <FaChevronDown className={`text-[10px] transition-transform duration-300 ${activeDropdown === "products" ? "rotate-180" : ""}`} />
              </button>

              {activeDropdown === "products" && (
                <div className="absolute left-1/2 -translate-x-1/2 top-full w-[640px] bg-white border border-slate-200 shadow-2xl rounded-2xl p-6 grid grid-cols-2 gap-4 mt-1.5 animate-fade-in-up z-50">
                  <div className="col-span-2 pb-2 border-b border-slate-100 mb-2">
                    <h4 className="text-xs font-bold uppercase tracking-wider text-slate-400">Order-To-Cash Platform Suite</h4>
                  </div>
                  {productItems.map((prod, idx) => (
                    <Link
                      key={idx}
                      href={prod.href}
                      className="flex items-start gap-3.5 p-3 hover:bg-slate-50 rounded-xl transition-all group"
                      onClick={() => setActiveDropdown(null)}
                    >
                      <div className="w-10 h-10 rounded-xl bg-slate-100 group-hover:bg-white flex items-center justify-center text-lg flex-shrink-0 transition-colors shadow-sm">
                        {prod.icon}
                      </div>
                      <div>
                        <h5 className="text-sm font-bold text-slate-800 group-hover:text-brand-purple transition-colors">{prod.title}</h5>
                        <p className="text-xs text-slate-500 mt-0.5 leading-relaxed">{prod.desc}</p>
                      </div>
                    </Link>
                  ))}
                  <div className="col-span-2 bg-slate-50 -mx-6 -mb-6 p-4 rounded-b-2xl border-t border-slate-100 flex items-center justify-between text-xs text-slate-500">
                    <span>Integrating seamlessly with 200+ ERP platforms</span>
                    <Link href="/integrations" className="font-bold text-brand-purple hover:underline" onClick={() => setActiveDropdown(null)}>View ERP connectors →</Link>
                  </div>
                </div>
              )}
            </div>

            {/* Industries Dropdown */}
            <div
              className="relative"
              onMouseEnter={() => setActiveDropdown("industries")}
              onMouseLeave={() => setActiveDropdown(null)}
            >
              <button className={`flex items-center gap-1.5 text-sm font-bold transition-colors py-2 cursor-pointer ${activeDropdown === "industries" ? "text-brand-purple" : "text-slate-700 hover:text-brand-purple"}`}>
                Industries <FaChevronDown className={`text-[10px] transition-transform duration-300 ${activeDropdown === "industries" ? "rotate-180" : ""}`} />
              </button>

              {activeDropdown === "industries" && (
                <div className="absolute left-0 top-full w-[360px] bg-white border border-slate-200 shadow-2xl rounded-2xl p-5 flex flex-col gap-2 mt-1.5 animate-fade-in-up z-50">
                  <h4 className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-2 pb-1 border-b border-slate-100">Tailored AR Strategies</h4>
                  {industryItems.map((ind, idx) => (
                    <Link
                      key={idx}
                      href={ind.href}
                      className="p-2.5 hover:bg-slate-50 rounded-lg block transition-all group"
                      onClick={() => setActiveDropdown(null)}
                    >
                      <h5 className="text-xs font-bold text-slate-800 group-hover:text-brand-purple transition-colors">{ind.title}</h5>
                      <p className="text-[11px] text-slate-500 mt-0.5 leading-snug">{ind.desc}</p>
                    </Link>
                  ))}
                </div>
              )}
            </div>

            {/* Company Dropdown */}
            <div
              className="relative"
              onMouseEnter={() => setActiveDropdown("company")}
              onMouseLeave={() => setActiveDropdown(null)}
            >
              <button className={`flex items-center gap-1.5 text-sm font-bold transition-colors py-2 cursor-pointer ${activeDropdown === "company" ? "text-brand-purple" : "text-slate-700 hover:text-brand-purple"}`}>
                Company <FaChevronDown className={`text-[10px] transition-transform duration-300 ${activeDropdown === "company" ? "rotate-180" : ""}`} />
              </button>

              {activeDropdown === "company" && (
                <div className="absolute left-0 top-full w-[300px] bg-white border border-slate-200 shadow-2xl rounded-2xl p-5 flex flex-col gap-2 mt-1.5 animate-fade-in-up z-50">
                  <h4 className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-2 pb-1 border-b border-slate-100">About aro2c</h4>
                  {companyItems.map((item, idx) => (
                    <Link
                      key={idx}
                      href={item.href}
                      className="flex items-start gap-3 p-2.5 hover:bg-slate-50 rounded-xl transition-all group"
                      onClick={() => setActiveDropdown(null)}
                    >
                      <div className="w-8 h-8 rounded-lg bg-slate-100 group-hover:bg-white flex items-center justify-center text-sm flex-shrink-0 transition-colors shadow-sm">
                        {item.icon}
                      </div>
                      <div>
                        <h5 className="text-xs font-bold text-slate-800 group-hover:text-brand-purple transition-colors">{item.title}</h5>
                        <p className="text-[11px] text-slate-500 mt-0.5 leading-snug">{item.desc}</p>
                      </div>
                    </Link>
                  ))}
                </div>
              )}
            </div>

            {/* Pricing Link */}
            <Link
              href="/pricing"
              className={`text-sm font-bold py-2 transition-colors nav-link-underline ${isActive("/pricing") ? "text-brand-purple" : "text-slate-700 hover:text-brand-purple"}`}
            >
              Pricing
            </Link>

          </div>

          {/* Right Action Bar Controls */}
          <div className="hidden lg:flex items-center gap-4">

            {/* Search Icon */}
            <button
              onClick={() => setSearchOpen(!searchOpen)}
              className="w-10 h-10 rounded-full bg-slate-100 text-slate-600 hover:bg-brand-purple hover:text-white transition-all flex items-center justify-center cursor-pointer shadow-sm"
              title="Search"
            >
              <FaSearch className="text-sm" />
            </button>

            {isAuthenticated ? (
              <div className="flex items-center gap-4">
                <div className="flex flex-col items-end">
                  <div className="flex items-center gap-1">
                    {user?.role === "admin" ? (
                      <FaShieldAlt className="text-brand-purple text-xs" />
                    ) : (
                      <FaUser className="text-brand-emerald text-xs" />
                    )}
                    <span className="text-xs font-black text-slate-800">
                      Hi, {user?.name}
                    </span>
                  </div>
                  {user?.role !== "admin" && user?.activePackage && (
                    <span className={`text-[9px] font-black uppercase tracking-widest px-1.5 py-0.5 rounded ${
                      user.packageStatus === "suspended"
                        ? "bg-red-50 text-red-500 border border-red-200"
                        : "bg-brand-emerald/10 text-brand-emerald"
                    }`}>
                      {user.activePackage} {user.packageStatus === "suspended" ? "Seized" : ""}
                    </span>
                  )}
                </div>
                
                <Link
                  href="/dashboard"
                  className="text-xs font-extrabold bg-slate-100 hover:bg-slate-200 text-slate-700 rounded-full px-4 py-2 transition-all shadow-sm"
                >
                  {user?.role === "admin" ? "Admin Console" : "My Dashboard"}
                </Link>

                <button
                  onClick={logout}
                  className="flex items-center gap-1 bg-red-55 hover:bg-red-100 text-red-600 text-xs font-black rounded-full px-4 py-2 transition-all shadow-sm cursor-pointer border border-red-200/40"
                >
                  <FaSignOutAlt className="text-xs" /> Log Out
                </button>
              </div>
            ) : (
              <>
                {/* Log In Button */}
                <Link
                  href="/login"
                  className="flex items-center gap-1.5 text-sm font-bold text-slate-700 hover:text-brand-purple transition-colors"
                >
                  <FaSignInAlt className="text-sm" /> Log In
                </Link>

                {/* Get Started Button */}
                <Link
                  href="/signup"
                  className="bg-brand-purple hover:bg-brand-purple-hover text-white text-sm font-extrabold rounded-full px-6 py-2.5 shadow-md hover:shadow-lg hover:-translate-y-0.5 transition-all duration-300"
                >
                  Sign Up Free
                </Link>
              </>
            )}

          </div>

          {/* Mobile Menu Toggle */}
          <div className="flex lg:hidden items-center gap-3">
            <button
              onClick={() => setSearchOpen(!searchOpen)}
              className="w-9 h-9 rounded-full bg-slate-100 text-slate-600 flex items-center justify-center"
            >
              <FaSearch className="text-xs" />
            </button>
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="w-9 h-9 rounded-lg bg-slate-100 text-slate-700 flex items-center justify-center hover:bg-slate-200 transition-colors"
            >
              {isOpen ? <FaTimes /> : <FaBars />}
            </button>
          </div>

        </div>

        {/* 3. Search Bar Overlay */}
        {searchOpen && (
          <div className="w-full bg-slate-50 border-b border-slate-200 py-3.5 px-4 animate-fade-in-up z-40">
            <div className="max-w-3xl mx-auto flex items-center gap-3">
              <FaSearch className="text-slate-400" />
              <input
                type="text"
                placeholder="Search products, ERP adapters, AI solutions..."
                className="w-full bg-transparent border-none outline-none text-slate-800 text-sm font-semibold"
                autoFocus
              />
              <button
                onClick={() => setSearchOpen(false)}
                className="text-xs font-bold text-slate-400 hover:text-slate-600"
              >
                CLOSE
              </button>
            </div>
          </div>
        )}

        {/* 4. Mobile Drawer Panel */}
        {isOpen && (
          <div className="lg:hidden w-full bg-white border-t border-slate-100 py-4 px-4 flex flex-col gap-4 shadow-xl z-50">

            {/* Products */}
            <div className="flex flex-col gap-2">
              <span className="text-xs font-bold uppercase tracking-wider text-slate-400">Products</span>
              {productItems.map((prod, idx) => (
                <Link
                  key={idx}
                  href={prod.href}
                  className="flex items-center gap-2 text-sm font-semibold text-slate-700 hover:text-brand-purple p-1.5 rounded-lg hover:bg-slate-50 transition-colors"
                  onClick={closeAll}
                >
                  <span className="text-xs">{prod.icon}</span>
                  {prod.title}
                </Link>
              ))}
            </div>

            {/* Industries */}
            <div className="flex flex-col gap-2 pt-2 border-t border-slate-100">
              <span className="text-xs font-bold uppercase tracking-wider text-slate-400">Industries</span>
              {industryItems.map((ind, idx) => (
                <Link
                  key={idx}
                  href={ind.href}
                  className="text-sm font-semibold text-slate-700 hover:text-brand-purple p-1.5"
                  onClick={closeAll}
                >
                  {ind.title}
                </Link>
              ))}
            </div>

            {/* Company + Pricing */}
            <div className="flex flex-col gap-2.5 pt-2 border-t border-slate-100">
              <span className="text-xs font-bold uppercase tracking-wider text-slate-400">Company</span>
              {companyItems.map((item, idx) => (
                <Link
                  key={idx}
                  href={item.href}
                  className="text-sm font-bold text-slate-700 hover:text-brand-purple p-1.5"
                  onClick={closeAll}
                >
                  {item.title}
                </Link>
              ))}
              <Link href="/pricing" className="text-sm font-bold text-slate-700 hover:text-brand-purple p-1.5" onClick={closeAll}>Pricing</Link>
            </div>

            {/* CTAs */}
            <div className="flex flex-col gap-3 pt-4 border-t border-slate-100">
              {isAuthenticated ? (
                <>
                  <div className="text-center pb-2 border-b border-slate-100">
                    <span className="text-xs font-bold text-slate-500">Logged in as:</span>
                    <span className="block text-sm font-black text-slate-800">{user?.fullName}</span>
                    {user?.activePackage && (
                      <span className="inline-block text-[9px] font-black uppercase tracking-widest bg-brand-emerald/10 text-brand-emerald px-2 py-0.5 rounded mt-1">
                        Plan: {user.activePackage} ({user.packageStatus})
                      </span>
                    )}
                  </div>
                  <Link
                    href="/dashboard"
                    className="w-full text-center bg-brand-purple text-white text-sm font-bold rounded-full py-3 shadow-md"
                    onClick={closeAll}
                  >
                    {user?.role === "admin" ? "Admin Console" : "Go to Dashboard"}
                  </Link>
                  <button
                    onClick={() => {
                      logout();
                      closeAll();
                    }}
                    className="w-full text-center border border-red-200 bg-red-55 text-red-600 text-sm font-bold rounded-full py-3 hover:bg-red-100 transition-colors flex items-center justify-center gap-2"
                  >
                    <FaSignOutAlt /> Log Out
                  </button>
                </>
              ) : (
                <>
                  <Link
                    href="/signup"
                    className="w-full text-center bg-brand-purple text-white text-sm font-bold rounded-full py-3 shadow-md"
                    onClick={closeAll}
                  >
                    Sign Up Free
                  </Link>
                  <Link
                    href="/login"
                    className="w-full text-center border border-slate-200 text-slate-700 text-sm font-bold rounded-full py-3 hover:bg-slate-50 transition-colors"
                    onClick={closeAll}
                  >
                    Log In
                  </Link>
                </>
              )}
            </div>

          </div>
        )}
      </nav>
    </header>
  );
}
