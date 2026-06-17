"use client";

import { useState } from "react";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

// Cookie Policy Sections
const COOKIE_SECTIONS = [
  {
    id: 1,
    title: "1. What Are Cookies?",
    content:
      "Cookies are small text files that websites store on your computer, mobile device, or tablet when you visit. They are widely used to make websites work more efficiently, remember your preferences, and provide analytical data to the website owners.",
  },
  {
    id: 2,
    title: "2. How We Use Cookies",
    content:
      "Paylio uses cookies to enhance your browsing experience, keep you securely signed in to your financial workspace, store preference adjustments (such as theme and language options), verify security parameters, and analyze platform traffic patterns to optimize layout performance.",
  },
  {
    id: 3,
    title: "3. Categories of Cookies We Set",
    content:
      "We divide our cookie usages into three distinct categories based on necessity and functionality. Essential cookies are required to launch core invoice and billing systems, whereas preferences and analytical cookies can be customized in the preferences panel below.",
  },
  {
    id: 4,
    title: "4. Third-Party Cookies & Security",
    content:
      "Some cookies are set by trusted third-party providers (such as PCI-compliant payment gateways, email deliverability servers, and adaptive risk verification engines). These third parties set cookies to validate transactions, confirm payment details, and detect fraudulent activities in real-time.",
  },
  {
    id: 5,
    title: "5. Managing Cookie Settings via Browser",
    content:
      "You have the right to block, delete, or disable cookies at any time by configuring your browser's security settings (e.g. Chrome, Safari, Firefox). Please note that disabling essential cookies may impact system performance, and certain interactive parts of Paylio (like checkout pages and invoice generators) might not function correctly.",
  },
];

export default function CookiePolicy() {
  const [openSections, setOpenSections] = useState<Record<number, boolean>>({
    1: true, // First section open by default
  });
  const [searchQuery, setSearchQuery] = useState("");

  // Cookie Consent Toggles
  const [preferences, setPreferences] = useState({
    essential: true, // Locked to true
    preference: true,
    analytics: false,
  });
  const [isSaved, setIsSaved] = useState(false);

  const toggleSection = (id: number) => {
    setOpenSections((prev) => ({
      ...prev,
      [id]: !prev[id],
    }));
  };

  const handleToggle = (type: "preference" | "analytics") => {
    setPreferences((prev) => ({
      ...prev,
      [type]: !prev[type],
    }));
    setIsSaved(false);
  };

  const savePreferences = () => {
    setIsSaved(true);
    setTimeout(() => setIsSaved(false), 3000);
  };

  const filteredSections = COOKIE_SECTIONS.filter(
    (section) =>
      section.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      section.content.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="flex flex-col min-h-screen bg-slate-50/50">
      <Navbar />

      {/* Header section with brand-navy gradient & animated glows */}
      <section className="relative pt-32 pb-20 overflow-hidden bg-[#1B2559]">
        {/* Glow Effects */}
        <div className="absolute top-0 right-0 w-[400px] h-[400px] rounded-full bg-blue-500/10 blur-[80px] pointer-events-none translate-x-1/3 -translate-y-1/3" />
        <div className="absolute bottom-0 left-0 w-[350px] h-[350px] rounded-full bg-cyan-500/10 blur-[80px] pointer-events-none -translate-x-1/3 translate-y-1/3" />
        
        {/* Grid lines background */}
        <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.03)_1px,transparent_1px)] bg-[size:30px_30px] opacity-20 pointer-events-none" />

        <div className="max-w-4xl mx-auto px-6 relative z-10 text-center">
          <span className="text-xs lg:text-sm font-bold uppercase tracking-[0.2em] text-[#FFB800] mb-3 inline-block">
            Legal & Privacy Documents
          </span>
          <h1 className="text-3xl md:text-5xl font-black text-white tracking-tight mb-4">
            Cookie Policy
          </h1>
          <p className="text-slate-300 max-w-xl mx-auto text-sm md:text-base leading-relaxed">
            Paylio – Cookie Policy. Understand how we utilize cookies and other tracking tools to optimize our financial workspace.
          </p>
        </div>
      </section>

      {/* Main content split layout: Policy Text & Cookie Manager */}
      <main className="flex-grow max-w-5xl w-full mx-auto px-6 py-12 md:py-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          
          {/* Left Side: Policy Details Accordion */}
          <div className="lg:col-span-7 space-y-6">
            
            {/* Search filter */}
            <div className="relative w-full">
              <input
                type="text"
                placeholder="Search cookie policies..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full bg-white border border-slate-200 focus:border-blue-500 outline-none rounded-xl px-4 py-2.5 pl-10 text-sm font-medium transition-all text-[#1B2559] shadow-xs"
              />
              <svg
                className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2.5"
                  d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
                />
              </svg>
            </div>

            {/* Accordion list */}
            <div className="space-y-4">
              {filteredSections.map((section) => {
                const isOpen = !!openSections[section.id];
                return (
                  <div
                    key={section.id}
                    className="bg-white border border-slate-100 rounded-2xl shadow-xs overflow-hidden"
                  >
                    <button
                      onClick={() => toggleSection(section.id)}
                      className="w-full flex items-center justify-between text-left p-5 font-bold text-[#1B2559] hover:text-blue-600 transition-colors focus:outline-none select-none cursor-pointer"
                    >
                      <span className="text-base tracking-tight">{section.title}</span>
                      <svg
                        className={`w-4 h-4 text-slate-400 transform transition-transform duration-300 ${
                          isOpen ? "rotate-180" : ""
                        }`}
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M19 9l-7 7-7-7" />
                      </svg>
                    </button>

                    <div
                      className={`grid transition-all duration-300 ease-in-out ${
                        isOpen
                          ? "grid-rows-[1fr] opacity-100 border-t border-slate-50"
                          : "grid-rows-[0fr] opacity-0"
                      }`}
                    >
                      <div className="overflow-hidden">
                        <div className="p-5 text-sm leading-[1.75] text-slate-600 font-medium">
                          {section.content}
                        </div>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Right Side: Interactive Consent Preference Manager */}
          <div className="lg:col-span-5">
            <div className="bg-white border border-slate-100 rounded-3xl p-6 md:p-8 shadow-xs relative overflow-hidden space-y-6">
              
              <div>
                <h2 className="text-lg font-black text-[#1B2559] tracking-tight">
                  Consent Preference Manager
                </h2>
                <p className="text-slate-400 text-xs mt-1">
                  Customize your tracking preferences. Some cookies are necessary for safety and platform actions.
                </p>
              </div>

              {/* Toggles Container */}
              <div className="space-y-4">
                
                {/* Essential Cookies */}
                <div className="flex items-start justify-between gap-4 p-4 rounded-xl bg-slate-50 border border-slate-100">
                  <div className="space-y-1">
                    <span className="text-sm font-bold text-[#1B2559]">Essential Cookies</span>
                    <p className="text-[11px] text-slate-400 leading-normal">
                      Required for secure account routing, invoice generation, session memory, and threat analytics. Cannot be turned off.
                    </p>
                  </div>
                  <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400 bg-slate-200 px-2 py-1 rounded-md self-center">
                    Active
                  </span>
                </div>

                {/* Preference Cookies */}
                <div className="flex items-start justify-between gap-4 p-4 rounded-xl border border-slate-100">
                  <div className="space-y-1">
                    <span className="text-sm font-bold text-[#1B2559]">Preference Cookies</span>
                    <p className="text-[11px] text-slate-400 leading-normal">
                      Remembers custom currencies, client formatting layouts, theme adjustments, and persistent UI configs.
                    </p>
                  </div>
                  <button
                    onClick={() => handleToggle("preference")}
                    className={`relative inline-flex h-6 w-11 shrink-0 cursor-pointer rounded-full border-2 border-transparent transition-colors duration-200 ease-in-out focus:outline-none ${
                      preferences.preference ? "bg-[#1B2559]" : "bg-slate-200"
                    }`}
                  >
                    <span
                      className={`pointer-events-none inline-block h-5 w-5 transform rounded-full bg-white shadow-xs ring-0 transition duration-200 ease-in-out ${
                        preferences.preference ? "translate-x-5" : "translate-x-0"
                      }`}
                    />
                  </button>
                </div>

                {/* Analytics Cookies */}
                <div className="flex items-start justify-between gap-4 p-4 rounded-xl border border-slate-100">
                  <div className="space-y-1">
                    <span className="text-sm font-bold text-[#1B2559]">Analytics Cookies</span>
                    <p className="text-[11px] text-slate-400 leading-normal">
                      Helps our development team optimize page flow speeds, evaluate client engagement levels, and verify feature clicks.
                    </p>
                  </div>
                  <button
                    onClick={() => handleToggle("analytics")}
                    className={`relative inline-flex h-6 w-11 shrink-0 cursor-pointer rounded-full border-2 border-transparent transition-colors duration-200 ease-in-out focus:outline-none ${
                      preferences.analytics ? "bg-[#1B2559]" : "bg-slate-200"
                    }`}
                  >
                    <span
                      className={`pointer-events-none inline-block h-5 w-5 transform rounded-full bg-white shadow-xs ring-0 transition duration-200 ease-in-out ${
                        preferences.analytics ? "translate-x-5" : "translate-x-0"
                      }`}
                    />
                  </button>
                </div>

              </div>

              {/* Save Button */}
              <div className="pt-2">
                <button
                  onClick={savePreferences}
                  className="w-full flex items-center justify-center gap-2 bg-[#1B2559] hover:bg-[#11183c] text-white py-3 rounded-xl text-sm font-bold tracking-wide transition-all active:scale-[0.99] cursor-pointer"
                >
                  Save Consent Preferences
                </button>
              </div>

              {/* Toast feedback */}
              {isSaved && (
                <div className="bg-green-50 border border-green-200 text-green-700 rounded-xl p-3 text-xs text-center font-bold animate-fade-in">
                  Consent settings saved successfully!
                </div>
              )}

            </div>
          </div>

        </div>

        {/* Contact info panel */}
        <div className="mt-12 bg-blue-50/50 border border-blue-100 rounded-2xl p-6 text-center">
          <p className="text-sm font-semibold text-[#1B2559]">
            Have questions about cookies or your privacy settings?
          </p>
          <p className="text-xs text-slate-500 mt-1 mb-4">
            Our support engineers are available to clarify any queries.
          </p>
          <a
            href="mailto:support@paylioapp.in"
            className="inline-flex items-center gap-2 bg-[#1B2559] hover:bg-[#11183c] text-white text-xs font-bold px-4 py-2 rounded-lg transition-colors"
          >
            <svg
              className="w-3.5 h-3.5"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2.5"
                d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"
              />
            </svg>
            Contact: support@paylioapp.in
          </a>
        </div>
      </main>

      <Footer />
    </div>
  );
}
