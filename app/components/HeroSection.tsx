"use client";

import Image from "next/image";
import Link from "next/link";
import PhoneMockup from "./PhoneMockup";

export default function HeroSection() {
  return (
    <section
      className="relative min-h-[90vh] lg:min-h-screen flex flex-col lg:flex-row lg:items-center pt-28 pb-0 lg:py-0 overflow-hidden"
      style={{
        background: "linear-gradient(135deg, #97E4FA 0%, #DDFFFF 50%, #8CE3F7 100%)",
      }}
    >
      {/* Yellow Diagonal Stripe Accents (utilizing the official Figma yellow-lines.png asset) */}
      <div className="absolute left-1/2 -translate-x-1/2 lg:left-auto lg:translate-x-0 right-auto lg:right-0 bottom-0 w-[90%] sm:w-[70%] md:w-[60%] lg:w-[46%] h-[88%] md:h-[94%] pointer-events-none select-none z-0">
        <Image
          src="/yellow-lines.svg"
          alt="Yellow diagonal stripes accent"
          fill
          className="object-contain object-bottom lg:object-right-bottom"
          priority
        />
      </div>

      <div className="max-w-7xl mx-auto w-full px-6 lg:px-12 flex flex-col lg:grid lg:grid-cols-12 gap-8 lg:gap-12 flex-grow justify-between relative z-10">
        {/* Left Column: Copy & CTAs */}
        <div className="lg:col-span-7 flex flex-col justify-center text-left py-6 lg:py-24 relative z-10">
          {/* Main Title */}
          <h1 className="text-5xl md:text-6xl lg:text-7xl font-[900] text-[#1B2559] tracking-tight leading-[1.12] mb-6 select-none">
            <span className="block opacity-0 animate-fade-in-up">
              Get Paid<span className="text-[#FFB800]">.</span>
            </span>
            <span className="block opacity-0 animate-fade-in-up delay-100">
              Track Profit<span className="text-[#FFB800]">.</span>
            </span>
            <span className="block opacity-0 animate-fade-in-up delay-200">
              Grow Wealth<span className="text-[#FFB800]">.</span>
            </span>
          </h1>

          {/* Subtitle description */}
          <p className="text-base md:text-lg text-[#555B6E] leading-relaxed max-w-lg mb-8 opacity-0 animate-fade-in-up delay-300">
            Paylio helps freelancers and creators collect payments, manage
            invoices, analyze earnings, invest profits, and unlock exclusive
            software discounts. All in one place.
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-wrap items-center gap-4 mb-8 opacity-0 animate-fade-in-up delay-400">
            {/* Google Play Button */}
            <Link
              href="https://play.google.com/store/apps/details?id=com.kaiztren.paylio&pcampaignid=web_share"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-3 bg-[#1B2559] hover:bg-[#11183c] text-white px-5 h-[54px] rounded-xl transition-all duration-300 shadow-md hover:shadow-lg active:scale-[0.98]"
            >
              <Image
                src="/google-play.png"
                alt="Google Play icon"
                width={28}
                height={28}
                className="w-7 h-7 object-contain"
              />
              <div className="flex flex-col text-left leading-none">
                <span className="text-[10px] font-bold tracking-widest text-[#94A3B8] uppercase">
                  GET IT ON
                </span>
                <span className="text-[16px] font-black">Google Play</span>
              </div>
            </Link>

            {/* Explore Features Button */}
            <Link
              href="#features"
              className="flex items-center gap-2 border-2 border-[#1B2559]/20 bg-[#E0F2FE]/40 hover:bg-[#E0F2FE]/70 text-[#1B2559] px-6 h-[54px] rounded-xl text-base font-bold transition-all duration-300 active:scale-[0.98]"
            >
              Explore the features
              <span className="text-lg">→</span>
            </Link>
          </div>


        </div>

        {/* Right Column: Floating Mockup (Aligned to bottom-right of viewport on desktop) */}
        <div className="lg:col-span-5 flex justify-center lg:justify-end relative h-auto lg:h-auto lg:static w-full mt-auto flex-shrink-0 z-20">
          <div className="relative w-full max-w-[260px] sm:max-w-[320px] md:max-w-[380px] lg:absolute lg:right-[4%] lg:-bottom-10 lg:w-[42%] lg:max-w-[580px] xl:max-w-[640px] z-20 flex items-end h-auto">
            <PhoneMockup />
          </div>
        </div>
      </div>
    </section>
  );
}
