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
  ChevronRightIcon,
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

export function TeamSectionOne() {
  const [activeCard, setActiveCard] = useState(0);
  const showcaseTabs = ["Calendar", "Cash Ledger", "Invoices"];

  return (
    <section id="features" className="scroll-mt-24 bg-white py-12 sm:py-16 lg:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        {/* Centered Capability Strip */}
        <div className="text-center">
          <p className="text-sm font-medium text-[#111827]">
            Built for single farmhouses and multi-property teams.
          </p>
          <p className="mt-1 text-sm text-[#6B7280]">
            From weekend lawn bookings to monthly caretaker reconciliation.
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
        </div>

        {/* Dotted Divider */}
        <div className="relative my-12 flex items-center justify-center sm:my-16">
          <div className="w-full border-t border-dotted border-[#D1D5DB]" />
          <span className="absolute bg-white px-3 text-center text-[10px] font-medium uppercase tracking-[0.18em] text-[#6B7280] sm:px-4 sm:tracking-[0.2em]">
            One calendar. One ledger.
          </span>
        </div>

        {/* 2-Column Intro + 3-Card Showcase */}
        <div className="grid items-start gap-4 sm:gap-6 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <h2 className="text-2xl font-semibold tracking-tight text-[#111827] sm:text-4xl">
              Made for farmhouse &amp; venue operators
            </h2>
          </div>
          <div className="lg:col-span-6">
            <p className="text-sm leading-relaxed text-[#4B5563]">
              Venubok replaces WhatsApp threads and paper registers with
              slot-based availability, itemized booking add-ons, caretaker cash
              tracking, and shareable guest invoices.
            </p>
          </div>
        </div>

        <div className="mt-8 rounded-2xl border border-[#E5E7EB] bg-[#F9FAFB] p-3.5 sm:mt-10 sm:p-6">
          {/* Mobile Segmented Switcher */}
          <div className="mb-3 grid grid-cols-3 gap-1 rounded-xl border border-[#E5E7EB] bg-[#F3F4F6] p-1 text-xs md:hidden">
            {showcaseTabs.map((label, idx) => (
              <button
                key={label}
                type="button"
                onClick={() => setActiveCard(idx)}
                className={`min-h-[36px] rounded-lg px-2 py-1.5 text-center font-medium transition-colors ${
                  activeCard === idx
                    ? "bg-white text-[#111827] shadow-sm"
                    : "text-[#6B7280]"
                }`}
              >
                {label}
              </button>
            ))}
          </div>

          <div className="grid gap-4 md:grid-cols-3">
            {/* Card 1 */}
            <a
              href="#workflow"
              className={`group flex-col justify-between rounded-xl border border-[#E5E7EB] bg-white p-4 transition-colors hover:border-[#16a394]/50 sm:p-5 ${
                activeCard === 0 ? "flex" : "hidden md:flex"
              }`}
            >
              <div className="rounded-lg border border-[#E5E7EB] bg-[#F9FAFB] p-3.5">
                <p className="text-[11px] font-semibold text-[#111827]">
                  Slot Schedule
                </p>
                <div className="mt-2.5 space-y-2 text-[11px]">
                  <div className="flex items-center justify-between rounded bg-white px-2.5 py-1.5 border border-[#E5E7EB]">
                    <span className="font-medium text-[#111827]">Morning</span>
                    <span className="text-[#16a394] font-medium">Available</span>
                  </div>
                  <div className="flex items-center justify-between rounded bg-white px-2.5 py-1.5 border border-[#E5E7EB]">
                    <span className="font-medium text-[#111827]">Evening</span>
                    <span className="text-[#4B5563]">Confirmed</span>
                  </div>
                  <div className="flex items-center justify-between rounded bg-white px-2.5 py-1.5 border border-[#E5E7EB]">
                    <span className="font-medium text-[#111827]">Full Day</span>
                    <span className="text-[#6B7280]">Protected</span>
                  </div>
                </div>
              </div>
              <div className="mt-5 flex items-center justify-between">
                <span className="text-sm font-medium text-[#111827]">
                  Slot-based booking calendar
                </span>
                <span className="flex h-7 w-7 items-center justify-center rounded-full border border-[#E5E7EB] text-[#4B5563] transition-colors group-hover:border-[#16a394] group-hover:bg-[#E6F6F4] group-hover:text-[#0F7A6E]">
                  <ChevronRightIcon className="h-3.5 w-3.5" />
                </span>
              </div>
            </a>

            {/* Card 2 */}
            <a
              href="#workflow"
              className={`group flex-col justify-between rounded-xl border border-[#E5E7EB] bg-white p-4 transition-colors hover:border-[#16a394]/50 sm:p-5 ${
                activeCard === 1 ? "flex" : "hidden md:flex"
              }`}
            >
              <div className="rounded-lg border border-[#E5E7EB] bg-[#F9FAFB] p-3.5">
                <p className="text-[11px] font-semibold text-[#111827]">
                  Monthly Cashbook
                </p>
                <div className="mt-2.5 space-y-1.5 text-[11px]">
                  <div className="flex justify-between text-[#4B5563]">
                    <span>Collections</span>
                    <span className="font-mono font-medium text-[#111827]">PKR 420,000</span>
                  </div>
                  <div className="flex justify-between text-[#4B5563]">
                    <span>Expenses</span>
                    <span className="font-mono font-medium text-[#111827]">PKR 68,500</span>
                  </div>
                  <div className="flex justify-between text-[#4B5563]">
                    <span>Staff settled</span>
                    <span className="font-mono font-medium text-[#111827]">PKR 150,000</span>
                  </div>
                  <div className="flex justify-between border-t border-[#E5E7EB] pt-1.5 font-semibold text-[#111827]">
                    <span>Closing balance</span>
                    <span className="font-mono text-[#16a394]">PKR 351,500</span>
                  </div>
                </div>
              </div>
              <div className="mt-5 flex items-center justify-between">
                <span className="text-sm font-medium text-[#111827]">
                  Staff cash &amp; settlement ledger
                </span>
                <span className="flex h-7 w-7 items-center justify-center rounded-full border border-[#E5E7EB] text-[#4B5563] transition-colors group-hover:border-[#16a394] group-hover:bg-[#E6F6F4] group-hover:text-[#0F7A6E]">
                  <ChevronRightIcon className="h-3.5 w-3.5" />
                </span>
              </div>
            </a>

            {/* Card 3 */}
            <a
              href="#workflow"
              className={`group flex-col justify-between rounded-xl border border-[#E5E7EB] bg-white p-4 transition-colors hover:border-[#16a394]/50 sm:p-5 ${
                activeCard === 2 ? "flex" : "hidden md:flex"
              }`}
            >
              <div className="rounded-lg border border-[#E5E7EB] bg-[#F9FAFB] p-3.5">
                <p className="text-[11px] font-semibold text-[#111827]">
                  Invoice Templates
                </p>
                <div className="mt-2.5 grid grid-cols-2 gap-1.5 text-[10px]">
                  {["Classic", "Modern", "Minimal", "Bold"].map((tpl) => (
                    <div
                      key={tpl}
                      className="rounded border border-[#E5E7EB] bg-white px-2.5 py-2 font-medium text-[#111827]"
                    >
                      {tpl}
                    </div>
                  ))}
                </div>
                <p className="mt-2 text-[10px] text-[#6B7280]">
                  Shareable link + PDF + venue terms
                </p>
              </div>
              <div className="mt-5 flex items-center justify-between">
                <span className="text-sm font-medium text-[#111827]">
                  Branded guest invoices
                </span>
                <span className="flex h-7 w-7 items-center justify-center rounded-full border border-[#E5E7EB] text-[#4B5563] transition-colors group-hover:border-[#16a394] group-hover:bg-[#E6F6F4] group-hover:text-[#0F7A6E]">
                  <ChevronRightIcon className="h-3.5 w-3.5" />
                </span>
              </div>
            </a>
          </div>

          {/* Mobile Dot Indicators */}
          <div className="mt-3 flex items-center justify-center gap-1.5 md:hidden">
            {showcaseTabs.map((label, idx) => (
              <button
                key={label}
                type="button"
                aria-label={`Show ${label}`}
                onClick={() => setActiveCard(idx)}
                className={`h-1.5 rounded-full transition-all ${
                  activeCard === idx
                    ? "w-5 bg-[#16a394]"
                    : "w-1.5 bg-[#D1D5DB]"
                }`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

export default TeamSectionOne;
