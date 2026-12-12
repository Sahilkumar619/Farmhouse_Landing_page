import React from "react";
import {
  ExclamationTriangleIcon,
  LockClosedIcon,
} from "@heroicons/react/24/outline";

type MarqueePill = {
  label: string;
  dark?: boolean;
};

const ROW_ONE_PILLS: MarqueePill[] = [
  { label: "Booking add-ons", dark: true },
  { label: "Weekend surcharges & deposits" },
  { label: "Cancellation & refund policies", dark: true },
  { label: "Slot occupancy analytics" },
  { label: "6-month profit trends", dark: true },
  { label: "Expense category breakdown" },
  { label: "Bill & receipt uploads" },
  { label: "Recurring expenses", dark: true },
  { label: "Combined venue calendar" },
];

const ROW_TWO_PILLS: MarqueePill[] = [
  { label: "Per-booking staff assignments", dark: true },
  { label: "Fixed, daily & per-booking payroll" },
  { label: "Property inventory & assets", dark: true },
  { label: "In-app notification center" },
  { label: "Daily booking reminders", dark: true },
  { label: "Push notifications" },
  { label: "Team roles & permissions" },
  { label: "Activity log & device sessions", dark: true },
  { label: "Customer profiles & tags" },
  { label: "Multi-currency & CSV/PDF exports" },
];

function PillGroup({
  pills,
  hidden = false,
}: {
  pills: MarqueePill[];
  hidden?: boolean;
}) {
  return (
    <div
      aria-hidden={hidden}
      className={`venubok-marquee-group flex shrink-0 items-center gap-2.5 pr-2.5 sm:gap-3 sm:pr-3 ${
        hidden ? "venubok-marquee-dup" : ""
      }`}
    >
      {pills.map((pill) => (
        <div
          key={pill.label}
          className={`inline-flex shrink-0 select-none items-center gap-2 rounded-full border px-4 py-2 text-xs font-medium transition-colors sm:px-5 sm:py-2.5 sm:text-[13px] ${
            pill.dark
              ? "border-[#11241E] bg-[#11241E] text-white hover:border-[#16a394]"
              : "border-[#E5E7EB] bg-white text-[#111827] shadow-[0_1px_2px_rgba(17,24,39,0.04)] hover:border-[#16a394]"
          }`}
        >
          <span
            className={`h-1.5 w-1.5 shrink-0 rounded-full ${
              pill.dark ? "bg-[#5EEAD4]" : "bg-[#16a394]"
            }`}
          />
          <span className="whitespace-nowrap">{pill.label}</span>
        </div>
      ))}
    </div>
  );
}

function MarqueeRow({
  pills,
  direction,
}: {
  pills: MarqueePill[];
  direction: "left" | "right";
}) {
  return (
    <div className="relative flex overflow-hidden py-1">
      <div
        className={`venubok-marquee-track flex w-max items-center will-change-transform ${
          direction === "left" ? "venubok-marquee-left" : "venubok-marquee-right"
        }`}
      >
        <PillGroup pills={pills} />
        <PillGroup pills={pills} hidden />
      </div>
    </div>
  );
}

export function WorkflowSection() {

  return (
    <section
      id="workflow"
      className="scroll-mt-24 bg-white py-16 sm:py-20 lg:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        {/* Top Heading Row */}
        <div className="grid gap-4 md:grid-cols-12 md:items-end md:gap-8">
          <div className="md:col-span-7">
            <h2 className="text-2xl font-semibold leading-tight tracking-tight text-[#111827] sm:text-4xl">
              Everything that runs your venue
            </h2>
          </div>
          <div className="md:col-span-5">
            <p className="text-sm leading-relaxed text-[#4B5563] sm:text-[15px]">
              Bookings, payments, invoices, guest messages, staff payroll, venue
              inventory, and analytics, built around how lawns, banquet halls,
              and event spaces actually work.
            </p>
          </div>
        </div>

        {/* 4-Card Asymmetric Bento Grid */}
        <div className="mt-8 grid grid-cols-1 gap-4 sm:mt-10 sm:gap-5 md:grid-cols-12">
          {/* Card 01: Bookings */}
          <div
            id="workflow-bookings"
            className="scroll-mt-28 flex flex-col justify-between gap-6 rounded-2xl bg-[#11241E] p-6 text-white sm:p-8 md:col-span-7 lg:flex-row lg:items-center"
          >
            <div className="max-w-xs">
              <p className="text-[11px] font-semibold tracking-wide text-[#5EEAD4]">
                01 · Bookings
              </p>
              <h3 className="mt-2.5 text-xl font-semibold leading-snug tracking-tight text-white sm:text-2xl">
                No more double bookings
              </h3>
              <p className="mt-2.5 text-xs leading-relaxed text-[#D1D5DB] sm:text-sm">
                Morning, evening and full-day slots in month, week or day view. A
                taken slot is blocked automatically.
              </p>
              <a
                href={`${import.meta.env.BASE_URL}features/booking-calendar/`}
                className="mt-3.5 inline-flex items-center gap-1 rounded-sm text-xs font-semibold text-[#5EEAD4] transition-colors hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#5EEAD4] focus-visible:ring-offset-2 focus-visible:ring-offset-[#11241E]"
              >
                <span>Learn more</span>
                <span aria-hidden="true">→</span>
              </a>
            </div>

            <div className="w-full shrink-0 space-y-2.5 lg:w-[270px]">
              <div className="flex items-center justify-between rounded-xl border border-white/10 bg-white/[0.06] px-3.5 py-2.5 text-xs">
                <span className="font-medium text-[#E5E7EB]">Morning</span>
                <span className="font-semibold text-[#5EEAD4]">Confirmed</span>
              </div>
              <div className="flex items-center justify-between rounded-xl border border-white/10 bg-white/[0.06] px-3.5 py-2.5 text-xs">
                <span className="font-medium text-[#E5E7EB]">Evening</span>
                <span className="font-semibold text-[#FBBF24]">Pending</span>
              </div>
              <div className="flex items-center gap-2 rounded-xl border border-[#F59E0B]/30 bg-[#451A03]/55 px-3.5 py-2.5 text-xs text-[#FCD34D]">
                <ExclamationTriangleIcon className="h-4 w-4 shrink-0 text-[#FBBF24]" />
                <span className="font-medium">Evening already booked</span>
              </div>
            </div>
          </div>

          {/* Card 02: Money */}
          <div
            id="workflow-ledger"
            className="scroll-mt-28 flex flex-col justify-between gap-6 rounded-2xl bg-[#0F7A6E] p-6 text-white sm:p-8 md:col-span-5"
          >
            <div>
              <p className="text-[11px] font-semibold tracking-wide text-[#CCFBF1]">
                02 · Money
              </p>
              <h3 className="mt-2.5 text-xl font-semibold leading-snug tracking-tight text-white sm:text-2xl">
                Know where every payment goes
              </h3>
              <p className="mt-2.5 text-xs leading-relaxed text-[#E6F6F4] sm:text-sm">
                Advance, balance and refund by cash, bank or online, with who
                collected it.
              </p>
              <a
                href={`${import.meta.env.BASE_URL}features/cash-ledger-and-expenses/`}
                className="mt-3.5 inline-flex items-center gap-1 rounded-sm text-xs font-semibold text-white underline decoration-white/40 underline-offset-4 transition-colors hover:decoration-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-[#0F7A6E]"
              >
                <span>Learn more</span>
                <span aria-hidden="true">→</span>
              </a>
            </div>

            <div className="flex items-center justify-between rounded-xl bg-[#11241E] px-4 py-3 text-xs shadow-sm">
              <span className="font-semibold text-white">
                Caretaker → Owner
              </span>
              <span className="font-semibold text-[#5EEAD4]">Settled</span>
            </div>
          </div>

          {/* Card 03: Invoices */}
          <div
            id="workflow-invoices"
            className="scroll-mt-28 flex flex-col justify-between gap-6 rounded-2xl border border-[#E5E7EB] bg-white p-6 text-[#111827] shadow-[0_1px_3px_rgba(17,24,39,0.04)] sm:flex-row sm:items-center sm:p-8 md:col-span-6"
          >
            <div className="max-w-xs">
              <p className="text-[11px] font-semibold tracking-wide text-[#0F7A6E]">
                03 · Invoices
              </p>
              <h3 className="mt-2.5 text-xl font-semibold leading-snug tracking-tight text-[#111827] sm:text-2xl">
                Invoices guests open on their phone
              </h3>
              <p className="mt-2.5 text-xs leading-relaxed text-[#4B5563] sm:text-sm">
                Your logo and venue terms, as a PDF or a shareable link.
              </p>
              <a
                href={`${import.meta.env.BASE_URL}features/guest-invoices/`}
                className="mt-3.5 inline-flex items-center gap-1 rounded-sm text-xs font-semibold text-[#0F7A6E] transition-colors hover:text-[#0C645A] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0F7A6E] focus-visible:ring-offset-2"
              >
                <span>Learn more</span>
                <span aria-hidden="true">→</span>
              </a>
            </div>

            <div className="w-full shrink-0 rounded-xl border border-[#E5E7EB] bg-[#F9FAFB] p-3.5 sm:w-[220px]">
              <div className="flex items-center justify-between gap-2">
                <span className="truncate text-xs font-semibold text-[#111827]">
                  Palm Grove Gardens
                </span>
                <span className="shrink-0 font-mono tabular-nums text-[11px] text-[#6B7280]">
                  INV-0148
                </span>
              </div>
              <div className="mt-2.5 space-y-1.5 border-t border-[#E5E7EB] pt-2.5 text-[11px]">
                <div className="flex items-center justify-between gap-2 text-[#4B5563]">
                  <span>Full-day slot</span>
                  <span className="font-mono tabular-nums text-[#111827]">
                    PKR 110,000
                  </span>
                </div>
                <div className="flex items-center justify-between gap-2">
                  <span className="font-medium text-[#0F7A6E]">Balance due</span>
                  <span className="font-mono tabular-nums font-semibold text-[#0F7A6E]">
                    PKR 80,000
                  </span>
                </div>
              </div>
              <div className="mt-3.5 inline-flex w-full items-center justify-center gap-1.5 rounded-full bg-[#11241E] px-3 py-1.5 text-[11px] font-semibold text-white">
                <LockClosedIcon className="h-3 w-3 text-[#5EEAD4]" />
                <span>Share link</span>
              </div>
            </div>
          </div>

          {/* Card 04: WhatsApp */}
          <div
            id="workflow-whatsapp"
            className="scroll-mt-28 flex flex-col justify-between gap-6 rounded-2xl bg-[#11241E] p-6 text-white sm:flex-row sm:items-center sm:p-8 md:col-span-6"
          >
            <div className="max-w-xs">
              <p className="text-[11px] font-semibold tracking-wide text-[#5EEAD4]">
                04 · WhatsApp
              </p>
              <h3 className="mt-2.5 text-xl font-semibold leading-snug tracking-tight text-white sm:text-2xl">
                Message guests where they already are
              </h3>
              <p className="mt-2.5 text-xs leading-relaxed text-[#D1D5DB] sm:text-sm">
                Send from any booking. Automated guest messages on Pro and
                Business.
              </p>
              <a
                href={`${import.meta.env.BASE_URL}features/whatsapp-analytics-and-alerts/`}
                className="mt-3.5 inline-flex items-center gap-1 rounded-sm text-xs font-semibold text-[#5EEAD4] transition-colors hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#5EEAD4] focus-visible:ring-offset-2 focus-visible:ring-offset-[#11241E]"
              >
                <span>Learn more</span>
                <span aria-hidden="true">→</span>
              </a>
            </div>

            <div className="flex w-full shrink-0 flex-col gap-2 sm:w-[225px]">
              <div className="self-start rounded-xl rounded-bl-sm bg-[#F9FAFB] px-3.5 py-2.5 text-[11px] leading-relaxed text-[#111827] shadow-sm">
                Your booking for Saturday evening is confirmed.
              </div>
              <div className="self-end rounded-xl rounded-br-sm bg-[#0F7A6E] px-3.5 py-1.5 text-[11px] font-semibold text-white shadow-sm">
                Thank you!
              </div>
            </div>
          </div>

          {/* Card 05: Pricing & Policies */}
          <div
            id="workflow-policies"
            className="scroll-mt-28 flex flex-col justify-between gap-5 rounded-2xl border border-[#E5E7EB] bg-white p-6 text-[#111827] shadow-[0_1px_3px_rgba(17,24,39,0.04)] sm:p-7 md:col-span-4"
          >
            <div>
              <p className="text-[11px] font-semibold tracking-wide text-[#0F7A6E]">
                05 · Pricing &amp; Policies
              </p>
              <h3 className="mt-2.5 text-lg font-semibold leading-snug tracking-tight text-[#111827] sm:text-xl">
                Pricing rules &amp; cancellation policies
              </h3>
              <p className="mt-2.5 text-xs leading-relaxed text-[#4B5563] sm:text-sm">
                Set weekend surcharges, cleaning fees, security deposits,
                minimum notice, and auto-confirm, with cutoff rules and full or
                partial refunds synced to your ledger.
              </p>
              <a
                href={`${import.meta.env.BASE_URL}features/pricing-and-policies/`}
                className="mt-3.5 inline-flex items-center gap-1 rounded-sm text-xs font-semibold text-[#0F7A6E] transition-colors hover:text-[#0C645A] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0F7A6E] focus-visible:ring-offset-2"
              >
                <span>Learn more</span>
                <span aria-hidden="true">→</span>
              </a>
            </div>

            <div className="mt-1 space-y-2 rounded-xl border border-[#E5E7EB] bg-[#F9FAFB] p-3 text-[11px]">
              <div className="flex items-center justify-between gap-2 text-[#4B5563]">
                <span>Weekend surcharge</span>
                <span className="font-mono tabular-nums font-semibold text-[#111827]">
                  +15%
                </span>
              </div>
              <div className="flex items-center justify-between gap-2 text-[#4B5563]">
                <span>Security deposit</span>
                <span className="font-mono tabular-nums font-semibold text-[#111827]">
                  PKR 20,000
                </span>
              </div>
              <div className="flex items-center justify-between gap-2 border-t border-[#E5E7EB] pt-2">
                <span className="text-[#4B5563]">Cancellation policy</span>
                <span className="font-medium text-[#0F7A6E]">
                  7d cutoff · 50% refund
                </span>
              </div>
            </div>
          </div>

          {/* Card 06: Crew & Inventory */}
          <div
            id="workflow-operations"
            className="scroll-mt-28 flex flex-col justify-between gap-5 rounded-2xl border border-[#E5E7EB] bg-white p-6 text-[#111827] shadow-[0_1px_3px_rgba(17,24,39,0.04)] sm:p-7 md:col-span-4"
          >
            <div>
              <p className="text-[11px] font-semibold tracking-wide text-[#0F7A6E]">
                06 · Crew &amp; Inventory
              </p>
              <h3 className="mt-2.5 text-lg font-semibold leading-snug tracking-tight text-[#111827] sm:text-xl">
                Staff payroll &amp; property inventory
              </h3>
              <p className="mt-2.5 text-xs leading-relaxed text-[#4B5563] sm:text-sm">
                Assign caretakers, cooks, drivers, and cleaners to bookings with
                fixed, daily, or per-booking pay, and track venue equipment
                quantities, costs, and condition.
              </p>
              <a
                href={`${import.meta.env.BASE_URL}features/staff-payroll-and-inventory/`}
                className="mt-3.5 inline-flex items-center gap-1 rounded-sm text-xs font-semibold text-[#0F7A6E] transition-colors hover:text-[#0C645A] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0F7A6E] focus-visible:ring-offset-2"
              >
                <span>Learn more</span>
                <span aria-hidden="true">→</span>
              </a>
            </div>

            <div className="mt-1 space-y-2 rounded-xl border border-[#E5E7EB] bg-[#F9FAFB] p-3 text-[11px]">
              <div className="flex items-center justify-between gap-2">
                <span className="truncate font-medium text-[#111827]">
                  Bilal · Caretaker (Per booking)
                </span>
                <span className="shrink-0 rounded-full bg-[#E6F6F4] px-2 py-0.5 text-[11px] font-semibold text-[#0F7A6E]">
                  Paid
                </span>
              </div>
              <div className="flex items-center justify-between gap-2 border-t border-[#E5E7EB] pt-2">
                <span className="truncate text-[#4B5563]">
                  Backup generator · 2 units
                </span>
                <span className="shrink-0 font-semibold text-[#0F7A6E]">
                  Good
                </span>
              </div>
            </div>
          </div>

          {/* Card 07: Analytics & Alerts */}
          <div
            id="workflow-analytics"
            className="scroll-mt-28 flex flex-col justify-between gap-5 rounded-2xl border border-[#E5E7EB] bg-white p-6 text-[#111827] shadow-[0_1px_3px_rgba(17,24,39,0.04)] sm:p-7 md:col-span-4"
          >
            <div>
              <p className="text-[11px] font-semibold tracking-wide text-[#0F7A6E]">
                07 · Analytics &amp; Alerts
              </p>
              <h3 className="mt-2.5 text-lg font-semibold leading-snug tracking-tight text-[#111827] sm:text-xl">
                Occupancy analytics &amp; daily reminders
              </h3>
              <p className="mt-2.5 text-xs leading-relaxed text-[#4B5563] sm:text-sm">
                See slot occupancy rates, Morning vs. Evening revenue, expense
                breakdowns, and 6-month profit trends, plus an in-app notification
                center and daily morning reminders.
              </p>
              <a
                href={`${import.meta.env.BASE_URL}features/whatsapp-analytics-and-alerts/`}
                className="mt-3.5 inline-flex items-center gap-1 rounded-sm text-xs font-semibold text-[#0F7A6E] transition-colors hover:text-[#0C645A] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0F7A6E] focus-visible:ring-offset-2"
              >
                <span>Learn more</span>
                <span aria-hidden="true">→</span>
              </a>
            </div>

            <div className="mt-1 space-y-2 rounded-xl border border-[#E5E7EB] bg-[#F9FAFB] p-3 text-[11px]">
              <div className="flex items-center justify-between gap-2">
                <span className="text-[#4B5563]">Monthly occupancy</span>
                <span className="font-mono tabular-nums font-semibold text-[#0F7A6E]">
                  78% · 23/30 days
                </span>
              </div>
              <div className="flex items-center justify-between gap-2 text-[#4B5563]">
                <span>6-month trend</span>
                <span className="font-mono tabular-nums font-semibold text-[#111827]">
                  Best: Oct · +24%
                </span>
              </div>
              <div className="flex items-center justify-between gap-2 border-t border-[#E5E7EB] pt-2 text-[#4B5563]">
                <span>Daily reminders</span>
                <span className="font-medium text-[#111827]">
                  8:00 AM · Bell &amp; push
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Moving Feature Pills Marquee */}
        <div className="mt-10 sm:mt-12">
          <div className="mb-3 px-0.5">
            <p className="text-xs font-medium text-[#6B7280]">
              <span className="sm:hidden">And everything else</span>
              <span className="hidden sm:inline">And everything else you need</span>
            </p>
          </div>

          <div className="venubok-marquee relative space-y-2.5 overflow-hidden">
            {/* Left & right soft edge fades */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-y-0 left-0 z-10 w-8 bg-gradient-to-r from-white to-transparent sm:w-20"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-y-0 right-0 z-10 w-8 bg-gradient-to-l from-white to-transparent sm:w-20"
            />

            <MarqueeRow pills={ROW_ONE_PILLS} direction="left" />
            <MarqueeRow pills={ROW_TWO_PILLS} direction="right" />
          </div>
        </div>
      </div>
    </section>
  );
}

export default WorkflowSection;
