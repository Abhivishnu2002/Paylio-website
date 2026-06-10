import Image from "next/image";

export default function PhoneMockup() {
  return (
    <div
      className="relative w-full max-w-[480px] lg:max-w-[580px] xl:max-w-[640px] mx-auto flex items-end justify-center h-auto"
    >
      {/* Entry animation wrapper (slides up and fades in on page load) */}
      <div className="opacity-0 animate-fade-in-up delay-300 relative w-full h-auto flex items-end">
        
        {/* Floating Card 1: Invoice Paid (Top-Left) */}
        <div className="hidden lg:flex absolute -left-12 top-[22%] z-30 animate-float-1 items-center gap-3 bg-white/90 backdrop-blur-md border border-white/20 rounded-2xl p-3 shadow-[0_12px_40px_rgba(27,37,89,0.08)] select-none">
          <div className="w-10 h-10 rounded-xl bg-green-50 flex items-center justify-center flex-shrink-0">
            {/* Green Check Icon */}
            <svg className="w-5 h-5 text-green-500" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="3">
              <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
            </svg>
          </div>
          <div className="flex flex-col text-left leading-tight pr-2">
            <span className="text-[11px] font-bold text-slate-400 uppercase tracking-wider">Invoice Paid</span>
            <span className="text-[15px] font-black text-[#1B2559]">+$1,450.00</span>
          </div>
        </div>

        {/* Floating Card 2: Auto-Invest (Mid-Right) */}
        <div className="hidden lg:flex absolute -right-8 top-[42%] z-30 animate-float-2 items-center gap-3 bg-white/90 backdrop-blur-md border border-white/20 rounded-2xl p-3 shadow-[0_12px_40px_rgba(27,37,89,0.08)] select-none">
          <div className="w-10 h-10 rounded-xl bg-amber-50 flex items-center justify-center flex-shrink-0">
            {/* Gold Growth Arrow SVG */}
            <svg className="w-5 h-5 text-amber-500" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2.5">
              <path strokeLinecap="round" strokeLinejoin="round" d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" />
            </svg>
          </div>
          <div className="flex flex-col text-left leading-tight pr-2">
            <span className="text-[11px] font-bold text-slate-400 uppercase tracking-wider">Auto-Invest</span>
            <span className="text-[15px] font-black text-[#1B2559]">₹5,000 / mo</span>
          </div>
        </div>

        {/* Floating Card 3: Notion Plus (Bottom-Left) */}
        <div className="hidden lg:flex absolute -left-8 bottom-[24%] z-30 animate-float-3 items-center gap-3 bg-white/90 backdrop-blur-md border border-white/20 rounded-2xl p-3 shadow-[0_12px_40px_rgba(27,37,89,0.08)] select-none">
          <div className="w-10 h-10 rounded-xl bg-white border border-slate-100 flex items-center justify-center flex-shrink-0 overflow-hidden">
            <Image
              src="/notion.png"
              alt="Notion logo"
              width={24}
              height={24}
              className="w-6 h-6 object-contain"
            />
          </div>
          <div className="flex flex-col text-left leading-tight pr-2">
            <span className="text-[11px] font-bold text-slate-400 uppercase tracking-wider">Notion Plus</span>
            <span className="text-[15px] font-black text-[#16A34A]">15% Discount</span>
          </div>
        </div>

        {/* Main Phone Mockup */}
        <div className="float-animation relative w-full h-auto drop-shadow-[0_30px_50px_rgba(27,37,89,0.15)] flex items-end">
          <Image
            src="/hero-phone.png"
            alt="Paylio App Screen mockup"
            width={640}
            height={750}
            priority
            className="w-full h-auto object-contain object-bottom select-none"
            draggable={false}
          />
        </div>

      </div>
    </div>
  );
}
