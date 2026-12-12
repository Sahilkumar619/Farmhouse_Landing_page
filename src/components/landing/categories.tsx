import React, { useState } from "react";
import {
  CalendarDaysIcon,
  ClockIcon,
  BanknotesIcon,
  DocumentTextIcon,
  UsersIcon,
  ChartBarIcon,
  ShieldCheckIcon,
  BuildingOffice2Icon,
  ArrowUpRightIcon,
  LockClosedIcon,
} from "@heroicons/react/24/outline";

const capabilityChips = [
  { icon: ClockIcon, label: "Morning & Evening Slots" },
  { icon: CalendarDaysIcon, label: "Full-Day Stays" },
  { icon: BanknotesIcon, label: "Cash & Bank Transfers" },
  { icon: ChartBarIcon, label: "Caretaker Settlements" },
  { icon: DocumentTextIcon, label: "Branded PDF Invoices" },
  { icon: BuildingOffice2Icon, label: "Multi-Property" },
  { icon: UsersIcon, label: "Repeat Guest Profiles" },
  { icon: ShieldCheckIcon, label: "Roles & Permissions" },
];

export function FeaturesSection() {
  const [activeCard, setActiveCard] = useState(0);
  const showcaseTabs = ["Calendar", "Cash Ledger", "Invoices"];

  return (
    <section
      id="features"
      className="scroll-mt-24 bg-white py-16 sm:py-20 lg:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        {/* Centered Capability Strip */}
        <div className="text-center">
          <p className="text-sm font-medium text-[#111827]">
            Built for single venues and multi-property teams
          </p>
          <p className="mt-1 text-sm text-[#6B7280]">
            From private retreats to banquet lawns and event halls
          </p>

          <div className="mx-auto mt-7 grid max-w-4xl grid-cols-2 gap-x-4 gap-y-4 sm:mt-8 sm:grid-cols-4 sm:gap-x-6 sm:gap-y-5">
            {capabilityChips.map(({ icon: Icon, label }) => (
              <div
                key={label}
                className="flex items-center justify-start gap-2 text-left text-xs font-medium text-[#4B5563] sm:justify-center sm:text-center"
              >
                <Icon className="h-4 w-4 shrink-0 text-[#16a394]" />
                <span>{label}</span>
              </div>
            ))}
          </div>

          <div className="mt-7 flex flex-wrap items-center justify-center gap-2 text-xs">
            <span className="font-medium text-[#6B7280]">
              Explore by venue type:
            </span>
            {[
              {
                label: "Banquet Halls & Marquees",
                href: `${import.meta.env.BASE_URL}solutions/banquet-halls-and-marquees/`,
              },
              {
                label: "Event Lawns & Gardens",
                href: `${import.meta.env.BASE_URL}solutions/event-lawns-and-gardens/`,
              },
              {
                label: "Multi-Venue Operators",
                href: `${import.meta.env.BASE_URL}solutions/multi-venue-operators/`,
              },
            ].map((item) => (
              <a
                key={item.label}
                href={item.href}
                className="rounded-full border border-[#E5E7EB] bg-[#F9FAFB] px-3 py-1 font-medium text-[#111827] transition-colors hover:border-[#16a394] hover:text-[#0F7A6E] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0F7A6E] focus-visible:ring-offset-2"
              >
                {item.label}
              </a>
            ))}
          </div>
        </div>

        {/* Subtle Divider */}
        <div className="my-14 border-t border-dotted border-[#D1D5DB] sm:my-16" />

        {/* Editorial Header matching Redesigned Layout */}
        <div className="grid items-start gap-6 lg:grid-cols-12 lg:gap-10">
          <div className="lg:col-span-6">
            <span className="inline-block rounded-full bg-[#111827] px-3 py-1 text-xs font-medium text-white">
              One calendar, one ledger
            </span>
            <h2 className="mt-4 text-2xl font-semibold leading-tight tracking-tight text-[#111827] sm:text-4xl">
              Made for venue and property operators
            </h2>
          </div>

          <div className="lg:col-span-6 lg:pt-1">
            <p className="text-sm leading-relaxed text-[#4B5563]">
              Venubok replaces WhatsApp threads and paper registers with
              slot-based availability, pricing rules, itemized add-ons, staff
              payroll, venue inventory, cash tracking, and shareable guest
              invoices across all your venues.
            </p>
            <div className="mt-4 flex flex-wrap items-center gap-2">
              <span className="inline-flex items-center gap-1.5 rounded-full border border-[#E5E7EB] bg-[#F9FAFB] px-3 py-1 text-xs text-[#6B7280]">
                <span className="line-through">WhatsApp threads</span>
                <span>→</span>
                <strong className="font-semibold text-[#111827]">
                  Bookings
                </strong>
              </span>
              <span className="inline-flex items-center gap-1.5 rounded-full border border-[#E5E7EB] bg-[#F9FAFB] px-3 py-1 text-xs text-[#6B7280]">
                <span className="line-through">Paper registers</span>
                <span>→</span>
                <strong className="font-semibold text-[#111827]">Ledger</strong>
              </span>
            </div>
          </div>
        </div>

        {/* Mobile Segmented Switcher */}
        <div
          role="tablist"
          aria-label="Core capability previews"
          className="mt-7 grid grid-cols-3 gap-1 rounded-xl border border-[#E5E7EB] bg-[#F3F4F6] p-1 text-xs md:hidden"
        >
          {showcaseTabs.map((label, idx) => (
            <button
              key={label}
              id={`feature-card-tab-${idx}`}
              type="button"
              role="tab"
              aria-selected={activeCard === idx}
              aria-controls={`feature-card-panel-${idx}`}
              onClick={() => setActiveCard(idx)}
              className={`min-h-[38px] rounded-lg px-2 py-1.5 text-center font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0F7A6E] focus-visible:ring-offset-2 ${
                activeCard === idx
                  ? "bg-white text-[#111827] shadow-sm"
                  : "text-[#6B7280]"
              }`}
            >
              {label}
            </button>
          ))}
        </div>

        {/* 3 Editorial Cards */}
        <div className="mt-4 grid gap-5 md:mt-10 md:grid-cols-3">
          {/* Card 01: Teal Accent Stage */}
          <a
            id="feature-card-panel-0"
            href={`${import.meta.env.BASE_URL}features/booking-calendar/`}
            className={`group flex-col justify-between rounded-2xl border border-[#E5E7EB] bg-white p-3.5 shadow-sm transition-[border-color,box-shadow] hover:border-[#16a394]/60 hover:shadow-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0F7A6E] focus-visible:ring-offset-2 ${
              activeCard === 0 ? "flex" : "hidden md:flex"
            }`}
          >
            <div className="flex min-h-[220px] items-center justify-center rounded-xl bg-[#16a394] p-4 sm:p-5">
              <div className="w-full rounded-xl bg-white p-3.5 shadow-md">
                <div className="flex items-center justify-between text-[11px]">
                  <span className="font-semibold text-[#111827]">
                    Slot schedule
                  </span>
                  <span className="text-[#6B7280]">Saturday</span>
                </div>
                <div className="mt-3 space-y-2 text-xs">
                  <div className="flex items-center justify-between rounded-lg border border-[#E5E7EB] bg-white px-3 py-2">
                    <span className="font-medium text-[#111827]">Morning</span>
                    <span className="font-medium text-[#0F7A6E]">Available</span>
                  </div>
                  <div className="flex items-center justify-between rounded-lg bg-[#111827] px-3 py-2 text-white">
                    <span className="font-medium">Evening</span>
                    <span className="font-medium text-[#5EEAD4]">Confirmed</span>
                  </div>
                  <div className="flex items-center justify-between rounded-lg border border-[#E5E7EB] bg-[#F9FAFB] px-3 py-2">
                    <span className="font-medium text-[#111827]">Full day</span>
                    <span className="inline-flex items-center gap-1 text-[#6B7280]">
                      <LockClosedIcon className="h-3 w-3" />
                      Protected
                    </span>
                  </div>
                </div>
              </div>
            </div>

            <div className="flex items-end justify-between gap-3 px-2 pb-1.5 pt-4">
              <div>
                <span className="font-mono tabular-nums text-[11px] font-medium text-[#6B7280]">
                  01
                </span>
                <h3 className="mt-0.5 text-base font-semibold leading-snug text-[#111827]">
                  Slot-based booking calendar
                </h3>
                <p className="mt-1 text-xs text-[#6B7280]">
                  Month, week, and day views with conflict checks across shifts.
                </p>
              </div>
              <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#111827] text-white transition-colors group-hover:bg-[#0F7A6E]">
                <ArrowUpRightIcon className="h-4 w-4" />
              </span>
            </div>
          </a>

          {/* Card 02: Deep Pine / Charcoal Stage */}
          <a
            id="feature-card-panel-1"
            href={`${import.meta.env.BASE_URL}features/cash-ledger-and-expenses/`}
            className={`group flex-col justify-between rounded-2xl border border-[#E5E7EB] bg-white p-3.5 shadow-sm transition-[border-color,box-shadow] hover:border-[#16a394]/60 hover:shadow-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0F7A6E] focus-visible:ring-offset-2 ${
              activeCard === 1 ? "flex" : "hidden md:flex"
            }`}
          >
            <div className="flex min-h-[220px] flex-col justify-between rounded-xl bg-[#11241E] p-5 text-white">
              <p className="text-xs font-medium text-white/80">
                Monthly cashbook
              </p>

              <div className="space-y-2 text-xs">
                <div className="flex items-center justify-between">
                  <span className="text-white/70">Collections</span>
                  <span className="font-mono tabular-nums font-semibold text-white">
                    PKR 420,000
                  </span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-white/70">Expenses</span>
                  <span className="font-mono tabular-nums font-semibold text-white">
                    -PKR 68,500
                  </span>
                </div>
              </div>

              <div className="border-t border-white/15 pt-3">
                <p className="text-[11px] text-white/65">Net operating balance</p>
                <p className="mt-1 font-mono tabular-nums text-2xl font-semibold tracking-tight text-[#5EEAD4]">
                  PKR 351,500
                </p>
                <div className="mt-2.5 flex items-center justify-between border-t border-white/10 pt-2 text-xs">
                  <span className="text-white/70">Transferred to owner</span>
                  <span className="font-mono tabular-nums font-semibold text-white">
                    PKR 150,000
                  </span>
                </div>
              </div>
            </div>

            <div className="flex items-end justify-between gap-3 px-2 pb-1.5 pt-4">
              <div>
                <span className="font-mono tabular-nums text-[11px] font-medium text-[#6B7280]">
                  02
                </span>
                <h3 className="mt-0.5 text-base font-semibold leading-snug text-[#111827]">
                  Staff cash &amp; settlement ledger
                </h3>
                <p className="mt-1 text-xs text-[#6B7280]">
                  Track collections, expenses, and caretaker handoffs with CSV/PDF export.
                </p>
              </div>
              <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#111827] text-white transition-colors group-hover:bg-[#0F7A6E]">
                <ArrowUpRightIcon className="h-4 w-4" />
              </span>
            </div>
          </a>

          {/* Card 03: Soft Teal Mist Stage */}
          <a
            id="feature-card-panel-2"
            href={`${import.meta.env.BASE_URL}features/guest-invoices/`}
            className={`group flex-col justify-between rounded-2xl border border-[#E5E7EB] bg-white p-3.5 shadow-sm transition-[border-color,box-shadow] hover:border-[#16a394]/60 hover:shadow-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0F7A6E] focus-visible:ring-offset-2 ${
              activeCard === 2 ? "flex" : "hidden md:flex"
            }`}
          >
            <div className="flex min-h-[220px] flex-col justify-center rounded-xl bg-[#E7F3F1] p-4 sm:p-5">
              <p className="text-xs font-semibold text-[#111827]">
                Invoice templates
              </p>

              <div className="mt-3 grid grid-cols-2 gap-2 text-xs">
                <div className="rounded-lg border border-[#D8E7E4] bg-white p-2.5">
                  <span className="block font-semibold text-[#111827]">
                    Classic
                  </span>
                  <span className="mt-1.5 block h-1 w-10 rounded-full bg-[#E5E7EB]" />
                  <span className="mt-1 block h-1 w-6 rounded-full bg-[#F3F4F6]" />
                </div>
                <div className="overflow-hidden rounded-lg border border-[#D8E7E4] bg-white">
                  <div className="h-1.5 w-full bg-[#16a394]" />
                  <div className="p-2.5 pt-2">
                    <span className="block font-semibold text-[#111827]">
                      Modern
                    </span>
                    <span className="mt-1.5 block h-1 w-10 rounded-full bg-[#E5E7EB]" />
                  </div>
                </div>
                <div className="rounded-lg border border-[#D8E7E4] bg-white p-2.5">
                  <span className="block font-medium text-[#374151]">
                    Minimal
                  </span>
                  <span className="mt-1.5 block h-1 w-9 rounded-full bg-[#E5E7EB]" />
                </div>
                <div className="rounded-lg bg-[#111827] p-2.5 text-white">
                  <span className="block text-[11px] font-bold tracking-wider">
                    BOLD
                  </span>
                  <span className="mt-1.5 block h-1 w-10 rounded-full bg-white/25" />
                  <span className="mt-1 block h-1 w-6 rounded-full bg-white/15" />
                </div>
              </div>

              <div className="mt-3 flex flex-wrap gap-1.5 text-[11px] font-medium">
                <span className="rounded-full bg-[#111827] px-2.5 py-0.5 text-white">
                  Shareable link
                </span>
                <span className="rounded-full border border-[#D8E7E4] bg-white px-2.5 py-0.5 text-[#374151]">
                  PDF
                </span>
                <span className="rounded-full border border-[#D8E7E4] bg-white px-2.5 py-0.5 text-[#374151]">
                  Venue terms
                </span>
              </div>
            </div>

            <div className="flex items-end justify-between gap-3 px-2 pb-1.5 pt-4">
              <div>
                <span className="font-mono tabular-nums text-[11px] font-medium text-[#6B7280]">
                  03
                </span>
                <h3 className="mt-0.5 text-base font-semibold leading-snug text-[#111827]">
                  Branded guest invoices
                </h3>
                <p className="mt-1 text-xs text-[#6B7280]">
                  Four ready-made templates, custom blocks, venue rules, and share links.
                </p>
              </div>
              <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#111827] text-white transition-colors group-hover:bg-[#0F7A6E]">
                <ArrowUpRightIcon className="h-4 w-4" />
              </span>
            </div>
          </a>
        </div>

        {/* Mobile Dot Indicators */}
        <div className="mt-1 flex items-center justify-center gap-0 md:hidden">
          {showcaseTabs.map((label, idx) => (
            <button
              key={label}
              type="button"
              aria-label={`Show ${label}`}
              aria-pressed={activeCard === idx}
              onClick={() => setActiveCard(idx)}
              className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-full focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0F7A6E] focus-visible:ring-offset-2"
            >
              <span
                aria-hidden="true"
                className={`block h-1.5 rounded-full transition-[width,background-color] ${
                  activeCard === idx ? "w-5 bg-[#16a394]" : "w-1.5 bg-[#D1D5DB]"
                }`}
              />
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}

export default FeaturesSection;
