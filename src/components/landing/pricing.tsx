import React, { useState } from "react";
import { CheckIcon, XMarkIcon } from "@heroicons/react/24/outline";

type BillingCycle = "monthly" | "yearly";

interface PlanFeature {
  label: string;
  included: boolean;
}

interface PlanTier {
  type: "STARTER" | "PRO" | "BUSINESS";
  name: string;
  subtitle: string;
  monthlyAmount: number;
  yearlyAmount: number;
  maxProperties: number;
  maxUsers: number;
  isHighlighted: boolean;
  features: PlanFeature[];
}

const PLAN_TIERS: PlanTier[] = [
  {
    type: "STARTER",
    name: "Starter",
    subtitle: "For single venue or property owners",
    monthlyAmount: 2500,
    yearlyAmount: 25000,
    maxProperties: 1,
    maxUsers: 2,
    isHighlighted: false,
    features: [
      { label: "1 Property", included: true },
      { label: "2 Users (owner + staff)", included: true },
      {
        label: "Bookings, calendar views, double-booking protection",
        included: true,
      },
      { label: "Customers, tags, history", included: true },
      { label: "Payments, expenses, dashboard", included: true },
      { label: "Standard invoice PDF", included: true },
      { label: "Manual WhatsApp send (wa.me)", included: true },
      { label: "Custom invoice themes and branding", included: false },
      {
        label: "Staff payment ledger and monthly settlement",
        included: false,
      },
      { label: "Reports and CSV export", included: false },
      { label: "Recurring expenses and bill uploads", included: false },
      { label: "Activity log, roles and permissions", included: false },
      { label: "Combined calendar across properties", included: false },
      { label: "Automated WhatsApp messages", included: false },
      { label: "Priority support and data export", included: false },
    ],
  },
  {
    type: "PRO",
    name: "Pro",
    subtitle: "For growing venues & staff teams",
    monthlyAmount: 5000,
    yearlyAmount: 50000,
    maxProperties: 3,
    maxUsers: 6,
    isHighlighted: true,
    features: [
      { label: "3 Properties", included: true },
      { label: "6 Users (owner + staff)", included: true },
      {
        label: "Bookings, calendar views, double-booking protection",
        included: true,
      },
      { label: "Customers, tags, history", included: true },
      { label: "Payments, expenses, dashboard", included: true },
      { label: "Standard invoice PDF", included: true },
      { label: "Manual WhatsApp send (wa.me)", included: true },
      { label: "Custom invoice themes and branding", included: true },
      {
        label: "Staff payment ledger and monthly settlement",
        included: true,
      },
      { label: "Reports and CSV export", included: true },
      { label: "Recurring expenses and bill uploads", included: true },
      { label: "Activity log, roles and permissions", included: true },
      { label: "Combined calendar across properties", included: true },
      { label: "Automated WhatsApp messages", included: true },
      { label: "Priority support and data export", included: false },
    ],
  },
  {
    type: "BUSINESS",
    name: "Business",
    subtitle: "For multi-venue operations",
    monthlyAmount: 10000,
    yearlyAmount: 100000,
    maxProperties: 10,
    maxUsers: 25,
    isHighlighted: false,
    features: [
      { label: "10 Properties", included: true },
      { label: "25 Users (owner + staff)", included: true },
      {
        label: "Bookings, calendar views, double-booking protection",
        included: true,
      },
      { label: "Customers, tags, history", included: true },
      { label: "Payments, expenses, dashboard", included: true },
      { label: "Standard invoice PDF", included: true },
      { label: "Manual WhatsApp send (wa.me)", included: true },
      { label: "Custom invoice themes and branding", included: true },
      {
        label: "Staff payment ledger and monthly settlement",
        included: true,
      },
      { label: "Reports and CSV export", included: true },
      { label: "Recurring expenses and bill uploads", included: true },
      { label: "Activity log, roles and permissions", included: true },
      { label: "Combined calendar across properties", included: true },
      { label: "Automated WhatsApp messages", included: true },
      { label: "Priority support and data export", included: true },
    ],
  },
];

function formatPkr(amount: number): string {
  return `PKR ${amount.toLocaleString("en-US")}`;
}

export function PricingSection() {
  const [billingCycle, setBillingCycle] = useState<BillingCycle>("monthly");
  const [selectedTier, setSelectedTier] = useState<string>("Pro");

  const isAnnual = billingCycle === "yearly";

  return (
    <section
      id="pricing"
      className="scroll-mt-24 bg-white"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="border-t border-dotted border-[#D1D5DB]" />
      </div>
      <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-20 lg:py-24">

        <div className="mx-auto max-w-2xl text-center">
          <h2 className="text-2xl font-semibold tracking-tight text-[#111827] sm:text-4xl">
            Pricing
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-[#4B5563]">
            Start with a single venue or event space, or run multiple properties
            and staff teams from one workspace.
          </p>

          {/* Monthly / Annual Billing Toggle */}
          <div className="mt-6 flex justify-center">
            <div
              role="tablist"
              aria-label="Billing cycle"
              className="inline-flex items-center rounded-full border border-[#E5E7EB] bg-[#F3F4F6] p-1"
            >
              <button
                type="button"
                role="tab"
                aria-selected={!isAnnual}
                aria-controls="pricing-plans-panel"
                onClick={() => setBillingCycle("monthly")}
                className={`min-h-[36px] rounded-full px-4 py-1.5 text-xs font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0F7A6E] focus-visible:ring-offset-2 ${
                  !isAnnual
                    ? "bg-[#0F7A6E] text-white shadow-sm"
                    : "text-[#4B5563] hover:text-[#111827]"
                }`}
              >
                Monthly
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={isAnnual}
                aria-controls="pricing-plans-panel"
                onClick={() => setBillingCycle("yearly")}
                className={`inline-flex min-h-[36px] items-center gap-2 rounded-full px-4 py-1.5 text-xs font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0F7A6E] focus-visible:ring-offset-2 ${
                  isAnnual
                    ? "bg-[#0F7A6E] text-white shadow-sm"
                    : "text-[#4B5563] hover:text-[#111827]"
                }`}
              >
                <span>Annual</span>
                <span
                  className={`rounded-full px-2 py-0.5 text-[11px] font-semibold ${
                    isAnnual
                      ? "bg-white/20 text-white"
                      : "bg-[#E6F6F4] text-[#0F7A6E]"
                  }`}
                >
                  2 months free
                </span>
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Plan Switcher */}
        <div
          role="tablist"
          aria-label="Select pricing plan"
          className="mx-auto mt-6 grid max-w-md grid-cols-3 gap-1 rounded-xl border border-[#E5E7EB] bg-[#F3F4F6] p-1 text-xs lg:hidden"
        >
          {PLAN_TIERS.map((tier) => {
            const active = selectedTier === tier.name;
            const tierSlug = tier.type.toLowerCase();
            return (
              <button
                key={tier.name}
                id={`plan-tab-${tierSlug}`}
                type="button"
                role="tab"
                aria-selected={active}
                aria-controls={`plan-panel-${tierSlug}`}
                onClick={() => setSelectedTier(tier.name)}
                className={`min-h-[38px] rounded-lg px-2 py-1.5 text-center font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0F7A6E] focus-visible:ring-offset-2 ${
                  active
                    ? "bg-white text-[#111827] shadow-sm"
                    : "text-[#6B7280]"
                }`}
              >
                {tier.name}
                {tier.isHighlighted ? " ★" : ""}
              </button>
            );
          })}
        </div>

        {/* Plan Cards */}
        <div
          id="pricing-plans-panel"
          className="mx-auto mt-6 grid max-w-6xl items-stretch gap-5 sm:gap-6 lg:mt-12 lg:grid-cols-3"
        >
          {PLAN_TIERS.map((tier) => {
            const price = isAnnual ? tier.yearlyAmount : tier.monthlyAmount;
            const monthlyEquivalent = Math.round(tier.yearlyAmount / 12);
            const tierSlug = tier.type.toLowerCase();

            return (
              <div
                key={tier.name}
                id={`plan-panel-${tierSlug}`}
                role="tabpanel"
                aria-labelledby={`plan-tab-${tierSlug}`}
                className={`flex-col rounded-2xl p-6 sm:p-7 ${
                  selectedTier === tier.name ? "flex" : "hidden lg:flex"
                } ${
                  tier.isHighlighted
                    ? "border-2 border-[#16a394] bg-[#FAFDFC] py-7 shadow-[0_12px_32px_-12px_rgba(17,24,39,0.10)] lg:bg-white lg:py-8"
                    : "border border-[#E5E7EB] bg-white"
                }`}
              >
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <h3 className="text-base font-semibold text-[#111827]">
                      {tier.name}
                    </h3>
                    <p className="mt-1 text-xs text-[#6B7280]">
                      {tier.subtitle}
                    </p>
                  </div>
                  {tier.isHighlighted && (
                    <span className="shrink-0 rounded-full bg-[#E6F6F4] px-2.5 py-0.5 text-[11px] font-semibold text-[#0F7A6E]">
                      Most popular
                    </span>
                  )}
                </div>

                <div className="mt-4 border-b border-[#E5E7EB] pb-4">
                  <div className="flex items-baseline gap-1.5">
                    <span className="font-mono tabular-nums text-2xl font-semibold tracking-tight text-[#111827] sm:text-3xl">
                      {formatPkr(price)}
                    </span>
                    <span className="text-xs text-[#6B7280]">
                      {isAnnual ? "/ year" : "/ month"}
                    </span>
                  </div>
                  <p className="mt-1 tabular-nums text-xs text-[#0F7A6E]">
                    {isAnnual
                      ? `${formatPkr(monthlyEquivalent)}/mo equivalent · 2 months free`
                      : `Or ${formatPkr(tier.yearlyAmount)}/yr (2 months free)`}
                  </p>
                </div>

                <p className="mt-4 text-xs font-medium text-[#6B7280]">
                  Plan features
                </p>

                <ul className="mt-3 space-y-2.5">
                  {tier.features.map((feat) => (
                    <li
                      key={feat.label}
                      className={`flex items-start gap-2.5 text-xs ${
                        feat.included ? "text-[#374151]" : "text-[#6B7280]"
                      }`}
                    >
                      {feat.included ? (
                        <CheckIcon className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#16a394]" />
                      ) : (
                        <XMarkIcon className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#9CA3AF]" />
                      )}
                      <span>{feat.label}</span>
                    </li>
                  ))}
                </ul>

                <div className="mt-auto pt-7">
                  <a
                    href={`https://app.venubok.me/auth/register?plan=${tier.type.toLowerCase()}&billing=${billingCycle}`}
                    className={`block w-full rounded-lg px-4 py-2.5 text-center text-xs font-medium transition-[background-color,transform] active:scale-[0.99] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0F7A6E] focus-visible:ring-offset-2 ${
                      tier.isHighlighted
                        ? "bg-[#0F7A6E] text-white hover:bg-[#0C645A]"
                        : "border border-[#E5E7EB] bg-white text-[#111827] hover:bg-[#F9FAFB]"
                    }`}
                  >
                    Select {tier.name}
                  </a>
                </div>
              </div>
            );
          })}
        </div>

        {/* Onboarding & Support Clarity Strip */}
        <div className="mt-10 grid gap-4 rounded-2xl border border-[#E5E7EB] bg-[#F9FAFB] p-5 sm:p-6 md:grid-cols-3">
          <div>
            <p className="text-xs font-semibold text-[#111827]">
              Fast workspace setup
            </p>
            <p className="mt-1 text-xs leading-relaxed text-[#4B5563]">
              Configure properties, base slot rates, add-ons, and staff roles in
              minutes. Works on desktop and installable mobile PWA.
            </p>
          </div>
          <div>
            <p className="text-xs font-semibold text-[#111827]">
              Scale as you grow
            </p>
            <p className="mt-1 text-xs leading-relaxed text-[#4B5563]">
              Start with 1 venue on Starter and move up to Pro (3 venues) or
              Business (10 venues) anytime; annual billing saves 2 months.
            </p>
          </div>
          <div>
            <p className="text-xs font-semibold text-[#111827]">
              Direct email support
            </p>
            <p className="mt-1 text-xs leading-relaxed text-[#4B5563]">
              Questions about moving from paper registers or choosing a plan?{" "}
              <a
                href="mailto:support@venubok.me"
                className="rounded-sm font-medium text-[#0F7A6E] underline underline-offset-4 hover:text-[#0C645A] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0F7A6E] focus-visible:ring-offset-2 focus-visible:ring-offset-[#F9FAFB]"
              >
                support@venubok.me
              </a>
              .
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

export default PricingSection;
