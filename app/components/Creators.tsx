"use client";

import Image from "next/image";

export default function Creators() {
  const points = [
    "Manage sponsorships & brand collaborations.",
    "Track payouts from YouTube, Stripe & AdSense.",
    "Send custom payment links to global sponsors.",
    "Real-time revenue analytics by channel.",
  ];

  const creators = [
    "/creator1.png",
    "/creator2.png",
    "/creator3.png",
    "/creeator4.png", // Note: Spelled with double 'e' as in public directory
  ];

  return (
    <section id="creators" className="relative py-24 bg-[#F5F0FF] overflow-hidden select-none">
      {/* CSS Keyframes for vertical marquee infinite scroll */}
      <style
        dangerouslySetInnerHTML={{
          __html: `
            @keyframes marquee-y {
              0% {
                transform: translateY(0);
              }
              100% {
                transform: translateY(-50%);
              }
            }
            .animate-marquee-y {
              animation: marquee-y 18s linear infinite;
            }
            .animate-marquee-y:hover {
              animation-play-state: paused;
            }
          `,
        }}
      />

      {/* Background Decorative Organic Wave on the left half */}
      <div className="absolute left-0 top-0 h-full w-[45%] pointer-events-none overflow-hidden z-0">
        <svg
          className="absolute left-0 top-0 h-full w-full text-[#E8DCFF]/60"
          fill="currentColor"
          viewBox="0 0 400 800"
          preserveAspectRatio="none"
        >
          <path d="M 240 0 C 80 180, 360 450, 160 800 L 0 800 L 0 0 Z" />
        </svg>
      </div>

      {/* Grid Pattern on the right half */}
      <div
        className="absolute right-0 top-0 w-[55%] h-full pointer-events-none opacity-60 z-0"
        style={{
          backgroundImage: `
            linear-gradient(to right, rgba(27, 37, 89, 0.05) 1.5px, transparent 1.5px),
            linear-gradient(to bottom, rgba(27, 37, 89, 0.05) 1.5px, transparent 1.5px)
          `,
          backgroundSize: "44px 44px",
          maskImage: "linear-gradient(to right, transparent, black 12%)",
          WebkitMaskImage: "linear-gradient(to right, transparent, black 12%)",
        }}
      />

      <div className="max-w-7xl mx-auto px-6 lg:px-12 relative z-10 w-full">
        {/* Title & Description at the top on mobile/tablet (hidden on lg) */}
        <div className="block lg:hidden mb-8 text-left">
          <h2 className="text-[34px] sm:text-4xl md:text-5xl font-[900] text-[#1B2559] tracking-tight leading-[1.15] mb-4 select-none">
            Built for Creators.
          </h2>
          <p className="text-[#555B6E] text-sm sm:text-base md:text-[17px] leading-relaxed font-medium opacity-80 select-none max-w-2xl">
            Whether you publish videos, write newsletters, or run brand deals, Paylio makes it easy to collect sponsorships, monitor platform earnings, and manage creative expenses.
          </p>
        </div>

        {/* The main responsive grid layout */}
        <div className="grid grid-cols-12 gap-6 md:gap-8 lg:gap-8 items-start">
          
          {/* Left Column on mobile: Marquee. On desktop, this is Column 1 (Marquee) */}
          <div className="col-span-5 lg:col-span-4 h-[440px] sm:h-[540px] md:h-[580px] lg:h-[600px] relative overflow-hidden flex justify-center items-center">
            {/* Top Fade Gradient Overlay */}
            <div className="absolute top-0 left-0 w-full h-10 sm:h-16 bg-gradient-to-b from-[#F5F0FF] to-transparent z-20 pointer-events-none" />
            {/* Bottom Fade Gradient Overlay */}
            <div className="absolute bottom-0 left-0 w-full h-10 sm:h-16 bg-gradient-to-t from-[#F5F0FF] to-transparent z-20 pointer-events-none" />

            {/* Scrolling track wrapper */}
            <div className="w-full max-w-[220px] sm:max-w-[260px] xl:max-w-[280px] h-full flex flex-col justify-start">
              <div className="flex flex-col animate-marquee-y">
                {/* List 1 */}
                <div className="flex flex-col gap-4 sm:gap-6 mb-4 sm:mb-6">
                  {creators.map((src, index) => (
                    <div
                      key={`list1-${index}`}
                      className="w-full drop-shadow-[0_6px_15px_rgba(27,37,89,0.06)] hover:scale-[1.03] transition-transform duration-300 rounded-2xl overflow-hidden cursor-pointer"
                    >
                      <img
                        src={src}
                        alt={`Creator ${index + 1}`}
                        className="w-full h-auto rounded-2xl block"
                      />
                    </div>
                  ))}
                </div>
                {/* List 2 */}
                <div className="flex flex-col gap-4 sm:gap-6 mb-4 sm:mb-6">
                  {creators.map((src, index) => (
                    <div
                      key={`list2-${index}`}
                      className="w-full drop-shadow-[0_6px_15px_rgba(27,37,89,0.06)] hover:scale-[1.03] transition-transform duration-300 rounded-2xl overflow-hidden cursor-pointer"
                    >
                      <img
                        src={src}
                        alt={`Creator Duplicate ${index + 1}`}
                        className="w-full h-auto rounded-2xl block"
                      />
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Middle Column: Copy + Mobile Mockup. On desktop, this is Column 2 (Copy span 5) */}
          <div className="col-span-7 lg:col-span-5 flex flex-col justify-start text-left">
            {/* Desktop-only Title & Description */}
            <div className="hidden lg:block">
              <h2 className="text-4xl md:text-5xl font-[900] text-[#1B2559] tracking-tight leading-[1.15] mb-6 select-none">
                Built for Creators.
              </h2>
              <p className="text-[#555B6E] text-base md:text-[17px] leading-relaxed font-medium opacity-80 mb-8 max-w-md select-none">
                Whether you publish videos, write newsletters, or run brand deals, Paylio makes it easy to collect sponsorships, monitor platform earnings, and manage creative expenses.
              </p>
            </div>

            {/* Mobile-only Mockup (inside the right column) - Aligned to most right */}
            <div className="block lg:hidden flex justify-end items-center relative pb-6">
              <div className="absolute w-[160px] h-[160px] bg-[#DCFEFF]/40 rounded-full blur-3xl pointer-events-none right-0" />
              <div className="relative w-full max-w-[130px] sm:max-w-[160px] aspect-[9/18.5] drop-shadow-[0_15px_30px_rgba(27,37,89,0.12)] cursor-pointer animate-float-2">
                <Image
                  src="/creator-mockup.png"
                  alt="Creators Phone Mockup"
                  fill
                  className="object-contain"
                  priority
                />
                <div className="absolute -bottom-6 left-1/2 -translate-x-1/2 w-[85%] h-4 bg-slate-950/10 rounded-full blur-lg pointer-events-none" />
              </div>
            </div>

            {/* Points checklist list (Both mobile and desktop) */}
            <ul className="space-y-3 sm:space-y-4 select-none">
              {points.map((point) => (
                <li key={point} className="flex items-start gap-2.5 sm:gap-3.5">
                  {/* Grass Green Checkmark SVG */}
                  <svg
                    className="w-4.5 h-4.5 sm:w-5.5 sm:h-5.5 text-[#16A34A] flex-shrink-0 mt-0.5"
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
                  <span className="text-[#555B6E] font-medium text-[11px] sm:text-sm lg:text-[16px] xl:text-[17px] leading-snug">
                    {point}
                  </span>
                </li>
              ))}
            </ul>
          </div>

          {/* Right Column: Mockup (Desktop only) */}
          <div className="hidden lg:flex lg:col-span-3 justify-center items-center relative py-6">
            <div className="absolute w-[240px] h-[240px] bg-[#DCFEFF]/40 rounded-full blur-3xl pointer-events-none" />
            <div className="relative w-full max-w-[190px] xl:max-w-[210px] aspect-[9/18.5] drop-shadow-[0_25px_50px_rgba(27,37,89,0.15)] transition-transform duration-500 hover:scale-[1.02] cursor-pointer animate-float-2">
              <Image
                src="/creator-mockup.png"
                alt="Creators Phone Mockup"
                fill
                className="object-contain"
                priority
              />
              <div className="absolute -bottom-8 left-1/2 -translate-x-1/2 w-[85%] h-5 bg-slate-950/10 rounded-full blur-lg pointer-events-none" />
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
