import React, { useState } from "react";
import { CheckIcon } from "@heroicons/react/24/outline";

const tiers = [
  {
    name: "Starter",
    price: "[ADD STARTER PRICE]",
    subtitle: "For single farmhouse owners",
    limits: "1 Property · 2 Users (owner + staff)",
    highlighted: false,
    features: [
      "Bookings, calendar views & double-booking protection",
      "Customers, tags & stay history",
      "Payments, expenses & standard invoice PDF",
      "Manual WhatsApp send",
    ],
  },
  {
    name: "Pro",
    price: "[ADD PRO PRICE]",
    subtitle: "For growing properties & teams",
    limits: "3 Properties · 6 Users (owner + staff)",
    highlighted: true,
    features: [
      "Everything in Starter, plus:",
      "Custom invoice themes & branding",
      "Staff payment ledger & monthly settlement",
      "Reports, CSV export & recurring expenses",
      "Activity log, roles & permissions",
      "Combined calendar & automated WhatsApp messages",
    ],
  },
  {
    name: "Business",
    price: "[ADD BUSINESS PRICE]",
    subtitle: "For multi-property operations",
    limits: "10 Properties · 25 Users (owner + staff)",
    highlighted: false,
    features: [
      "Everything in Pro, plus:",
      "Priority support",
      "Full data export",
    ],
  },
] as const;

export function PricingSection() {
  const [selectedTier, setSelectedTier] = useState<string>("Pro");

  return (
    <section
      id="pricing"
      className="scroll-mt-24 bg-white pb-16 pt-6 sm:pb-24 sm:pt-10"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="mb-10 border-t border-dotted border-[#D1D5DB] sm:mb-16" />

        <div className="mx-auto max-w-2xl text-center">
          <h2 className="text-2xl font-semibold tracking-tight text-[#111827] sm:text-4xl">
            Pricing
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-[#4B5563]">
            Start with one farmhouse or manage multiple properties, caretaker
            settlements, and branded guest invoices from one workspace.
          </p>
        </div>

        {/* Mobile Plan Switcher */}
        <div className="mx-auto mt-7 grid max-w-md grid-cols-3 gap-1 rounded-xl border border-[#E5E7EB] bg-[#F3F4F6] p-1 text-xs lg:hidden">
          {tiers.map((tier) => {
            const active = selectedTier === tier.name;
            return (
              <button
                key={tier.name}
                type="button"
                onClick={() => setSelectedTier(tier.name)}
                className={`min-h-[38px] rounded-lg px-2 py-1.5 text-center font-medium transition-colors ${active
                    ? "bg-white text-[#111827] shadow-sm"
                    : "text-[#6B7280]"
                  }`}
              >
                {tier.name}
                {tier.highlighted ? " ★" : ""}
              </button>
            );
          })}
        </div>

        <div className="mx-auto mt-6 grid max-w-5xl items-stretch gap-5 sm:gap-6 lg:mt-12 lg:grid-cols-3 lg:items-center">
          {tiers.map((tier) => (
            <div
              key={tier.name}
              className={`rounded-2xl p-6 sm:p-7 ${selectedTier === tier.name ? "block" : "hidden lg:block"
                } ${tier.highlighted
                  ? "border-2 border-[#16a394] bg-[#FAFDFC] py-7 shadow-[0_12px_40px_-15px_rgba(22,163,148,0.18)] lg:bg-white lg:py-10"
                  : "border border-[#E5E7EB] bg-white"
                }`}
            >
              <div className="flex items-start justify-between gap-2">
                <div>
                  <h3 className="text-base font-semibold text-[#111827] sm:text-sm">
                    {tier.name}
                  </h3>
                  <p className="mt-1 text-xs text-[#6B7280]">{tier.subtitle}</p>
                </div>
                {tier.highlighted && (
                  <span className="shrink-0 rounded-full bg-[#E6F6F4] px-2.5 py-0.5 text-[11px] font-semibold text-[#0F7A6E]">
                    Most popular
                  </span>
                )}
              </div>

              <div className="mt-4 rounded-xl border border-[#E5E7EB] bg-white px-3.5 py-2.5 lg:border-0 lg:bg-transparent lg:px-0 lg:py-0">
                <p className="font-mono text-xl font-semibold text-[#111827] sm:text-2xl lg:text-[#4B5563]">
                  {tier.price}
                </p>
                <p className="mt-1 text-xs font-medium text-[#0F7A6E]">
                  {tier.limits}
                </p>
              </div>

              <ul className="mt-5 space-y-3 sm:mt-6">
                {tier.features.map((feat) => (
                  <li
                    key={feat}
                    className="flex items-start gap-2.5 text-xs text-[#374151]"
                  >
                    <CheckIcon className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#16a394]" />
                    <span>{feat}</span>
                  </li>
                ))}
              </ul>

              <div className="mt-7 sm:mt-8">
                <a
                  href="https://app.venubok.me/auth/register"
                  className={`block w-full rounded-lg px-4 py-2.5 text-center text-xs font-medium transition-colors sm:inline-block sm:w-auto sm:py-2 ${tier.highlighted
                      ? "bg-[#16a394] text-white hover:bg-[#128579]"
                      : "border border-[#E5E7EB] bg-white text-[#111827] hover:bg-[#F9FAFB]"
                    }`}
                >
                  Get started
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default PricingSection;
