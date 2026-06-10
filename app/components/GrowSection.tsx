"use client";

import Image from "next/image";

export default function GrowSection() {
  return (
    <section
      className="relative pt-24 pb-0 lg:py-0 lg:h-screen lg:min-h-[720px] lg:max-h-[820px] flex flex-col justify-between overflow-hidden select-none"
      style={{
        background: "linear-gradient(135deg, #FCFDFF 0%, #DCFEFF 100%)",
      }}
    >
      {/* Background Decorative Radial Glows */}
      <div className="absolute left-0 top-0 w-[450px] h-[450px] bg-[#E8DCFF]/30 rounded-full blur-3xl pointer-events-none z-0" />
      <div className="absolute right-0 bottom-0 w-[600px] h-[600px] bg-[#003566]/10 rounded-full blur-3xl pointer-events-none z-0" />

      {/* Grid Pattern */}
      <div
        className="absolute inset-0 pointer-events-none opacity-50 z-0"
        style={{
          backgroundImage: `
            linear-gradient(to right, rgba(0, 180, 216, 0.05) 1.5px, transparent 1.5px),
            linear-gradient(to bottom, rgba(0, 180, 216, 0.05) 1.5px, transparent 1.5px)
          `,
          backgroundSize: "44px 44px",
        }}
      />

      <div className="max-w-7xl mx-auto px-6 lg:px-12 relative z-10 w-full h-auto lg:h-full flex flex-col justify-between">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-8 lg:mb-4 select-none pt-4 flex-shrink-0">
          <h2 className="text-4xl md:text-5xl font-[900] text-[#1B2559] tracking-tight leading-tight mb-4">
            Grow Your Money Without Leaving Paylio.
          </h2>
          <p className="text-[#555B6E] text-base leading-relaxed font-medium opacity-85 max-w-2xl mx-auto">
            Put your earnings to work. Invest surplus cash in high-yield mutual fund SIPs or secure guaranteed returns with Fixed Deposits directly from your Paylio account.
          </p>
        </div>

        {/* Content Area */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center lg:items-end w-full h-auto lg:h-[calc(100%-120px)] mt-4">
          
          {/* Left Column: Offset Cards (span 7) - Made smaller (max-w-[420px]) */}
          <div className="lg:col-span-7 flex flex-col gap-6 w-full pb-2 sm:pb-4 lg:pb-20 self-center">
            
            {/* Card 1: Systematic Investment Plan (SIP) */}
            <div className="self-center lg:self-start w-full max-w-[420px] p-6 rounded-2xl border border-[#D2E4FF] bg-[#F4F8FF]/90 backdrop-blur-md shadow-[0_10px_30px_rgba(27,37,89,0.03)] transition-all duration-300 hover:shadow-[0_20px_40px_rgba(27,37,89,0.06)] hover:border-blue-400 hover:scale-[1.015] cursor-pointer group">
              <div className="flex gap-3.5 items-start mb-2.5">
                {/* Icon Box */}
                <div className="w-[40px] h-[40px] rounded-xl bg-[#E8FFEB] border border-[#16A34A]/10 flex items-center justify-center flex-shrink-0 shadow-xs transition-transform duration-300 group-hover:scale-105">
                  <Image
                    src="/sip.png"
                    alt="SIP Icon"
                    width={20}
                    height={20}
                    className="w-5 h-5 object-contain"
                  />
                </div>
                {/* Titles */}
                <div className="flex flex-col text-left leading-tight mt-0.5">
                  <h3 className="text-[17px] font-[900] text-[#1B2559] tracking-tight">
                    Systematic Investment Plan (SIP)
                  </h3>
                  <span className="text-[11px] font-black text-[#16A34A] tracking-wide mt-0.5 uppercase">
                    Auto-Invest Wallet Balance
                  </span>
                </div>
              </div>
              {/* Description */}
              <p className="text-[#555B6E] text-[13px] leading-relaxed font-medium opacity-80 text-left pl-[54px]">
                Set up recurring daily, weekly, or monthly investments starting from your wallet balance. Round up client payments to automatically invest the change.
              </p>
            </div>

            {/* Card 2: Fixed Deposits (FD) */}
            <div className="self-center lg:self-end w-full max-w-[420px] p-6 rounded-2xl border border-[#D2E4FF] bg-[#F4F8FF]/90 backdrop-blur-md shadow-[0_10px_30px_rgba(27,37,89,0.03)] transition-all duration-300 hover:shadow-[0_20px_40px_rgba(27,37,89,0.06)] hover:border-blue-400 hover:scale-[1.015] cursor-pointer group">
              <div className="flex gap-3.5 items-start mb-2.5">
                {/* Icon Box */}
                <div className="w-[40px] h-[40px] rounded-xl bg-[#E8FFEB] border border-[#16A34A]/10 flex items-center justify-center flex-shrink-0 shadow-xs transition-transform duration-300 group-hover:scale-105">
                  <Image
                    src="/fixed-deposit.png"
                    alt="FD Icon"
                    width={20}
                    height={20}
                    className="w-5 h-5 object-contain"
                  />
                </div>
                {/* Titles */}
                <div className="flex flex-col text-left leading-tight mt-0.5">
                  <h3 className="text-[17px] font-[900] text-[#1B2559] tracking-tight">
                    Fixed Deposits (FD)
                  </h3>
                  <span className="text-[11px] font-black text-[#16A34A] tracking-wide mt-0.5 uppercase">
                    Secure Guaranteed Returns
                  </span>
                </div>
              </div>
              {/* Description */}
              <p className="text-[#555B6E] text-[13px] leading-relaxed font-medium opacity-80 text-left pl-[54px]">
                Lock in your idle funds in secure Fixed Deposits backed by top-rated partner banks. Enjoy stable, guaranteed interest with the flexibility to withdraw anytime.
              </p>
            </div>

          </div>

          {/* Right Column: iPhone Mockup (span 5 - Shifted to bottom by removing pb-8) */}
          <div className="lg:col-span-5 flex justify-center items-end relative h-auto lg:h-full pb-0 w-full">
            <div className="absolute w-[260px] h-[260px] bg-[#DCFEFF]/40 rounded-full blur-3xl pointer-events-none -bottom-10" />
            <div className="relative w-full max-w-[240px] xl:max-w-[270px] aspect-[9/18.5] drop-shadow-[0_20px_45px_rgba(27,37,89,0.12)] transition-transform duration-500 hover:scale-[1.02] cursor-pointer flex items-end -mb-4 sm:-mb-6 lg:mb-0">
              <Image
                src="/fixed-deposit-mockup.png"
                alt="Fixed Deposit Phone Mockup"
                fill
                className="object-contain object-bottom"
                priority
              />
              {/* Floor Shadow restored */}
              <div className="absolute -bottom-6 left-1/2 -translate-x-1/2 w-[85%] h-5 bg-slate-950/10 rounded-full blur-lg pointer-events-none" />
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
