"use client";

import Image from "next/image";
import Link from "next/link";

export default function ActionSection() {
  return (
    <section
      className="relative py-12 sm:py-16 md:py-20 lg:py-24 overflow-hidden select-none"
      style={{
        background: "linear-gradient(135deg, #97E4FA 0%, #DDFFFF 50%, #8CE3F7 100%)",
      }}
    >
      {/* Background Glows */}
      <div className="absolute left-0 top-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-[#E8DCFF]/30 rounded-full blur-3xl pointer-events-none z-0" />
      <div className="absolute right-0 bottom-0 w-[550px] h-[550px] bg-[#003566]/10 rounded-full blur-3xl pointer-events-none z-0" />

      {/* Grid Pattern */}
      <div
        className="absolute inset-0 pointer-events-none opacity-40 z-0"
        style={{
          backgroundImage: `
            linear-gradient(to right, rgba(0, 180, 216, 0.08) 1.5px, transparent 1.5px),
            linear-gradient(to bottom, rgba(0, 180, 216, 0.08) 1.5px, transparent 1.5px)
          `,
          backgroundSize: "44px 44px",
        }}
      />



      <div className="max-w-7xl mx-auto px-6 lg:px-12 relative z-10 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 md:gap-12 lg:gap-16 items-center w-full">
          
          {/* Left Column: CSS iPhone Mockup with Autoplay Video (comes 2nd on mobile/tablet for better reading hierarchy) */}
          <div className="col-span-12 lg:col-span-5 flex flex-col justify-center items-center relative py-4 sm:py-6 md:py-8 lg:py-10 order-2 lg:order-1">
            {/* Soft backdrop glow behind phone */}
            <div className="absolute w-[280px] h-[280px] bg-[#DCFEFF]/70 rounded-full blur-3xl pointer-events-none z-0" />
            
            {/* iPhone Mockup Frame (Floating gently) */}
            <div className="relative w-full max-w-[280px] sm:max-w-[310px] aspect-[9/19] rounded-[44px] md:rounded-[48px] border-[10px] md:border-[12px] border-slate-900 bg-black shadow-[0_25px_50px_rgba(27,37,89,0.18)] select-none z-10 animate-float-1 overflow-hidden flex items-center justify-center">
              {/* Home indicator bar at bottom */}
              <div className="absolute bottom-2.5 left-1/2 -translate-x-1/2 w-32 h-[4px] bg-white/40 rounded-full z-30 pointer-events-none" />

              {/* Video container */}
              <div className="relative w-full h-full overflow-hidden rounded-[32px] md:rounded-[36px] bg-zinc-950 flex items-center justify-center">
                <video
                  src="/demo.mp4"
                  muted
                  autoPlay
                  loop
                  playsInline
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
            
            {/* Floor Drop Shadow */}
            <div className="absolute bottom-0 sm:bottom-4 left-1/2 -translate-x-1/2 w-[60%] h-6 bg-slate-950/12 rounded-full blur-xl pointer-events-none z-0" />
          </div>

          {/* Right Column: Copywriting (comes 1st on mobile/tablet) */}
          <div className="col-span-12 lg:col-span-7 flex flex-col justify-center text-center lg:text-left order-1 lg:order-2">
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-[900] text-[#1B2559] tracking-tight leading-[1.15] mb-6">
              Experience Paylio <br /> in Action.
            </h2>
            <p className="text-[#555B6E] text-sm sm:text-base lg:text-[17px] leading-relaxed font-bold opacity-80 mb-8 max-w-xl mx-auto lg:mx-0">
              See how easily freelancers and creators can manage client invoices, accept international payments, track business profits, and auto-invest surplus income.
            </p>
            
            {/* Desktop-only Google Play CTA Button */}
            <div className="hidden lg:flex justify-start">
              <Link
                href="https://play.google.com/store/apps/details?id=com.kaiztren.paylio&pcampaignid=web_share"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3 bg-[#1B2559] hover:bg-[#11183c] text-white px-5 h-[54px] rounded-xl transition-all duration-300 shadow-md hover:shadow-lg active:scale-[0.98] w-fit"
              >
                <Image
                  src="/google-play.png"
                  alt="Google Play icon"
                  width={28}
                  height={28}
                  className="w-7 h-7 object-contain"
                />
                <div className="flex flex-col text-left gap-1 leading-none">
                  <span className="text-[10px] font-bold tracking-widest text-[#94A3B8] uppercase">
                    GET IT ON
                  </span>
                  <span className="text-[16px] font-black">Google Play</span>
                </div>
              </Link>
            </div>
          </div>

        </div>

        {/* Mobile-only Google Play CTA Button (renders at the bottom on mobile/tablet) */}
        <div className="flex justify-center mt-10 lg:hidden w-full relative z-10">
          <Link
            href="https://play.google.com/store/apps/details?id=com.kaiztren.paylio&pcampaignid=web_share"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-3 bg-[#1B2559] hover:bg-[#11183c] text-white px-5 h-[54px] rounded-xl transition-all duration-300 shadow-md hover:shadow-lg active:scale-[0.98] w-fit"
          >
            <Image
              src="/google-play.png"
              alt="Google Play icon"
              width={28}
              height={28}
              className="w-7 h-7 object-contain"
            />
            <div className="flex flex-col text-left gap-1 leading-none">
              <span className="text-[10px] font-bold tracking-widest text-[#94A3B8] uppercase">
                GET IT ON
              </span>
              <span className="text-[16px] font-black">Google Play</span>
            </div>
          </Link>
        </div>
      </div>
    </section>
  );
}
