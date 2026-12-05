import React, { useState } from "react";
import {
  CalendarDaysIcon,
  BanknotesIcon,
  DocumentTextIcon,
  BuildingOffice2Icon,
  FunnelIcon,
  PlusIcon,
} from "@heroicons/react/24/outline";
import Navbar from "../defaultNavbar";

const heroHighlights = [
  {
    icon: CalendarDaysIcon,
    title: "Slot-based calendar",
    desc: "Morning, evening, and full-day bookings with double-booking protection.",
  },
  {
    icon: BanknotesIcon,
    title: "Split payments",
    desc: "Record advances, remaining balances, and refunds across cash, bank, or online.",
  },
  {
    icon: BuildingOffice2Icon,
    title: "Staff cash ledger",
    desc: "Track which caretaker collected funds and close monthly settlements cleanly.",
  },
  {
    icon: DocumentTextIcon,
    title: "Branded invoices",
    desc: "Download PDFs or send guests a shareable invoice link with venue terms.",
  },
];

type PreviewTab = "bookings" | "ledger" | "invoices";

const boardColumns = [
  {
    status: "Pending",
    dot: "bg-amber-500",
    count: 2,
    items: [
      {
        code: "SLOT-M14",
        title: "Morning Slot · Pool & Lawn",
        guest: "28 guests · Add-ons: BBQ setup",
        tag: "Advance partial",
        amount: "PKR 45,000",
      },
      {
        code: "SLOT-E16",
        title: "Evening Slot · Courtyard",
        guest: "40 guests · Generator backup",
        tag: "Unpaid",
        amount: "PKR 65,000",
      },
    ],
  },
  {
    status: "Confirmed",
    dot: "bg-teal-600",
    count: 3,
    items: [
      {
        code: "SLOT-F18",
        title: "Full-Day Stay · 24h",
        guest: "55 guests · Advance via Bank",
        tag: "Confirmed",
        amount: "PKR 125,000",
      },
      {
        code: "SLOT-M19",
        title: "Morning Slot · Family Retreat",
        guest: "22 guests · Advance via Cash",
        tag: "Confirmed",
        amount: "PKR 50,000",
      },
      {
        code: "SLOT-E20",
        title: "Evening Slot · Dinner Lawn",
        guest: "60 guests · Pool heating",
        tag: "Confirmed",
        amount: "PKR 85,000",
      },
    ],
  },
  {
    status: "Completed",
    dot: "bg-emerald-600",
    count: 2,
    items: [
      {
        code: "SLOT-F11",
        title: "Full-Day Booking · Weekend",
        guest: "Balance collected by caretaker",
        tag: "Paid in full",
        amount: "PKR 130,000",
      },
      {
        code: "SLOT-E12",
        title: "Evening Event · Main Lawn",
        guest: "Invoice shared & PDF archived",
        tag: "Paid in full",
        amount: "PKR 75,000",
      },
    ],
  },
];

export function HeroSectionTwo() {
  const [activeTab, setActiveTab] = useState<PreviewTab>("bookings");
  const [mobileStatus, setMobileStatus] = useState<string>("Confirmed");

  return (
    <header className="bg-gradient-to-b from-[#EDF7F6] via-[#F7FCFB] to-white pt-3 pb-12 sm:pt-4 sm:pb-16">
      <Navbar />

      <div className="mx-auto max-w-6xl px-4 pt-24 sm:px-6 sm:pt-28 lg:pt-32">
        {/* Asymmetric Hero Split */}
        <div className="grid items-start gap-8 sm:gap-12 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <h1 className="max-w-xl text-3xl font-semibold tracking-tight text-[#111827] sm:text-5xl lg:text-[3.35rem] lg:leading-[1.08]">
              Venubok for farmhouse &amp; venue operations
            </h1>
            <p className="mt-4 max-w-lg text-base leading-relaxed text-[#4B5563] sm:mt-5 sm:text-lg">
              Manage morning, evening, and full-day bookings across farmhouses,
              lawns, and event venues—track cash or bank advances and close
              monthly staff accounts in one place.
            </p>
            <div className="mt-6 flex flex-col gap-3 sm:mt-8 sm:flex-row sm:flex-wrap sm:items-center">
              <a
                href="https://app.venubok.me/auth/register"
                className="w-full rounded-lg bg-[#16a394] px-5 py-2.5 text-center text-sm font-medium text-white transition-colors hover:bg-[#128579] sm:w-auto"
              >
                Open your ledger
              </a>
              <a
                href="#workflow"
                className="w-full rounded-lg border border-[#E5E7EB] bg-white px-5 py-2.5 text-center text-sm font-medium text-[#111827] shadow-sm transition-colors hover:bg-[#F9FAFB] sm:w-auto"
              >
                Explore workflow
              </a>
            </div>
          </div>

          <div className="space-y-4 sm:space-y-5 lg:col-span-5">
            {heroHighlights.map(({ icon: Icon, title, desc }) => (
              <div key={title} className="flex items-start gap-3.5">
                <div className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-[#E5E7EB] bg-white text-[#16a394]">
                  <Icon className="h-4 w-4" />
                </div>
                <div>
                  <h2 className="text-sm font-semibold text-[#111827]">
                    {title}
                  </h2>
                  <p className="mt-0.5 text-xs leading-relaxed text-[#6B7280]">
                    {desc}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Framed Product Specimen */}
        <div className="mt-10 overflow-hidden rounded-2xl border border-[#E5E7EB] bg-white shadow-[0_20px_60px_-20px_rgba(17,24,39,0.12)] sm:mt-14">
          {/* App Top Chrome */}
          <div className="flex items-center justify-between gap-2 border-b border-[#E5E7EB] bg-[#F9FAFB] px-3.5 py-2.5 sm:gap-3 sm:px-5 sm:py-3">
            <div className="flex min-w-0 items-center gap-4">
              <div className="flex min-w-0 items-center gap-2 text-xs font-semibold text-[#111827]">
                <span className="h-2.5 w-2.5 shrink-0 rounded-full bg-[#16a394]" />
                <span className="truncate">Palm Grove Farmhouse</span>
              </div>
              <div className="hidden items-center gap-1 text-xs text-[#6B7280] sm:flex">
                <button
                  type="button"
                  onClick={() => setActiveTab("bookings")}
                  className={`rounded-md px-2.5 py-1 font-medium transition-colors ${activeTab === "bookings"
                      ? "bg-[#E6F6F4] text-[#0F7A6E]"
                      : "hover:text-[#111827]"
                    }`}
                >
                  Bookings
                </button>
                <button
                  type="button"
                  onClick={() => setActiveTab("ledger")}
                  className={`rounded-md px-2.5 py-1 font-medium transition-colors ${activeTab === "ledger"
                      ? "bg-[#E6F6F4] text-[#0F7A6E]"
                      : "hover:text-[#111827]"
                    }`}
                >
                  Staff Ledger
                </button>
                <button
                  type="button"
                  onClick={() => setActiveTab("invoices")}
                  className={`rounded-md px-2.5 py-1 font-medium transition-colors ${activeTab === "invoices"
                      ? "bg-[#E6F6F4] text-[#0F7A6E]"
                      : "hover:text-[#111827]"
                    }`}
                >
                  Invoices
                </button>
              </div>
            </div>
            <div className="flex shrink-0 items-center gap-2">
              <span className="hidden items-center gap-1 rounded-md border border-[#E5E7EB] bg-white px-2.5 py-1 text-[11px] font-medium text-[#4B5563] sm:inline-flex">
                <FunnelIcon className="h-3 w-3" />
                All slots
              </span>
              <span className="inline-flex items-center gap-1 rounded-md bg-[#16a394] px-2.5 py-1 text-[11px] font-medium text-white">
                <PlusIcon className="h-3 w-3" />
                New booking
              </span>
            </div>
          </div>

          {/* Mobile Tab Bar */}
          <div className="grid grid-cols-3 gap-1 border-b border-[#E5E7EB] bg-white px-3 py-2 text-xs sm:hidden">
            {(["bookings", "ledger", "invoices"] as const).map((tab) => (
              <button
                key={tab}
                type="button"
                onClick={() => setActiveTab(tab)}
                className={`min-h-[38px] rounded-md px-2 py-1.5 text-center font-medium capitalize ${activeTab === tab
                    ? "bg-[#E6F6F4] text-[#0F7A6E]"
                    : "text-[#6B7280]"
                  }`}
              >
                {tab === "ledger" ? "Staff Ledger" : tab}
              </button>
            ))}
          </div>

          {/* Workspace Body */}
          {activeTab === "bookings" && (
            <div className="bg-[#F9FAFB] p-3.5 sm:p-5">
              {/* Mobile Status Filter Pills */}
              <div className="mb-3 flex items-center gap-2 overflow-x-auto pb-1 md:hidden">
                {boardColumns.map((col) => {
                  const isSelected = mobileStatus === col.status;
                  return (
                    <button
                      key={col.status}
                      type="button"
                      onClick={() => setMobileStatus(col.status)}
                      className={`inline-flex shrink-0 items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-medium transition-colors ${isSelected
                          ? "bg-[#16a394] text-white"
                          : "border border-[#E5E7EB] bg-white text-[#4B5563]"
                        }`}
                    >
                      <span
                        className={`h-1.5 w-1.5 rounded-full ${isSelected ? "bg-white" : col.dot
                          }`}
                      />
                      <span>{col.status}</span>
                      <span className={isSelected ? "text-white/80" : "text-[#9CA3AF]"}>
                        {col.count}
                      </span>
                    </button>
                  );
                })}
              </div>

              <div className="grid gap-4 md:grid-cols-3">
                {boardColumns.map((col) => (
                  <div
                    key={col.status}
                    className={`space-y-2.5 ${mobileStatus === col.status ? "block" : "hidden md:block"
                      }`}
                  >
                    <div className="hidden items-center justify-between px-1 md:flex">
                      <div className="flex items-center gap-2 text-xs font-semibold text-[#111827]">
                        <span className={`h-2 w-2 rounded-full ${col.dot}`} />
                        <span>{col.status}</span>
                        <span className="text-[#9CA3AF]">{col.count}</span>
                      </div>
                    </div>
                    <div className="space-y-2">
                      {col.items.map((item) => (
                        <div
                          key={item.code}
                          className="rounded-xl border border-[#E5E7EB] bg-white p-3.5 shadow-[0_1px_2px_rgba(0,0,0,0.03)]"
                        >
                          <div className="flex items-center justify-between gap-2 text-[11px] text-[#6B7280]">
                            <span className="font-mono">{item.code}</span>
                            <span className="font-mono font-medium text-[#111827]">
                              {item.amount}
                            </span>
                          </div>
                          <p className="mt-1.5 text-xs font-semibold text-[#111827]">
                            {item.title}
                          </p>
                          <p className="mt-1 text-[11px] text-[#6B7280]">
                            {item.guest}
                          </p>
                          <div className="mt-2.5 flex items-center justify-between">
                            <span className="rounded border border-[#E5E7EB] bg-[#F9FAFB] px-2 py-0.5 text-[10px] font-medium text-[#4B5563]">
                              {item.tag}
                            </span>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {activeTab === "ledger" && (
            <div className="bg-[#F9FAFB] p-3.5 sm:p-5">
              <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-4 sm:gap-3">
                {[
                  { label: "Total collections", value: "PKR 420,000" },
                  { label: "Total expenses", value: "PKR 68,500" },
                  { label: "Settled transfers", value: "PKR 150,000" },
                  { label: "Net closing balance", value: "PKR 351,500" },
                ].map((stat) => (
                  <div
                    key={stat.label}
                    className="rounded-xl border border-[#E5E7EB] bg-white p-3 sm:p-4"
                  >
                    <p className="text-[11px] text-[#6B7280]">{stat.label}</p>
                    <p className="mt-1 font-mono text-sm font-semibold text-[#111827] sm:text-base">
                      {stat.value}
                    </p>
                  </div>
                ))}
              </div>
              <div className="mt-4 space-y-2 sm:hidden">
                {[
                  {
                    entry: "Advance Payment — Morning Slot",
                    meta: "Caretaker · Cash",
                    amount: "+PKR 45,000",
                    positive: true,
                  },
                  {
                    entry: "Balance Payment — Full-Day Stay",
                    meta: "Owner · Bank transfer",
                    amount: "+PKR 80,000",
                    positive: true,
                  },
                  {
                    entry: "Settlement Transfer (Caretaker to Owner)",
                    meta: "Monthly reconciliation · Transfer",
                    amount: "PKR 45,000",
                    positive: false,
                  },
                ].map((row) => (
                  <div
                    key={row.entry}
                    className="flex items-start justify-between gap-3 rounded-xl border border-[#E5E7EB] bg-white p-3 text-xs"
                  >
                    <div>
                      <p className="font-medium text-[#111827]">{row.entry}</p>
                      <p className="mt-0.5 text-[11px] text-[#6B7280]">{row.meta}</p>
                    </div>
                    <span
                      className={`shrink-0 font-mono font-medium ${row.positive ? "text-[#16a394]" : "text-[#4B5563]"
                        }`}
                    >
                      {row.amount}
                    </span>
                  </div>
                ))}
              </div>
              <div className="mt-4 hidden overflow-x-auto rounded-xl border border-[#E5E7EB] bg-white sm:block">
                <table className="w-full text-left text-xs">
                  <thead className="border-b border-[#E5E7EB] bg-[#F9FAFB] text-[11px] text-[#6B7280]">
                    <tr>
                      <th className="px-4 py-2.5 font-medium">Entry</th>
                      <th className="px-4 py-2.5 font-medium">Collector</th>
                      <th className="px-4 py-2.5 font-medium">Mode</th>
                      <th className="px-4 py-2.5 text-right font-medium">Amount</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#F3F4F6] text-[#111827]">
                    <tr>
                      <td className="px-4 py-2.5 font-medium">Advance Payment — Morning Slot</td>
                      <td className="px-4 py-2.5 text-[#4B5563]">Caretaker</td>
                      <td className="px-4 py-2.5 text-[#4B5563]">Cash</td>
                      <td className="px-4 py-2.5 text-right font-mono text-[#16a394]">+PKR 45,000</td>
                    </tr>
                    <tr>
                      <td className="px-4 py-2.5 font-medium">Balance Payment — Full-Day Stay</td>
                      <td className="px-4 py-2.5 text-[#4B5563]">Owner</td>
                      <td className="px-4 py-2.5 text-[#4B5563]">Bank transfer</td>
                      <td className="px-4 py-2.5 text-right font-mono text-[#16a394]">+PKR 80,000</td>
                    </tr>
                    <tr>
                      <td className="px-4 py-2.5 font-medium">Settlement Transfer (Caretaker to Owner)</td>
                      <td className="px-4 py-2.5 text-[#4B5563]">Monthly reconciliation</td>
                      <td className="px-4 py-2.5 text-[#4B5563]">Transfer</td>
                      <td className="px-4 py-2.5 text-right font-mono text-[#4B5563]">PKR 45,000</td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {activeTab === "invoices" && (
            <div className="bg-[#F9FAFB] p-3.5 sm:p-5">
              <div className="mx-auto max-w-2xl rounded-xl border border-[#E5E7EB] bg-white p-4 sm:p-5">
                <div className="flex flex-col items-start justify-between gap-3 border-b border-[#E5E7EB] pb-4 sm:flex-row sm:gap-4">
                  <div>
                    <p className="text-xs font-semibold text-[#111827]">
                      Palm Grove Farmhouse
                    </p>
                    <p className="mt-0.5 text-[11px] text-[#6B7280]">
                      Shareable guest invoice · Classic layout
                    </p>
                  </div>
                  <div className="sm:text-right">
                    <span className="rounded-full bg-[#E6F6F4] px-2.5 py-0.5 text-[10px] font-semibold text-[#0F7A6E]">
                      Partial · Balance tracked
                    </span>
                    <p className="mt-1 font-mono text-xs font-semibold text-[#111827]">
                      INV-2026-0148
                    </p>
                  </div>
                </div>
                <div className="mt-4 space-y-2 text-xs">
                  <div className="flex items-start justify-between gap-3 text-[#4B5563]">
                    <span>Full-day venue booking</span>
                    <span className="shrink-0 font-mono text-[#111827]">PKR 110,000</span>
                  </div>
                  <div className="flex items-start justify-between gap-3 text-[#4B5563]">
                    <span>Add-ons (BBQ &amp; generator backup)</span>
                    <span className="shrink-0 font-mono text-[#111827]">PKR 15,000</span>
                  </div>
                  <div className="flex items-start justify-between gap-3 border-t border-[#E5E7EB] pt-2 text-[#4B5563]">
                    <span>Advance paid</span>
                    <span className="shrink-0 font-mono text-[#16a394]">-PKR 45,000</span>
                  </div>
                  <div className="flex items-start justify-between gap-3 font-semibold text-[#111827]">
                    <span>Balance due at check-in</span>
                    <span className="shrink-0 font-mono">PKR 80,000</span>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </header>
  );
}

export default HeroSectionTwo;
