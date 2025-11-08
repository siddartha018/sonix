"use client";

import Link from "next/link";
import { useMemo } from "react";

const NAV_LINKS = [
  { label: "Home", href: "#home" },
  { label: "Dialog", href: "#dialog" },
  { label: "Feature", href: "#feature" },
  { label: "Review", href: "#review" },
  { label: "Pricing", href: "#pricing" },
  { label: "FAQ", href: "#faq" },
];

export function Navbar() {
  const marqueeItems = useMemo(() => Array.from({ length: 8 }), []);

  return (
    <header className="sticky top-0 z-50 w-full bg-white shadow-sm">
      <div className="marquee-wrapper bg-[#d3f154] text-sm font-semibold uppercase tracking-[0.2em] text-[#1f2a1d]">
        <div className="marquee-track">
          {marqueeItems.map((_, index) => (
            <MarqueeItem key={`marquee-primary-${index}`} />
          ))}
          {marqueeItems.map((_, index) => (
            <MarqueeItem aria-hidden key={`marquee-secondary-${index}`} />
          ))}
        </div>
      </div>

      <div className="mx-auto flex w-full max-w-6xl items-center justify-between gap-6 px-6 py-5">
        <div className="flex items-center gap-3">
          <img
            src="/sonixlogo.svg"
            alt="Sonix Logo"
            className="h-12 w-34"
            draggable={false}
          />
          
        </div>

        <nav className="hidden items-center gap-8 text-sm font-medium text-slate-600 md:flex">
          {NAV_LINKS.map((link) => (
            <Link
              key={link.label}
              href={link.href}
              className="transition-colors duration-200 hover:text-slate-900"
            >
              {link.label}
            </Link>
          ))}
        </nav>

        <button className="inline-flex items-center gap-2 rounded-full bg-emerald-700 px-5 py-3 text-sm font-semibold text-white shadow-md transition-transform duration-200 hover:bg-emerald-800 hover:shadow-lg hover:-translate-y-0.5">
          <img
            src="/star.svg"
            alt=""
            className="h-4 w-4"
            aria-hidden="true"
            draggable={false}
          />
          Try It Now
        </button>
      </div>
    </header>
  );
}

function MarqueeItem({ ariaHidden = false }: { ariaHidden?: boolean }) {
  return (
    <span
      className="marquee-item"
      aria-hidden={ariaHidden || undefined}
    >
      <span className=" flex items-center justify-center mr-1">
        <DiscountBadgeIcon className="h-4 w-4" />
      </span>
      Limited Offer — 25%
    </span>
  );
}

// DiscountBadgeIcon is an inline SVG matching the provided discount logo.
function DiscountBadgeIcon({ className }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 32 32"
      fill="none"
      aria-hidden="true"
    >
      <path
        d="M14.88 3.748c0.68-1.038 2.44-1.038 3.12 0l1.485 2.268a2 2 0 0 0 2.07 0.898l2.583-0.425c1.22-0.2 2.244 0.824 2.044 2.044l-0.425 2.583a2 2 0 0 0 0.898 2.07l2.268 1.485c1.038 0.68 1.038 2.44 0 3.12l-2.268 1.485a2 2 0 0 0-0.898 2.07l0.425 2.583c0.2 1.22-0.824 2.244-2.044 2.044l-2.583-0.425a2 2 0 0 0-2.07 0.898l-1.485 2.268c-0.68 1.038-2.44 1.038-3.12 0l-1.485-2.268a2 2 0 0 0-2.07-0.898l-2.583 0.425c-1.22 0.2-2.244-0.824-2.044-2.044l0.425-2.583a2 2 0 0 0-0.898-2.07l-2.268-1.485c-1.038-0.68-1.038-2.44 0-3.12l2.268-1.485a2 2 0 0 0 0.898-2.07l-0.425-2.583c-0.2-1.22 0.824-2.244 2.044-2.044l2.583 0.425a2 2 0 0 0 2.07-0.898l1.485-2.268Z"
        fill="#262A23"
      />
      <path
        d="M11.8 20.2l8.6-8.6M19.5 19.5a1.25 1.25 0 1 0 0-2.5 1.25 1.25 0 0 0 0 2.5zm-7-7a1.25 1.25 0 1 0 0-2.5 1.25 1.25 0 0 0 0 2.5z"
        stroke="#D3F154"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

