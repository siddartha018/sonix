"use client";

import { useState } from "react";

type BillingPeriod = "monthly" | "annually";

const PLANS = [
  {
    name: "Creator Plan",
    subtitle: "For content creators & small teams",
    monthlyPrice: "$15",
    annuallyPrice: "$12",
    features: [
      "2 hours/month voice generation",
      "Access to premium voices & accents",
      "Advanced editing tools",
      "Priority email support",
      "No watermark",
    ],
    buttonText: "Start Now",
    isPopular: false,
  },
  {
    name: "Pro Plan",
    subtitle: "For professionals & growing businesses",
    monthlyPrice: "$39",
    annuallyPrice: "$31",
    features: [
      "10 hours/month voice generation",
      "Voice cloning",
      "Multilingual voiceovers",
      "Batch processing",
      "Team collaboration (up to 5 users)",
      "API access",
    ],
    buttonText: "Start Now",
    isPopular: true,
  },
  {
    name: "Enterprise",
    subtitle: "For large teams & custom needs",
    monthlyPrice: "Custom",
    annuallyPrice: "Custom",
    features: [
      "Unlimited AI voice generation",
      "Custom voice models",
      "Advanced security & compliance",
      "Dedicated account manager",
      "SLA & onboarding support",
      "Integration & workflow consulting",
    ],
    buttonText: "Contact Sales",
    isPopular: false,
  },
] as const;

const ALL_PLANS_FEATURES = [
  "50+ natural-sounding voices",
  "30+ languages & accents",
  "Fast, cloud-based processing",
  "Secure data encryption",
];

export function Pricing() {
  const [billingPeriod, setBillingPeriod] =
    useState<BillingPeriod>("monthly");

  return (
    <section className="mx-auto w-full max-w-6xl px-6 py-20">
      <div className="flex flex-col gap-16">
        {/* Header Section */}
        <header className="flex flex-col items-center gap-6 text-center">
          <h2 className="text-4xl font-semibold text-slate-900 sm:text-5xl">
            Simple, Flexible Plans for <br />
             Every Creator
          </h2>
          <p className="max-w-2xl text-lg text-slate-600">
            Whether you're making your first video or scaling up global content,
            Sonix has a plan to fit your needs.
          </p>

          {/* Billing Toggle */}
          <div className="relative inline-flex items-center rounded-full border border-slate-300 bg-white p-1.5 transition">
            <span
              className={`
                absolute z-0 left-1 top-1
                h-[46px] w-[105px] 
                rounded-full
                transition-all duration-300
                bg-[#068476] 
                ${billingPeriod === "monthly" ? "translate-x-0" : "translate-x-[112px]"}
              `}
              style={{ boxShadow: "0 2px 8px 0 rgba(16, 120, 110, 0.09)" }}
            ></span>
            <button
              onClick={() => setBillingPeriod("monthly")}
              className={`relative z-10 rounded-full px-6 py-2.5 text-sm font-semibold transition-colors duration-200 ${
                billingPeriod === "monthly"
                  ? "text-white"
                  : "text-slate-700 hover:text-emerald-800"
              }`}
              style={{ width: 105 }}
              tabIndex={0}
              aria-pressed={billingPeriod === "monthly"}
              type="button"
            >
              Monthly
            </button>
            <button
              onClick={() => setBillingPeriod("annually")}
              className={`relative z-10 rounded-full px-6 py-2.5 text-sm font-semibold transition-colors duration-200 ${
                billingPeriod === "annually"
                  ? "text-white"
                  : "text-slate-700 hover:text-emerald-800"
              }`}
              style={{ width: 105 }}
              tabIndex={0}
              aria-pressed={billingPeriod === "annually"}
              type="button"
            >
              Annually
            </button>
          </div>
        </header>

        {/* Pricing Cards */}
        <div className="grid gap-8 md:grid-cols-3">
          {PLANS.map((plan) => (
            <PricingCard
              key={plan.name}
              plan={plan}
              billingPeriod={billingPeriod}
            />
          ))}
        </div>

        {/* All Plans Include Section */}
        <div className="flex flex-col md:flex-row gap-8 rounded-3xl  p-8 md:p-12 ring-1 w-7xl ring-slate-100 -ml-12">
          {/* Left - Heading/desc/button */}
          <div className="flex flex-col justify-between md:max-w-xs w-full gap-3 md:gap-6">
            <div>
              <h3 className="text-lg font-semibold text-slate-900 mb-1">All Plans Include</h3>
              <p className="text-lg text-slate-700 leading-snug mb-6 md:mb-8">
                Contact us for a personalized recommendation, feature comparisons, or a call-to-action for a specific audience!
              </p>
            </div>
            <button className="mt-2 w-max px-4 py-2 rounded-lg text-xs font-semibold bg-emerald-700 text-white shadow transition hover:bg-emerald-800 flex items-center gap-2">
            <span className="bg-white rounded-full p-1">
              <ArrowIcon className="h-4 w-4 text-emerald-700" />
            </span>
              <span>Contact Sales</span>
             
            </button>
          </div>
          {/* Right - features */}
          <div className="flex-1">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-5">
              {ALL_PLANS_FEATURES.map((feature) => (
                <div
                  key={feature}
                  className="flex items-center gap-2 text-lg text-slate-900"
                >
                  <CheckIcon className="h-4 w-4 flex-shrink-0 text-emerald-700" />
                  <span>{feature}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function PricingCard({
  plan,
  billingPeriod,
}: {
  plan: (typeof PLANS)[number];
  billingPeriod: BillingPeriod;
}) {
  const price =
    billingPeriod === "monthly"
      ? plan.monthlyPrice
      : plan.annuallyPrice;
  const isCustomPrice = price === "Custom";
  const priceColor = plan.isPopular
    ? "text-emerald-700"
    : "text-slate-900";

  return (
    <div className="relative flex flex-col rounded-3xl bg-white p-8 shadow-lg ring-1 ring-slate-100">
      {/* Popular Badge */}
      {plan.isPopular && (
        <div className="absolute -top-4 left-1/2 -translate-x-1/2">
          <div className="inline-flex items-center gap-2 rounded-full bg-emerald-50 px-4 py-1.5 text-sm font-semibold text-emerald-800">
            <FlameIcon className="h-4 w-4 text-emerald-700" />
            The Most Popular
          </div>
        </div>
      )}

      <div className="flex flex-1 flex-col gap-6">
        <div className="space-y-2">
          <h3
            className={`text-2xl font-semibold ${
              plan.isPopular ? "text-emerald-700" : "text-slate-900"
            }`}
          >
            {plan.name}
          </h3>
          <p className="text-sm text-slate-600">{plan.subtitle}</p>
        </div>

        <div className="space-y-1">
          <div className={`text-4xl font-semibold ${priceColor}`}>
            {price}
            {!isCustomPrice && (
              <span className="text-lg font-normal text-slate-600">/Mo</span>
            )}
          </div>
          {billingPeriod === "annually" && !isCustomPrice && (
            <p className="text-sm text-slate-500">
              Billed annually (save 20%)
            </p>
          )}
        </div>

        <ul className="flex flex-1 flex-col gap-4">
          {plan.features.map((feature) => (
            <li key={feature} className="flex items-start gap-3">
              <CheckIcon className="mt-0.5 h-5 w-5 flex-shrink-0 text-slate-700" />
              <span className="text-sm text-slate-700">{feature}</span>
            </li>
          ))}
        </ul>

        <button
          className={`mt-auto inline-flex items-center justify-center gap-2 rounded-full px-6 py-3 text-sm font-semibold transition-transform duration-200 hover:-translate-y-0.5 ${
            plan.isPopular
              ? "bg-emerald-700 text-white shadow-md hover:bg-emerald-800 hover:shadow-lg"
              : "bg-white text-slate-900 ring-1 ring-slate-300 hover:bg-slate-50 hover:shadow-md"
          }`}
        >
                 <span
                   className={`inline-flex items-center justify-center rounded-full ${
                     plan.isPopular
                       ? "bg-white text-emerald-700"
                       : "bg-black text-white"
                   } h-5 w-5`}
                 >
                   <ArrowIcon className="h-4 w-4  " />
                 </span>
          {plan.buttonText}
   
        </button>
      </div>
    </div>
  );
}

function CheckIcon({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <path d="M20 6L9 17l-5-5" />
    </svg>
  );
}

function ArrowIcon({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <path d="M5 12h14M12 5l7 7-7 7" />
    </svg>
  );
}

function FlameIcon({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <path d="M8.5 14.5A2.5 2.5 0 0 0 11 12c0-1.38-.5-2-1-3-1.072-2.143-.224-4.054 2-6 .5 2.5 2 4.9 4 6.5 2 1.6 3 3.5 3 5.5a7 7 0 1 1-14 0c0-1.153.433-2.294 1-3a2.5 2.5 0 0 0 2.5 2.5z" />
    </svg>
  );
}

