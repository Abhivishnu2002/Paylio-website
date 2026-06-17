"use client";

import Image from "next/image";
import Link from "next/link";

const NAV_COLUMNS = [
  {
    heading: "Product",
    links: [
      { label: "Features",       href: "#features" },
      { label: "Freelancers",    href: "#freelancers" },
      { label: "Creators",       href: "#creators" },
      { label: "Perks",          href: "#perks" },
    ],
  },
  {
    heading: "Company",
    links: [
      { label: "About Us",        href: "/about" },
      { label: "Careers",         href: "#" },
      { label: "Blog",            href: "#" },
      { label: "FAQs",            href: "/faq" },
      { label: "Contact Support", href: "/contact" },
    ],
  },
  {
    heading: "Legal",
    links: [
      { label: "Privacy Policy",   href: "/privacy-policy" },
      { label: "Terms of Service", href: "/terms-and-conditions" },
      { label: "Refund Policy",    href: "/faq" },
      { label: "Cookie Policy",    href: "/cookie-policy" },
    ],
  },
];

const SOCIALS = [
  {
    label: "Twitter / X",
    href: "https://x.com",
    icon: (
      <svg className="w-[15px] h-[15px] fill-current" viewBox="0 0 24 24" aria-hidden="true">
        <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
      </svg>
    ),
  },
  {
    label: "LinkedIn",
    href: "https://linkedin.com",
    icon: (
      <svg className="w-[15px] h-[15px] fill-current" viewBox="0 0 24 24" aria-hidden="true">
        <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0z" />
      </svg>
    ),
  },
  {
    label: "YouTube",
    href: "https://youtube.com",
    icon: (
      <svg className="w-[15px] h-[15px] fill-current" viewBox="0 0 24 24" aria-hidden="true">
        <path d="M23.498 6.163a3.003 3.003 0 0 0-2.11-2.11C19.517 3.545 12 3.545 12 3.545s-7.516 0-9.387.507a3.003 3.003 0 0 0-2.11 2.11C0 8.033 0 12 0 12s0 3.967.502 5.837a3.003 3.003 0 0 0 2.11 2.11c1.871.507 9.387.507 9.387.507s7.517 0 9.387-.507a3.003 3.003 0 0 0 2.11-2.11C24 15.967 24 12 24 12s0-3.967-.502-5.837zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" />
      </svg>
    ),
  },
  {
    label: "Instagram",
    href: "https://instagram.com",
    icon: (
      <svg className="w-[15px] h-[15px] fill-current" viewBox="0 0 24 24" aria-hidden="true">
        <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.051.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 1 0 0 12.324 6.162 6.162 0 0 0 0-12.324zM12 16a4 4 0 1 1 0-8 4 4 0 0 1 0 8zm6.406-11.845a1.44 1.44 0 1 0 0 2.881 1.44 1.44 0 0 0 0-2.881z" />
      </svg>
    ),
  },
];

/* Colour tokens — all calibrated for #1B2559 navy background */
const C = {
  body:      "#ffffff",          // primary text — white
  muted:     "rgba(255,255,255,0.55)",  // secondary text
  subtle:    "rgba(255,255,255,0.35)",  // tertiary / headings
  divider:   "rgba(255,255,255,0.10)",  // hairline separator
  chipBg:    "rgba(255,255,255,0.07)",  // Ignivox chip background
  chipBorder:"rgba(255,255,255,0.14)",  // Ignivox chip border
};

export default function Footer() {
  return (
    <footer className="relative select-none" style={{ background: "#1B2559" }}>

      {/* ── Top section ─────────────────────────────────────────────── */}
      <div className="max-w-7xl mx-auto px-6 lg:px-16 pt-16 pb-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8">

          {/* Brand column ────────────────────────── */}
          <div className="lg:col-span-5 flex flex-col gap-6">

            {/* Paylio logo */}
            <Link href="/" className="inline-flex items-center">
              <Image
                src="/paylio_logo.png"
                alt="Paylio"
                width={120}
                height={36}
                className="h-8 w-auto object-contain brightness-0 invert"
                priority
              />
            </Link>

            {/* Description */}
            <p className="text-[13px] leading-[1.75] max-w-[320px]" style={{ color: C.muted }}>
              The complete financial workspace for freelancers and creators — invoice clients, track revenue, manage expenses, and grow wealth. All in one place.
            </p>

            {/* Social icons */}
            <div className="flex items-center gap-3">
              {SOCIALS.map(({ label, href, icon }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={label}
                  className="flex items-center justify-center w-8 h-8 rounded-full transition-colors duration-200"
                  style={{ color: C.muted }}
                  onMouseEnter={e => (e.currentTarget.style.color = "#ffffff")}
                  onMouseLeave={e => (e.currentTarget.style.color = C.muted)}
                >
                  {icon}
                </a>
              ))}
            </div>

            {/* Ignivox attribution */}
            <div className="flex flex-col gap-2">
              <span
                className="text-[10px] font-semibold tracking-[0.12em] uppercase"
                style={{ color: C.subtle }}
              >
                A product of
              </span>

              <div
                className="inline-flex items-center gap-3 border rounded-xl px-3.5 py-2.5 w-fit cursor-default"
                style={{ borderColor: C.chipBorder, background: C.chipBg }}
              >
                {/* Logo — transparent container so the image renders naturally */}
                <div className="w-8 h-8 rounded-lg overflow-hidden flex-shrink-0 flex items-center justify-center bg-transparent">
                  <Image
                    src="/ignivox.svg"
                    alt="Ignivox Tech"
                    width={32}
                    height={32}
                    className="w-full h-full object-contain"
                  />
                </div>

                <div className="flex flex-col leading-none">
                  <span className="text-[13px] font-semibold" style={{ color: C.body }}>
                    Ignivox Tech
                  </span>
                  <span className="text-[11px] mt-0.5" style={{ color: C.muted }}>
                    Private Limited
                  </span>
                </div>
              </div>
            </div>

          </div>

          {/* Link columns ───────────────────────── */}
          <div className="lg:col-span-7 grid grid-cols-2 md:grid-cols-3 gap-10 lg:gap-6 lg:pt-1">
            {NAV_COLUMNS.map(({ heading, links }) => (
              <div key={heading} className="flex flex-col gap-4">
                <p
                  className="text-[11px] font-semibold tracking-[0.1em] uppercase mb-1"
                  style={{ color: C.subtle }}
                >
                  {heading}
                </p>
                <ul className="flex flex-col gap-3">
                  {links.map(({ label, href }) => (
                    <li key={label}>
                      <Link
                        href={href}
                        className="text-[13px] transition-colors duration-150"
                        style={{ color: C.muted }}
                        onMouseEnter={e => (e.currentTarget.style.color = "#ffffff")}
                        onMouseLeave={e => (e.currentTarget.style.color = C.muted)}
                      >
                        {label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

        </div>
      </div>

      {/* ── Hairline divider ──────────────────────────────────────────── */}
      <div style={{ borderTop: `1px solid ${C.divider}` }} />

      {/* ── Bottom bar ────────────────────────────────────────────────── */}
      <div className="max-w-7xl mx-auto px-6 lg:px-16 py-6">
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-3">

          {/* Copyright */}
          <p className="text-[12px]" style={{ color: C.muted }}>
            Copyright © 2026 Ignivox Tech Pvt Ltd. All rights reserved.
          </p>

          {/* Legal links with pipe separators */}
          <div className="flex flex-wrap items-center gap-x-4 gap-y-1.5">
            {[
              { label: "Privacy Policy", href: "/privacy-policy" },
              { label: "Terms of Service", href: "/terms-and-conditions" },
              { label: "Refund Policy", href: "/faq" },
            ].map((item, i, arr) => (
              <span key={item.label} className="flex items-center gap-4">
                <Link
                  href={item.href}
                  className="text-[12px] transition-colors duration-150"
                  style={{ color: C.muted }}
                  onMouseEnter={e => (e.currentTarget.style.color = "#ffffff")}
                  onMouseLeave={e => (e.currentTarget.style.color = C.muted)}
                >
                  {item.label}
                </Link>
                {i < arr.length - 1 && (
                  <span style={{ color: C.divider }}>|</span>
                )}
              </span>
            ))}
          </div>

        </div>

        {/* Trademark fine print */}
        <p className="text-[11px] mt-2.5 leading-relaxed" style={{ color: C.subtle }}>
          Paylio is a registered trademark of Ignivox Tech Pvt Ltd. All third-party trademarks and service marks are property of their respective owners.
        </p>
      </div>

    </footer>
  );
}
