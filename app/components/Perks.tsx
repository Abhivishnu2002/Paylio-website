"use client";

import { useState } from "react";
import Image from "next/image";

export default function Perks() {
  const [activeRole, setActiveRole] = useState<"freelancer" | "creator">("freelancer");

  const freelancerPerks = [
    {
      name: "Hostinger",
      highlight: "50% Off Hosting",
      description: "Get your portfolio online with high performance cloud hosting and free domains.",
      icon: "/hostinger.png",
    },
    {
      name: "Zoho Books",
      highlight: "1 Year Free Plan",
      description: "Manage invoices, automate billing, and file GST returns seamlessly without stress.",
      icon: "/zoho-books.png",
    },
    {
      name: "Slack Pro",
      highlight: "30% Discount",
      description: "Organize client communications, share mockups, and integrate team workflows.",
      icon: "/slack-pro.png",
    },
    {
      name: "Notion Plus",
      highlight: "12 Months Free",
      description: "Organize project tasks, write specs, and run client portals in one shared docs workspace.",
      icon: "/notion.png",
    },
  ];

  const creatorPerks = [
    {
      name: "Adobe CC",
      highlight: "20% Off License",
      description: "Access Premiere Pro, Photoshop, After Effects, and 20+ other industry leading creative apps.",
      icon: "/adobe-cc.png",
    },
    {
      name: "Figma Team",
      highlight: "3 Months Free",
      description: "Collaborate in real time on UI kits, wireframes, client assets, and design guides.",
      icon: "/figma.png",
    },
    {
      name: "Canva Pro",
      highlight: "30% Discount",
      description: "Design video thumbnails, media kits, pitch decks, and social banners in minutes.",
      icon: "/canva.png",
    },
    {
      name: "CapCut Pro",
      highlight: "3 Months Free",
      description: "Edit highly engaging short-form TikToks, Instagram reels, and YouTube shorts with AI assets.",
      icon: "/capcut.png",
    },
  ];

  const activePerks = activeRole === "freelancer" ? freelancerPerks : creatorPerks;

  return (
    <section
      id="perks"
      className="relative py-16 sm:py-24 overflow-hidden select-none animate-fade-in"
      style={{
        background: "linear-gradient(135deg, #FCFDFF 0%, #F3F8FD 100%)",
      }}
    >
      {/* CSS Utility to hide scrollbar */}
      <style
        dangerouslySetInnerHTML={{
          __html: `
            .scrollbar-none::-webkit-scrollbar {
              display: none;
            }
          `,
        }}
      />

      {/* Background Decorative Radial Glows */}
      <div className="absolute left-0 top-0 w-[450px] h-[450px] bg-[#E8DCFF]/30 rounded-full blur-3xl pointer-events-none z-0" />
      <div className="absolute right-0 bottom-0 w-[600px] h-[600px] bg-[#003566]/5 rounded-full blur-3xl pointer-events-none z-0" />

      {/* Grid Pattern */}
      <div
        className="absolute inset-0 pointer-events-none opacity-50 z-0"
        style={{
          backgroundImage: `
            linear-gradient(to right, rgba(0, 180, 216, 0.04) 1.5px, transparent 1.5px),
            linear-gradient(to bottom, rgba(0, 180, 216, 0.04) 1.5px, transparent 1.5px)
          `,
          backgroundSize: "44px 44px",
        }}
      />

      <div className="max-w-7xl mx-auto px-6 lg:px-12 relative z-10 w-full">
        {/* Header Section */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10 sm:mb-16 select-none">
          <div className="max-w-2xl text-left">
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-[900] text-[#1B2559] tracking-tight leading-[1.15] mb-4">
              Exclusive Perks <br /> Tailored For You.
            </h2>
            <p className="text-[#555B6E] text-sm sm:text-base md:text-[17px] leading-relaxed font-medium opacity-85">
              Get pre-negotiated deals on industry-leading software. Switch between roles to unlock professional software saving collections.
            </p>
          </div>

          {/* Toggle Switch */}
          <div className="flex-shrink-0 self-start lg:self-end">
            <div className="inline-flex p-1 bg-white border border-[#E2E8F0] rounded-xl sm:rounded-2xl shadow-[0_4px_12px_rgba(27,37,89,0.03)]">
              <button
                onClick={() => setActiveRole("freelancer")}
                className={`px-3.5 sm:px-5 py-2 sm:py-2.5 rounded-lg sm:rounded-xl text-xs sm:text-sm font-bold transition-all duration-300 cursor-pointer ${
                  activeRole === "freelancer"
                    ? "bg-[#1B2559] text-white shadow-[0_2px_6px_rgba(27,37,89,0.12)] sm:shadow-[0_4px_10px_rgba(27,37,89,0.15)]"
                    : "text-[#555B6E] hover:text-[#1B2559]"
                }`}
              >
                Freelancer Perks
              </button>
              <button
                onClick={() => setActiveRole("creator")}
                className={`px-3.5 sm:px-5 py-2 sm:py-2.5 rounded-lg sm:rounded-xl text-xs sm:text-sm font-bold transition-all duration-300 cursor-pointer ${
                  activeRole === "creator"
                    ? "bg-[#1B2559] text-white shadow-[0_2px_6px_rgba(27,37,89,0.12)] sm:shadow-[0_4px_10px_rgba(27,37,89,0.15)]"
                    : "text-[#555B6E] hover:text-[#1B2559]"
                }`}
              >
                Creator Perks
              </button>
            </div>
          </div>
        </div>

        {/* Cards Grid / Carousel */}
        <div
          key={activeRole}
          className="flex overflow-x-auto pb-6 sm:pb-0 sm:grid sm:grid-cols-2 lg:grid-cols-4 gap-5 sm:gap-6 w-auto sm:w-full -mx-6 px-6 sm:mx-0 sm:px-0 snap-x snap-mandatory scrollbar-none animate-fade-in"
          style={{ scrollbarWidth: "none", msOverflowStyle: "none" }}
        >
          {activePerks.map((perk) => (
            <div
              key={perk.name}
              className="group p-6 md:p-8 rounded-[24px] border border-[#E2E8F0]/70 bg-white/75 backdrop-blur-md shadow-[0_12px_30px_rgba(27,37,89,0.015)] transition-all duration-300 hover:shadow-[0_20px_45px_rgba(27,37,89,0.05)] hover:-translate-y-1 hover:border-blue-100/60 flex flex-col justify-between h-full cursor-pointer w-[80vw] max-w-[290px] sm:w-auto sm:max-w-none flex-shrink-0 snap-start min-h-[205px]"
            >
              <div>
                {/* Header: Icon & Titles */}
                <div className="flex gap-4 items-start mb-5">
                  <div className="w-[52px] h-[52px] rounded-2xl border border-slate-100/80 bg-white flex items-center justify-center p-2 flex-shrink-0 shadow-[0_4px_10px_rgba(0,0,0,0.02)] transition-transform duration-300 group-hover:scale-[1.03]">
                    <Image
                      src={perk.icon}
                      alt={`${perk.name} icon`}
                      width={40}
                      height={40}
                      className="w-10 h-10 object-contain"
                    />
                  </div>
                  <div className="flex flex-col text-left leading-tight mt-0.5">
                    <h3 className="text-[20px] font-[900] text-[#1B2559] tracking-tight">
                      {perk.name}
                    </h3>
                    <span className="text-[14px] font-[900] text-[#16A34A] tracking-tight mt-1">
                      {perk.highlight}
                    </span>
                  </div>
                </div>

                {/* Description */}
                <p className="text-[#555B6E] text-[13px] leading-relaxed font-medium opacity-85 text-left">
                  {perk.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
