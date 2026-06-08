"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Lock scroll when mobile menu is open
  useEffect(() => {
    if (isMobileMenuOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [isMobileMenuOpen]);

  return (
    <>
      <nav
        className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 border-b ${
          isScrolled
            ? "bg-white/70 backdrop-blur-md shadow-xs border-slate-200/50 py-3"
            : "bg-transparent border-transparent py-5"
        }`}
      >
        <div className="max-w-7xl mx-auto px-6 lg:px-12 flex items-center justify-between">
          {/* Brand Logo */}
          <Link href="/" className="relative flex items-center">
            <Image
              src="/paylio_logo.png"
              alt="Paylio Logo"
              width={150}
              height={44}
              className="w-auto h-10 lg:h-[42px] object-contain"
              priority
            />
          </Link>

          {/* Right Side Group: Navigation Links + Download App CTA (Desktop) */}
          <div className="hidden md:flex items-center space-x-8 lg:space-x-10">
            <div className="flex items-center space-x-8 lg:space-x-10">
              {["Features", "Freelancers", "Creators", "Perks"].map((item) => (
                <Link
                  key={item}
                  href={`#${item.toLowerCase()}`}
                  className="text-[15px] lg:text-[16px] font-bold text-[#1B2559]/80 hover:text-[#1B2559] transition-colors relative after:absolute after:bottom-[-4px] after:left-0 after:w-0 after:h-[2px] after:bg-[#1B2559] hover:after:w-full after:transition-all after:duration-300"
                >
                  {item}
                </Link>
              ))}
            </div>

            <Link
              href="https://play.google.com/store/apps/details?id=com.kaiztren.paylio&pcampaignid=web_share"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 bg-[#1B2559] hover:bg-[#11183c] text-white px-5 py-2.5 rounded-lg text-sm font-bold tracking-wide transition-all active:scale-[0.98] shadow-sm whitespace-nowrap"
            >
              Download App
              <svg
                className="w-4 h-4"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2.5"
                  d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4"
                />
              </svg>
            </Link>
          </div>

          {/* Hamburger Menu Toggle (Mobile) */}
          <button
            onClick={() => setIsMobileMenuOpen(true)}
            className="md:hidden p-2 rounded-lg text-[#1B2559] hover:bg-slate-100/50 transition-colors focus:outline-hidden cursor-pointer"
            aria-label="Open menu"
          >
            <svg
              className="w-6.5 h-6.5"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2.5"
                d="M4 6h16M4 12h16M4 18h16"
              />
            </svg>
          </button>
        </div>
      </nav>

      {/* Mobile Menu Drawer Overlay */}
      <div
        className={`fixed inset-0 z-50 bg-[#1B2559] text-white flex flex-col md:hidden transition-all duration-300 ease-in-out ${
          isMobileMenuOpen
            ? "opacity-100 translate-x-0"
            : "opacity-0 translate-x-full pointer-events-none"
        }`}
      >
        {/* Drawer Header */}
        <div className="flex items-center justify-between px-6 py-5 border-b border-white/10 flex-shrink-0">
          <Link href="/" onClick={() => setIsMobileMenuOpen(false)}>
            <Image
              src="/paylio_logo.png"
              alt="Paylio Logo"
              width={130}
              height={38}
              className="w-auto h-9 object-contain brightness-0 invert"
            />
          </Link>
          <button
            onClick={() => setIsMobileMenuOpen(false)}
            className="p-2 text-white hover:bg-white/10 rounded-lg transition-colors focus:outline-hidden cursor-pointer"
            aria-label="Close menu"
          >
            <svg
              className="w-6.5 h-6.5"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2.5"
                d="M6 18L18 6M6 6l12 12"
              />
            </svg>
          </button>
        </div>

        {/* Drawer Links & CTAs */}
        <div className="flex flex-col items-center justify-center gap-8 flex-grow px-6 py-12">
          {["Features", "Freelancers", "Creators", "Perks"].map((item) => (
            <Link
              key={item}
              href={`#${item.toLowerCase()}`}
              onClick={() => setIsMobileMenuOpen(false)}
              className="text-2xl font-bold tracking-wide text-slate-200 hover:text-white transition-colors"
            >
              {item}
            </Link>
          ))}

          <Link
            href="https://play.google.com/store/apps/details?id=com.kaiztren.paylio&pcampaignid=web_share"
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => setIsMobileMenuOpen(false)}
            className="flex items-center gap-2 bg-white hover:bg-slate-100 text-[#1B2559] px-8 py-3.5 rounded-xl text-base font-bold tracking-wide transition-all active:scale-[0.98] shadow-md w-full max-w-xs justify-center mt-6"
          >
            Download App
            <svg
              className="w-5 h-5"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2.5"
                d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4"
              />
            </svg>
          </Link>
        </div>
      </div>
    </>
  );
}
