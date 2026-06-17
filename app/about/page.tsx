"use client";

import Image from "next/image";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

export default function AboutUs() {
  return (
    <div className="flex flex-col min-h-screen bg-slate-50/50">
      <Navbar />

      {/* Hero Header Section */}
      <section className="relative pt-36 pb-24 overflow-hidden bg-[#1B2559]">
        {/* Glow Effects */}
        <div className="absolute top-0 right-0 w-[450px] h-[450px] rounded-full bg-blue-500/10 blur-[90px] pointer-events-none translate-x-1/4 -translate-y-1/4" />
        <div className="absolute bottom-0 left-0 w-[400px] h-[400px] rounded-full bg-cyan-500/10 blur-[90px] pointer-events-none -translate-x-1/4 translate-y-1/4" />

        {/* Dynamic Abstract Lines/Grids */}
        <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.03)_1px,transparent_1px)] bg-[size:40px_40px] opacity-20 pointer-events-none" />

        <div className="max-w-5xl mx-auto px-6 relative z-10 text-center">
          <span className="text-xs lg:text-sm font-bold uppercase tracking-[0.25em] text-[#FFB800] mb-4 inline-block">
            Who We Are
          </span>
          <h1 className="text-4xl md:text-6xl font-black text-white tracking-tight leading-[1.15] mb-6 max-w-4xl mx-auto">
            Engineering Intelligent <br className="hidden sm:inline" />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-cyan-300">
              Digital Infrastructure
            </span>
          </h1>
          <p className="text-slate-300 text-base md:text-lg max-w-2xl mx-auto leading-relaxed">
            Ignivox Tech Pvt. Ltd. operates as a specialized technology partner delivering scalable digital infrastructure for modern enterprises.
          </p>
        </div>
      </section>

      {/* Main Content Area */}
      <main className="flex-grow max-w-5xl w-full mx-auto px-6 py-16 md:py-24">
        {/* Brand Showcase Section: Ignivox & Paylio Relationship */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center mb-20 md:mb-28">
          
          {/* Text Description */}
          <div className="lg:col-span-7 space-y-6">
            <div className="flex items-center gap-2.5">
              <div className="w-8 h-8 rounded-lg overflow-hidden bg-slate-100 flex items-center justify-center p-1 border border-slate-200">
                <Image
                  src="/Ignivox.png"
                  alt="Ignivox Logo"
                  width={24}
                  height={24}
                  className="w-full h-full object-contain"
                />
              </div>
              <span className="text-sm font-bold text-slate-500 tracking-wider uppercase">
                Ignivox Tech Pvt. Ltd.
              </span>
            </div>
            
            <h2 className="text-2xl md:text-3xl font-extrabold text-[#1B2559] tracking-tight leading-snug">
              Building high performance systems that enable secure, data-driven innovation at speed.
            </h2>
            
            <p className="text-slate-600 text-sm md:text-base leading-relaxed">
              We focus on architecting digital foundations that handle high transaction throughput, robust security protocols, and real-time processing capabilities. By bridging the gap between complexity and operations, our platforms allow modern enterprises to launch, run, and scale financial tools with complete confidence.
            </p>
          </div>

          {/* Logo Connection Visual Box */}
          <div className="lg:col-span-5 flex justify-center">
            <div className="relative w-full max-w-[340px] aspect-square rounded-3xl border border-slate-200/60 bg-white p-8 shadow-xs flex flex-col items-center justify-center gap-6 overflow-hidden group hover:shadow-md transition-shadow duration-300">
              {/* Subtle tech background circle */}
              <div className="absolute inset-0 bg-radial-gradient from-blue-500/5 to-transparent pointer-events-none" />
              
              {/* Ignivox Box */}
              <div className="flex flex-col items-center p-4 border border-slate-100 bg-slate-50/50 rounded-2xl w-full">
                <div className="w-16 h-16 rounded-xl bg-white shadow-xs flex items-center justify-center p-2 border border-slate-200/50">
                  <Image
                    src="/Ignivox.png"
                    alt="Ignivox Tech"
                    width={48}
                    height={48}
                    className="w-full h-full object-contain group-hover:scale-105 transition-transform duration-300"
                  />
                </div>
                <span className="text-sm font-bold text-[#1B2559] mt-3">Ignivox Tech</span>
                <span className="text-[10px] text-slate-400 uppercase tracking-wider font-semibold">Technology Partner</span>
              </div>

              {/* Down Arrow / Connector */}
              <div className="flex flex-col items-center -my-2">
                <div className="w-[2px] h-6 bg-slate-200 relative">
                  <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-1.5 h-1.5 rounded-full bg-blue-500" />
                </div>
              </div>

              {/* Paylio Product Box */}
              <div className="flex flex-col items-center p-4 border border-blue-100 bg-blue-50/20 rounded-2xl w-full">
                <div className="w-16 h-16 rounded-xl bg-white shadow-xs flex items-center justify-center p-2.5 border border-blue-200/30">
                  <Image
                    src="/paylio.png"
                    alt="Paylio Logo"
                    width={48}
                    height={48}
                    className="w-full h-full object-contain"
                  />
                </div>
                <span className="text-sm font-bold text-[#1B2559] mt-3">Paylio</span>
                <span className="text-[10px] text-blue-500 uppercase tracking-wider font-semibold">Flagship Product</span>
              </div>
            </div>
          </div>
        </div>

        {/* Capability Sections Header */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <span className="text-xs font-bold uppercase tracking-wider text-blue-600 px-3 py-1 rounded-full bg-blue-50 inline-block mb-3">
            Our Core Competencies
          </span>
          <h3 className="text-2xl md:text-3xl font-black text-[#1B2559]">
            Architecting the Future of Transaction Networks
          </h3>
          <p className="text-slate-500 text-xs md:text-sm mt-2 leading-relaxed">
            Through high-performance engineering, we solve complex financial orchestration and system threat mitigation challenges.
          </p>
        </div>

        {/* Capabilities Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-10">
          {/* Card 1: Fraud Detection */}
          <div className="bg-white border border-slate-100 rounded-3xl p-8 shadow-xs hover:shadow-md transition-all duration-300 flex flex-col justify-between group">
            <div className="space-y-6">
              {/* Animated Icon Container */}
              <div className="w-12 h-12 rounded-xl bg-blue-50 flex items-center justify-center text-blue-600 group-hover:bg-blue-600 group-hover:text-white transition-colors duration-300">
                <svg
                  className="w-6 h-6 animate-pulse"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                    d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z"
                  />
                </svg>
              </div>
              
              <div className="space-y-3">
                <h4 className="text-xl font-bold text-[#1B2559]">
                  Advanced Fraud Detection
                </h4>
                <p className="text-slate-600 text-sm md:text-[15px] leading-relaxed">
                  Our capabilities include advanced fraud detection powered by real time analytics and adaptive risk engines.
                </p>
              </div>
            </div>

            <div className="pt-6 border-t border-slate-100/80 mt-6 flex items-center gap-2 text-xs font-bold text-blue-600 group-hover:translate-x-1.5 transition-transform duration-300">
              Learn about security protocols
              <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M9 5l7 7-7 7" />
              </svg>
            </div>
          </div>

          {/* Card 2: Payment Orchestration */}
          <div className="bg-white border border-slate-100 rounded-3xl p-8 shadow-xs hover:shadow-md transition-all duration-300 flex flex-col justify-between group">
            <div className="space-y-6">
              {/* Animated Icon Container */}
              <div className="w-12 h-12 rounded-xl bg-cyan-50 flex items-center justify-center text-cyan-600 group-hover:bg-cyan-600 group-hover:text-white transition-colors duration-300">
                <svg
                  className="w-6 h-6"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                    d="M8 7h12m0 0l-4-4m4 4l-4 4m0 6H4m0 0l4 4m-4-4l4-4"
                  />
                </svg>
              </div>

              <div className="space-y-3">
                <h4 className="text-xl font-bold text-[#1B2559]">
                  Modular Payment Orchestration
                </h4>
                <p className="text-slate-600 text-sm md:text-[15px] leading-relaxed">
                  We also provide a modular payment orchestration layer supporting multi provider integrations, smart routing, and transaction optimization.
                </p>
              </div>
            </div>

            <div className="pt-6 border-t border-slate-100/80 mt-6 flex items-center gap-2 text-xs font-bold text-cyan-600 group-hover:translate-x-1.5 transition-transform duration-300">
              Explore smart routing details
              <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M9 5l7 7-7 7" />
              </svg>
            </div>
          </div>
        </div>

        {/* Corporate Trust Badge / Stat Section */}
        <div className="mt-20 md:mt-28 bg-[#1B2559] rounded-3xl p-8 md:p-12 text-white relative overflow-hidden">
          {/* Subtle grid patterns */}
          <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.015)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.015)_1px,transparent_1px)] bg-[size:20px_20px] pointer-events-none" />

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 relative z-10 text-center md:text-left divide-y md:divide-y-0 md:divide-x divide-white/10">
            <div className="space-y-1">
              <span className="text-3xl md:text-4xl font-black text-[#FFB800]">99.99%</span>
              <p className="text-xs text-slate-300 font-bold uppercase tracking-wider">Uptime Reliability</p>
              <p className="text-[11px] text-slate-400">Continuous core processing systems availability.</p>
            </div>
            <div className="space-y-1 pt-6 md:pt-0 md:pl-8">
              <span className="text-3xl md:text-4xl font-black text-blue-400">Real-Time</span>
              <p className="text-xs text-slate-300 font-bold uppercase tracking-wider">Risk Evaluation</p>
              <p className="text-[11px] text-slate-400">Decisions rendered in milliseconds by adaptive engines.</p>
            </div>
            <div className="space-y-1 pt-6 md:pt-0 md:pl-8">
              <span className="text-3xl md:text-4xl font-black text-cyan-400">Enterprise</span>
              <p className="text-xs text-slate-300 font-bold uppercase tracking-wider">Scale Architecture</p>
              <p className="text-[11px] text-slate-400">Built for seamless transaction optimization and routing.</p>
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
