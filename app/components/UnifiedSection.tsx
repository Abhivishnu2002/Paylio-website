"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";

export default function UnifiedSection() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [activeIndex, setActiveIndex] = useState(0);

  const sections = [
    {
      label: "Payment",
      title: "Create payment requests in seconds.",
      desc: "Send professional payment requests via links, QR codes, or invoices. Accept UPI, cards, and bank transfers with instant settlement options.",
      points: [
        "One click payment links",
        "Direct UPI & QR collections",
        "Automated bank transfer matching",
        "T+1 settlement to your account",
      ],
      mockup: "/payment-screen.png",
    },
    {
      label: "Analytics",
      title: "Analyze earnings and cash flow instantly.",
      desc: "Track your income, monitor outstanding invoices, and forecast cash flow. Get real-time financial reporting custom-tailored for freelancers and creators.",
      points: [
        "Real-time revenue analytics",
        "Automatic expense categorization",
        "Custom tax liability estimates",
        "Monthly profit & loss reports",
      ],
      mockup: "/analytics-screen.png",
    },
    {
      label: "Investments",
      title: "Grow your wealth automatically.",
      desc: "Put your business profits to work. Invest in automated mutual fund portfolios, recurring SIPs, and digital gold with flexible withdraw options.",
      points: [
        "Automated recurring SIPs",
        "Curated high-growth portfolios",
        "Instant withdrawal liquid funds",
        "Zero commission investing",
      ],
      mockup: "/investment-screen.png",
    },
  ];

  // Scroll listener for sticky desktop layout
  useEffect(() => {
    const handleScroll = () => {
      if (!containerRef.current) return;
      const rect = containerRef.current.getBoundingClientRect();
      const totalHeight = rect.height;
      const scrolled = -rect.top;
      const scrollableHeight = totalHeight - window.innerHeight;

      if (scrollableHeight <= 0) return;

      // Calculate progress (from 0 to 1)
      const progress = Math.max(0, Math.min(1, scrolled / scrollableHeight));

      if (progress < 0.33) {
        setActiveIndex(0);
      } else if (progress < 0.66) {
        setActiveIndex(1);
      } else {
        setActiveIndex(2);
      }
    };

    window.addEventListener("scroll", handleScroll);
    handleScroll(); // Trigger once on mount

    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Smooth scroll trigger when clicking indicator nodes
  const scrollToSection = (idx: number) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const absoluteTop = window.scrollY + rect.top;
    const scrollableHeight = rect.height - window.innerHeight;
    const targetScroll = absoluteTop + (idx * 0.5) * scrollableHeight;

    window.scrollTo({
      top: targetScroll,
      behavior: "smooth",
    });
  };

  return (
    <div
      ref={containerRef}
      className="relative w-full bg-white transition-colors duration-500"
      style={{
        backgroundImage: `
          linear-gradient(to right, rgba(0, 180, 216, 0.04) 1px, transparent 1px),
          linear-gradient(to bottom, rgba(0, 180, 216, 0.04) 1px, transparent 1px)
        `,
        backgroundSize: "40px 40px",
      }}
    >
      
      {/* Responsive Sticky scroll container */}
      <div className="h-[300vh] w-full relative">
        <div className="sticky top-0 h-screen w-full flex flex-col justify-between py-6 sm:py-8 md:py-10 lg:py-12 overflow-hidden">
          
          {/* Section Header */}
          <div className="text-center max-w-3xl mx-auto mt-12 sm:mt-16 md:mt-8 lg:mt-10 mb-4 md:mb-6 select-none flex-shrink-0 px-6">
            <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-[900] text-[#1B2559] tracking-tight leading-tight mb-2 md:mb-3">
              Unmatched power, beautifully unified.
            </h2>
            <p className="text-[#555B6E] text-xs sm:text-sm lg:text-base leading-relaxed font-medium opacity-80 max-w-2xl mx-auto">
              Freelancers and creators have to stitch together five different apps to run their business. Paylio unites them in a single cohesive operating system.
            </p>
          </div>

          {/* Sticky Visual Content Grid */}
          <div className="max-w-7xl mx-auto px-6 lg:px-12 flex-grow flex flex-col md:grid md:grid-cols-2 lg:grid-cols-12 gap-6 md:gap-8 lg:gap-12 items-center justify-center w-full min-h-0 relative">
            
            {/* Column 1: Overlapping Phone Mockups */}
            <div className="col-span-1 md:col-span-1 lg:col-span-5 relative w-full h-[30vh] min-h-[180px] md:h-full flex items-center justify-center lg:justify-start flex-shrink-0 min-h-0">
              <div className="absolute w-[200px] h-[200px] lg:w-[340px] lg:h-[340px] bg-[#DCFEFF]/50 rounded-full blur-3xl pointer-events-none left-1/2 -translate-x-1/2 lg:left-0 lg:-translate-x-0" />
              
              {sections.map((sec, idx) => {
                const isActive = activeIndex === idx;
                return (
                  <div
                    key={sec.mockup}
                    className={`absolute transition-all duration-700 ease-out flex items-center justify-center lg:justify-start w-full h-full
                      ${
                        isActive
                          ? "opacity-100 -translate-y-2 lg:-translate-y-4 scale-100 rotate-0 z-10"
                          : "opacity-0 translate-y-4 lg:translate-y-8 scale-95 -rotate-2 pointer-events-none z-0"
                      }
                    `}
                  >
                    <div className="relative w-[22vh] max-w-[120px] sm:max-w-[140px] md:w-[32vh] md:max-w-[220px] lg:w-[42vh] lg:max-w-[280px] xl:max-w-[310px] aspect-[9/18.5] drop-shadow-[0_20px_40px_rgba(27,37,89,0.12)] transition-transform duration-700 hover:scale-[1.02] cursor-pointer">
                      <Image
                        src={sec.mockup}
                        alt={`${sec.label} Phone Mockup`}
                        fill
                        className="object-contain"
                        priority={idx === 0}
                      />
                      {/* Floor Shadow matching figma design */}
                      <div className="absolute -bottom-8 left-1/2 -translate-x-1/2 w-[85%] h-5 bg-slate-950/10 rounded-full blur-lg pointer-events-none" />
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Column 2: Sticky Content details */}
            <div className="col-span-1 md:col-span-1 lg:col-span-5 relative w-full h-[220px] md:h-full flex items-center justify-center lg:justify-start pl-0 md:pl-4 flex-shrink-0 min-h-0">
              {sections.map((sec, idx) => {
                const isActive = activeIndex === idx;
                return (
                  <div
                    key={sec.label}
                    className={`absolute w-full max-w-[420px] text-center md:text-left transition-all duration-700 ease-out flex flex-col items-center md:items-start
                      ${
                        isActive
                          ? "opacity-100 translate-y-0 scale-100 pointer-events-auto z-10"
                          : "opacity-0 translate-y-6 scale-98 pointer-events-none z-0"
                      }
                    `}
                  >
                    <h3 className="text-lg sm:text-xl md:text-2xl lg:text-[32px] xl:text-[36px] font-[900] text-[#1B2559] tracking-tight leading-tight mb-2 lg:mb-4">
                      {sec.title}
                    </h3>
                    <p className="text-[#555B6E] text-xs sm:text-sm lg:text-base leading-relaxed mb-3 lg:mb-6 font-medium opacity-80 max-w-md mx-auto md:mx-0">
                      {sec.desc}
                    </p>
                    <ul className="space-y-2 lg:space-y-3 mx-auto md:mx-0 w-fit md:w-full text-left">
                      {sec.points.map((point) => (
                        <li key={point} className="flex items-center gap-2 lg:gap-3.5">
                          {/* Grass Green Checkmark SVG */}
                          <svg
                            className="w-4 h-4 sm:w-5 sm:h-5 text-[#16A34A] flex-shrink-0"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="2.5"
                            viewBox="0 0 24 24"
                            xmlns="http://www.w3.org/2000/svg"
                          >
                            <path
                              strokeLinecap="round"
                              strokeLinejoin="round"
                              d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"
                            />
                          </svg>
                          <span className="text-[#555B6E] font-medium text-xs sm:text-sm lg:text-[16px] xl:text-[17px]">
                            {point}
                          </span>
                        </li>
                      ))}
                    </ul>
                  </div>
                );
              })}
            </div>

            {/* Column 3: Scroll progress bar UI matching Figma dot alignment */}
            <div className="hidden lg:flex lg:col-span-2 justify-end pr-4 items-center h-full">
              <div className="relative flex flex-col justify-between h-[280px] select-none w-[140px] xl:w-[160px]">
                {/* Dashed vertical progress track - Spans precisely from first bullet center to third bullet center */}
                <div className="absolute left-[10px] top-[24px] h-[232px] w-0.5 border-l-2 border-dashed border-slate-300/80 z-0" />

                {/* Active progress fill line - Spans from first bullet center to active bullet center */}
                <div
                  className="absolute left-[10px] top-[24px] w-0.5 bg-[#1B2559] transition-all duration-700 ease-out z-10"
                  style={{
                    height:
                      activeIndex === 0
                        ? "0px"
                        : activeIndex === 1
                        ? "116px"
                        : "232px",
                  }}
                />

                {/* Section Nodes */}
                {sections.map((sec, idx) => {
                  const isActive = activeIndex === idx;
                  return (
                    <div
                      key={sec.label}
                      className="relative flex items-center z-20 cursor-pointer h-12 pl-[32px]"
                      onClick={() => scrollToSection(idx)}
                    >
                      {/* Active Indicator Bullet on the track line */}
                      {isActive && (
                        <div className="absolute left-0 w-5.5 h-5.5 rounded-full bg-[#1B2559] border-4 border-white shadow-sm transition-all duration-300 animate-fade-in" />
                      )}
                      
                      {/* Label Text or Rounded Blue Badge (Aligned horizontally) */}
                      <div className="flex items-center">
                        {isActive ? (
                          <div className="bg-[#1B2559] text-white px-3 lg:px-4 xl:px-5 py-1.5 lg:py-2 xl:py-2.5 rounded-xl text-xs lg:text-sm xl:text-base font-bold shadow-md tracking-wide animate-fade-in-up whitespace-nowrap">
                            {sec.label}
                          </div>
                        ) : (
                          <span className="text-slate-400 font-bold hover:text-slate-600 text-xs lg:text-sm xl:text-base tracking-wide transition-colors block py-2 pl-1 whitespace-nowrap">
                            {sec.label}
                          </span>
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

          </div>

        </div>
      </div>

    </div>
  );
}
