"use client";

import Image from "next/image";
import { useState } from "react";

export default function FrictionSection() {
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);

  const apps = [
    {
      title: "Payment App",
      desc: "For getting paid",
      icon: "/payment-app.png",
    },
    {
      title: "Spreadsheet",
      desc: "For book keeping",
      icon: "/spreadsheet.png",
    },
    {
      title: "Expense Tracker",
      desc: "For tax deductions",
      icon: "/expense-tracker.png",
    },
    {
      title: "Investment App",
      desc: "For savings & SIPs",
      icon: "/investment-app.png",
    },
    {
      title: "Coupon Website",
      desc: "For software discounts",
      icon: "/coupon-app.png",
    },
  ];

  // Coordinates matching the exact layout:
  // Left column width is 260px. Placing starting point at x=300 to leave spacing after text.
  // Right column is at right-[40px] with width 150px (starts at x=810).
  // Target arrow head points to the left edge of the block (around x=790).
  // Centers (using container height 544px, spacing out the 5 items evenly):
  // Item 0: y=62
  // Item 1: y=167
  // Item 2: y=272
  // Item 3: y=377
  // Item 4: y=482
  const paths = [
    "M 300 62 C 480 62, 580 272, 790 272",
    "M 300 167 C 440 167, 580 272, 790 272",
    "M 300 272 L 790 272",
    "M 300 377 C 440 377, 580 272, 790 272",
    "M 300 482 C 480 482, 580 272, 790 272",
  ];

  return (
    <section id="features" className="relative py-24 bg-[#DCFEFF] overflow-hidden">
      {/* CSS Animation for SVG flow and pulse */}
      <style
        dangerouslySetInnerHTML={{
          __html: `
            @keyframes glow-flow {
              0% {
                stroke-dashoffset: 400;
              }
              100% {
                stroke-dashoffset: 0;
              }
            }
            .glow-line {
              stroke-dasharray: 60, 240;
              animation: glow-flow 6s linear infinite;
            }
            .glow-line-fast {
              stroke-dasharray: 60, 240;
              animation: glow-flow 3.5s linear infinite;
            }
          `,
        }}
      />

      {/* Right side background grid pattern (cyan/blue lines) */}
      <div
        className="absolute right-0 top-0 w-full lg:w-[48%] h-full pointer-events-none opacity-40 lg:opacity-100"
        style={{
          backgroundImage: `
            linear-gradient(to right, rgba(0, 180, 216, 0.12) 1.5px, transparent 1.5px),
            linear-gradient(to bottom, rgba(0, 180, 216, 0.12) 1.5px, transparent 1.5px)
          `,
          backgroundSize: "44px 44px",
          maskImage: "linear-gradient(to right, transparent, black 12%)",
          WebkitMaskImage: "linear-gradient(to right, transparent, black 12%)",
        }}
      />

      <div className="max-w-7xl mx-auto px-6 lg:px-12 relative z-10">
        {/* Header Block */}
        <div className="text-center max-w-2xl mx-auto mb-16 lg:mb-20">
          <h2 className="text-4xl md:text-5xl font-[900] text-[#1B2559] tracking-tight leading-[1.15] mb-6">
            Too many tools.
            <br />
            Too much friction.
          </h2>
          <p className="text-[#555B6E] text-base md:text-[17px] leading-relaxed font-bold opacity-80">
            Freelancers and creators have to stitch together five different apps to run their
            business. Paylio unites them in a single cohesive operating system.
          </p>
        </div>

        {/* Layout Area */}
        <div className="relative w-full max-w-[1000px] mx-auto">
          
          {/* Desktop Flow Layout (lg screens and up) */}
          <div className="hidden lg:block relative w-full h-[544px]">
            {/* Left side items container */}
            <div className="absolute left-[2%] top-0 w-[26%] h-full flex flex-col justify-between py-[30px] z-20">
              {apps.map((app, index) => {
                const isHovered = hoveredIndex === index;
                return (
                  <div
                    key={app.title}
                    onMouseEnter={() => setHoveredIndex(index)}
                    onMouseLeave={() => setHoveredIndex(null)}
                    className={`flex items-center gap-4 transition-all duration-300 w-full h-[64px] cursor-pointer group
                      ${isHovered ? "translate-x-2.5" : ""}
                    `}
                  >
                    {/* Dark Blue Icon Container */}
                    <div className="w-[52px] h-[52px] rounded-xl bg-[#1B2559] flex items-center justify-center flex-shrink-0 shadow-sm transition-transform duration-300 group-hover:scale-105">
                      <Image
                        src={app.icon}
                        alt={`${app.title} icon`}
                        width={24}
                        height={24}
                        className="w-6 h-6 object-contain"
                      />
                    </div>
                    {/* Label Column */}
                    <div className="flex flex-col text-left leading-tight min-w-0">
                      <span className="text-[17px] font-[900] text-[#1B2559] tracking-tight transition-colors duration-300 group-hover:text-[#2563EB] truncate">
                        {app.title}
                      </span>
                      <span className="text-[13px] text-[#555B6E] font-extrabold mt-0.5 opacity-60 truncate">
                        {app.desc}
                      </span>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* SVG Connecting Curves */}
            <svg
              className="absolute inset-0 w-full h-full pointer-events-none z-10"
              viewBox="0 0 1000 544"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <defs>
                {/* Glow flow gradient using userSpaceOnUse to avoid zero-height gradient failures on horizontal lines */}
                <linearGradient id="flow-gradient" gradientUnits="userSpaceOnUse" x1="300" y1="0" x2="790" y2="0">
                  <stop offset="0%" stopColor="#1B2559" stopOpacity="0.1" />
                  <stop offset="50%" stopColor="#00E5FF" />
                  <stop offset="100%" stopColor="#2563EB" />
                </linearGradient>

                <linearGradient id="active-glow-gradient" gradientUnits="userSpaceOnUse" x1="300" y1="0" x2="790" y2="0">
                  <stop offset="0%" stopColor="#2563EB" stopOpacity="0.25" />
                  <stop offset="40%" stopColor="#00E5FF" />
                  <stop offset="80%" stopColor="#FFFFFF" />
                  <stop offset="100%" stopColor="#2563EB" />
                </linearGradient>
              </defs>

              {/* Base background paths */}
              {paths.map((d, index) => {
                const isHovered = hoveredIndex === index;
                return (
                  <path
                    key={`base-${index}`}
                    d={d}
                    stroke="#1B2559"
                    strokeWidth={isHovered ? 3 : 2.5}
                    strokeOpacity={isHovered ? 0.95 : 0.75}
                    strokeLinecap="round"
                    className="transition-all duration-300"
                  />
                );
              })}

              {/* Glowing flows on top of base paths */}
              {paths.map((d, index) => {
                const isHovered = hoveredIndex === index;
                const isAnyHovered = hoveredIndex !== null;
                
                // Dim other lines when one is hovered
                const opacity = isHovered ? 1.0 : isAnyHovered ? 0.15 : 0.85;

                return (
                  <path
                    key={`flow-${index}`}
                    d={d}
                    stroke={isHovered ? "url(#active-glow-gradient)" : "url(#flow-gradient)"}
                    strokeWidth={isHovered ? 4.5 : 3.2}
                    strokeLinecap="round"
                    className={`transition-all duration-300 ${
                      isHovered ? "glow-line-fast" : "glow-line"
                    }`}
                    style={{
                      opacity,
                      filter: isHovered 
                      ? "drop-shadow(0 0 7px #00E5FF) drop-shadow(0 0 2px #FFFFFF)" 
                      : "drop-shadow(0 0 3px rgba(0, 229, 255, 0.45))",
                    }}
                  />
                );
              })}

              {/* Arrow Head pointing into Paylio block */}
              <path
                d="M 776 262 L 790 272 L 776 282"
                fill="none"
                stroke="#1B2559"
                strokeWidth={3}
                strokeLinecap="round"
                strokeLinejoin="round"
                className="transition-all duration-300"
                style={{
                  opacity: hoveredIndex !== null ? 1 : 0.85,
                }}
              />
            </svg>

            {/* Right side Paylio Card Container - Individual absolute placement to guarantee vertical centering of the image with the arrow pointer */}
            <div className="absolute right-[4%] top-[132px] w-[17%] text-center select-none z-20">
              <span className="text-[18px] font-[900] text-[#1B2559] block tracking-tight truncate">
                Paylio App
              </span>
              <span className="text-[12px] text-[#555B6E] font-extrabold opacity-60 block mt-0.5 truncate">
                All in one app
              </span>
            </div>
            <div className="absolute right-[5.5%] top-[202px] w-[14%] h-[140px] hover:scale-105 transition-transform duration-500 cursor-pointer select-none z-20">
              <Image
                src="/paylio-block.png"
                alt="Paylio App Block"
                fill
                className="object-contain"
                priority
              />
            </div>
          </div>

          {/* Mobile/Tablet Flow Layout (below lg screens) */}
          <div className="lg:hidden flex flex-col items-center gap-8 w-full max-w-md mx-auto">
            {/* Apps List */}
            <div className="flex flex-col gap-5 w-full">
              {apps.map((app) => (
                <div
                  key={app.title}
                  className="flex items-center gap-4 w-full"
                >
                  <div className="w-[52px] h-[52px] rounded-xl bg-[#1B2559] flex items-center justify-center flex-shrink-0 shadow-sm">
                    <Image
                      src={app.icon}
                      alt={`${app.title} icon`}
                      width={24}
                      height={24}
                      className="w-6 h-6 object-contain"
                    />
                  </div>
                  <div className="flex flex-col text-left leading-tight">
                    <span className="text-[16px] font-[900] text-[#1B2559] tracking-tight">
                      {app.title}
                    </span>
                    <span className="text-xs text-[#555B6E] font-bold mt-0.5 opacity-60">
                      {app.desc}
                    </span>
                  </div>
                </div>
              ))}
            </div>

            {/* Glowing Vertical Connector Line */}
            <div className="relative w-full h-20 flex justify-center items-center">
              <svg
                className="w-10 h-full overflow-visible"
                viewBox="0 0 40 80"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  d="M 20 0 L 20 72"
                  stroke="#1B2559"
                  strokeWidth={2.5}
                  strokeOpacity={0.75}
                  strokeLinecap="round"
                />
                <path
                  d="M 20 0 L 20 72"
                  stroke="url(#mobile-glow-gradient)"
                  strokeWidth={3.5}
                  strokeLinecap="round"
                  className="glow-line"
                  style={{
                    filter: "drop-shadow(0 0 4px #00E5FF)",
                  }}
                />
                <path
                  d="M 12 62 L 20 72 L 28 62"
                  fill="none"
                  stroke="#1B2559"
                  strokeWidth={3}
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
                <defs>
                  <linearGradient id="mobile-glow-gradient" gradientUnits="userSpaceOnUse" x1="20" y1="0" x2="20" y2="72">
                    <stop offset="0%" stopColor="#1B2559" stopOpacity="0.1" />
                    <stop offset="50%" stopColor="#00E5FF" />
                    <stop offset="100%" stopColor="#2563EB" />
                  </linearGradient>
                </defs>
              </svg>
            </div>

            {/* Paylio App target */}
            <div className="flex flex-col items-center">
              <div className="text-center mb-4 select-none">
                <span className="text-lg font-black text-[#1B2559] block">
                  Paylio App
                </span>
                <span className="text-xs text-[#555B6E] font-bold opacity-60 block mt-0.5">
                  All in one app
                </span>
              </div>
              <div className="w-[130px] h-[130px] relative active:scale-95 transition-transform duration-300 select-none">
                <Image
                  src="/paylio-block.png"
                  alt="Paylio App Block"
                  fill
                  className="object-contain"
                  priority
                />
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
