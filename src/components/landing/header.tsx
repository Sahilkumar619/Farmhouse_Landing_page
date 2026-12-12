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
type SlotFilter = "all" | "morning" | "evening" | "full-day";

const SLOT_FILTER_ORDER: SlotFilter[] = ["all", "morning", "evening", "full-day"];
const SLOT_FILTER_LABELS: Record<SlotFilter, string> = {
  all: "All slots",
  morning: "Morning",
  evening: "Evening",
  "full-day": "Full-day",
};
const SLOT_FILTER_PREFIX: Record<Exclude<SlotFilter, "all">, string> = {
  morning: "SLOT-M",
  evening: "SLOT-E",
  "full-day": "SLOT-F",
};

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

export function HeroSection() {
  const [activeTab, setActiveTab] = useState<PreviewTab>("bookings");
  const [mobileStatus, setMobileStatus] = useState<string>("Confirmed");
  const [slotFilter, setSlotFilter] = useState<SlotFilter>("all");

  const cycleSlotFilter = () => {
    setSlotFilter((prev) => {
      const idx = SLOT_FILTER_ORDER.indexOf(prev);
      return SLOT_FILTER_ORDER[(idx + 1) % SLOT_FILTER_ORDER.length];
    });
  };

  const filteredColumns = boardColumns.map((col) => {
    const items =
      slotFilter === "all"
        ? col.items
        : col.items.filter((item) =>
            item.code.startsWith(SLOT_FILTER_PREFIX[slotFilter])
          );
    return {
      ...col,
      items,
      count: items.length,
    };
  });

  return (
    <header className="bg-gradient-to-b from-[#EDF7F6] via-[#F7FCFB] to-white pt-3 pb-12 sm:pt-4 sm:pb-16">
      <Navbar />

      <div className="mx-auto max-w-6xl px-4 pt-24 sm:px-6 sm:pt-28 lg:pt-32">
        {/* Asymmetric Hero Split */}
        <div className="grid items-start gap-8 sm:gap-12 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <h1 className="max-w-xl text-3xl font-semibold tracking-tight text-[#111827] sm:text-5xl lg:text-[3.35rem] lg:leading-[1.08]">
              Venubok for event &amp; venue operations
            </h1>
            <p className="mt-4 max-w-lg text-base leading-relaxed text-[#4B5563] sm:mt-5 sm:text-lg">
              Manage morning, evening, and full-day bookings across lawns,
              banquet halls, and event venues, track cash or bank advances, and
              close monthly staff accounts in one place.
            </p>
            <div className="mt-6 flex flex-col gap-3 sm:mt-8 sm:flex-row sm:flex-wrap sm:items-center">
              <a
                href="https://app.venubok.me/auth/register"
                className="w-full rounded-lg bg-[#0F7A6E] px-5 py-2.5 text-center text-sm font-medium text-white transition-[background-color,transform] hover:bg-[#0C645A] active:scale-[0.99] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0F7A6E] focus-visible:ring-offset-2 sm:w-auto"
              >
                Sign up
              </a>
              <a
                href="#workflow"
                className="w-full rounded-lg border border-[#E5E7EB] bg-white px-5 py-2.5 text-center text-sm font-medium text-[#111827] shadow-sm transition-colors hover:bg-[#F9FAFB] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0F7A6E] focus-visible:ring-offset-2 sm:w-auto"
              >
                Explore workflow
              </a>
            </div>
            <p className="mt-4 flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs text-[#6B7280]">
              <span>Morning, evening &amp; full-day shifts</span>
              <span aria-hidden="true">·</span>
              <span>1 to 10 venues</span>
              <span aria-hidden="true">·</span>
              <span>
                Questions?{" "}
                <a
                  href="mailto:support@venubok.me"
                  className="rounded-sm font-medium text-[#0F7A6E] underline underline-offset-4 hover:text-[#0C645A] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0F7A6E] focus-visible:ring-offset-2"
                >
                  support@venubok.me
                </a>
              </span>
            </p>
          </div>

          <div className="space-y-4 sm:space-y-5 lg:col-span-5">
            {heroHighlights.map(({ icon: Icon, title, desc }) => (
              <div key={title} className="flex items-start gap-3.5">
                <div className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-[#E5E7EB] bg-white text-[#16a394]">
                  <Icon className="h-4 w-4" />
                </div>
                <div>
                  <p className="text-sm font-semibold text-[#111827]">
                    {title}
                  </p>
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
                <span className="truncate">Palm Grove Gardens</span>
              </div>
              <div
                role="tablist"
                aria-label="Workspace preview views"
                className="hidden items-center gap-1 text-xs text-[#6B7280] sm:flex"
              >
                <button
                  id="preview-tab-bookings"
                  type="button"
                  role="tab"
                  aria-selected={activeTab === "bookings"}
                  aria-controls="preview-panel-bookings"
                  onClick={() => setActiveTab("bookings")}
                  className={`rounded-md px-2.5 py-1 font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0F7A6E] focus-visible:ring-offset-2 ${activeTab === "bookings"
                      ? "bg-[#E6F6F4] text-[#0F7A6E]"
                      : "hover:text-[#111827]"
                    }`}
                >
                  Bookings
                </button>
                <button
                  id="preview-tab-ledger"
                  type="button"
                  role="tab"
                  aria-selected={activeTab === "ledger"}
                  aria-controls="preview-panel-ledger"
                  onClick={() => setActiveTab("ledger")}
                  className={`rounded-md px-2.5 py-1 font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0F7A6E] focus-visible:ring-offset-2 ${activeTab === "ledger"
                      ? "bg-[#E6F6F4] text-[#0F7A6E]"
                      : "hover:text-[#111827]"
                    }`}
                >
                  Staff Ledger
                </button>
                <button
                  id="preview-tab-invoices"
                  type="button"
                  role="tab"
                  aria-selected={activeTab === "invoices"}
                  aria-controls="preview-panel-invoices"
                  onClick={() => setActiveTab("invoices")}
                  className={`rounded-md px-2.5 py-1 font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0F7A6E] focus-visible:ring-offset-2 ${activeTab === "invoices"
                      ? "bg-[#E6F6F4] text-[#0F7A6E]"
                      : "hover:text-[#111827]"
                    }`}
                >
                  Invoices
                </button>
              </div>
            </div>
            <div className="flex shrink-0 items-center gap-2">
              {activeTab === "bookings" && (
                <button
                  type="button"
                  onClick={cycleSlotFilter}
                  title="Filter bookings by slot"
                  className={`hidden items-center gap-1 rounded-md border px-2.5 py-1 text-[11px] font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0F7A6E] focus-visible:ring-offset-2 sm:inline-flex ${
                    slotFilter === "all"
                      ? "border-[#E5E7EB] bg-white text-[#4B5563] hover:bg-[#F9FAFB]"
                      : "border-[#16a394]/40 bg-[#E6F6F4] text-[#0F7A6E]"
                  }`}
                >
                  <FunnelIcon className="h-3 w-3" />
                  {SLOT_FILTER_LABELS[slotFilter]}
                </button>
              )}
              <a
                href="https://app.venubok.me/auth/register"
                className="inline-flex items-center gap-1 rounded-md bg-[#0F7A6E] px-2.5 py-1 text-[11px] font-medium text-white transition-[background-color,transform] hover:bg-[#0C645A] active:scale-[0.99] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0F7A6E] focus-visible:ring-offset-2"
              >
                <PlusIcon className="h-3 w-3" />
                New booking
              </a>
            </div>
          </div>

          {/* Mobile Tab Bar */}
          <div
            role="tablist"
            aria-label="Workspace preview views"
            className="grid grid-cols-3 gap-1 border-b border-[#E5E7EB] bg-white px-3 py-2 text-xs sm:hidden"
          >
            {(["bookings", "ledger", "invoices"] as const).map((tab) => (
              <button
                key={tab}
                id={`preview-tab-mobile-${tab}`}
                type="button"
                role="tab"
                aria-selected={activeTab === tab}
                aria-controls={`preview-panel-${tab}`}
                onClick={() => setActiveTab(tab)}
                className={`min-h-[38px] rounded-md px-2 py-1.5 text-center font-medium focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0F7A6E] focus-visible:ring-offset-2 ${activeTab === tab
                    ? "bg-[#E6F6F4] text-[#0F7A6E]"
                    : "text-[#6B7280]"
                  }`}
              >
                {tab === "bookings"
                  ? "Bookings"
                  : tab === "ledger"
                    ? "Staff Ledger"
                    : "Invoices"}
              </button>
            ))}
          </div>

          {/* Workspace Body */}
          {activeTab === "bookings" && (
            <div
              id="preview-panel-bookings"
              role="tabpanel"
              aria-labelledby="preview-tab-bookings"
              className="bg-[#F9FAFB] p-3.5 sm:p-5"
            >
              {/* Mobile Slot Filter */}
              <div className="mb-2.5 flex items-center justify-between sm:hidden">
                <span className="text-[11px] font-medium text-[#6B7280]">
                  Filter by slot
                </span>
                <button
                  type="button"
                  onClick={cycleSlotFilter}
                  title="Filter bookings by slot"
                  className={`inline-flex items-center gap-1 rounded-md border px-2.5 py-1 text-[11px] font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0F7A6E] focus-visible:ring-offset-2 ${
                    slotFilter === "all"
                      ? "border-[#E5E7EB] bg-white text-[#4B5563] hover:bg-[#F9FAFB]"
                      : "border-[#16a394]/40 bg-[#E6F6F4] text-[#0F7A6E]"
                  }`}
                >
                  <FunnelIcon className="h-3 w-3" />
                  {SLOT_FILTER_LABELS[slotFilter]}
                </button>
              </div>

              {/* Mobile Status Filter Pills */}
              <div
                role="tablist"
                aria-label="Booking status filter"
                className="mb-3 grid grid-cols-3 gap-1.5 md:hidden"
              >
                {filteredColumns.map((col) => {
                  const isSelected = mobileStatus === col.status;
                  return (
                    <button
                      key={col.status}
                      type="button"
                      role="tab"
                      aria-selected={isSelected}
                      aria-controls={`status-col-${col.status.toLowerCase()}`}
                      onClick={() => setMobileStatus(col.status)}
                      className={`inline-flex min-h-[36px] min-w-0 items-center justify-center gap-1 rounded-full px-2 py-1.5 text-[11px] font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0F7A6E] focus-visible:ring-offset-2 ${isSelected
                          ? "bg-[#0F7A6E] text-white"
                          : "border border-[#E5E7EB] bg-white text-[#4B5563]"
                        }`}
                    >
                      <span
                        className={`h-1.5 w-1.5 shrink-0 rounded-full ${isSelected ? "bg-white" : col.dot
                          }`}
                      />
                      <span className="truncate">{col.status}</span>
                      <span className={`shrink-0 tabular-nums ${isSelected ? "text-white" : "text-[#6B7280]"}`}>
                        {col.count}
                      </span>
                    </button>
                  );
                })}
              </div>

              <div className="grid gap-4 md:grid-cols-3">
                {filteredColumns.map((col) => (
                  <div
                    key={col.status}
                    id={`status-col-${col.status.toLowerCase()}`}
                    className={`space-y-2.5 ${mobileStatus === col.status ? "block" : "hidden md:block"
                      }`}
                  >
                    <div className="hidden items-center justify-between px-1 md:flex">
                      <div className="flex items-center gap-2 text-xs font-semibold text-[#111827]">
                        <span className={`h-2 w-2 rounded-full ${col.dot}`} />
                        <span>{col.status}</span>
                        <span className="tabular-nums text-[#6B7280]">{col.count}</span>
                      </div>
                    </div>
                    <div className="space-y-2">
                      {col.items.length === 0 ? (
                        <div className="rounded-xl border border-dashed border-[#E5E7EB] bg-white/60 p-4 text-center text-[11px] text-[#6B7280]">
                          No matching slots
                        </div>
                      ) : (
                        col.items.map((item) => (
                          <div
                            key={item.code}
                            className="rounded-xl border border-[#E5E7EB] bg-white p-3.5 shadow-[0_1px_2px_rgba(0,0,0,0.03)]"
                          >
                            <div className="flex items-center justify-between gap-2 text-[11px] text-[#6B7280]">
                              <span className="font-mono tabular-nums">{item.code}</span>
                              <span className="font-mono tabular-nums font-medium text-[#111827]">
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
                              <span className="rounded border border-[#E5E7EB] bg-[#F9FAFB] px-2 py-0.5 text-[11px] font-medium text-[#4B5563]">
                                {item.tag}
                              </span>
                            </div>
                          </div>
                        ))
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {activeTab === "ledger" && (
            <div
              id="preview-panel-ledger"
              role="tabpanel"
              aria-labelledby="preview-tab-ledger"
              className="bg-[#F9FAFB] p-3.5 sm:p-5"
            >
              <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-4 sm:gap-3">
                {[
                  { label: "Total collections", value: "PKR 420,000" },
                  { label: "Total expenses", value: "PKR 68,500" },
                  { label: "Net balance", value: "PKR 351,500" },
                  { label: "Transferred to owner", value: "PKR 150,000" },
                ].map((stat) => (
                  <div
                    key={stat.label}
                    className="rounded-xl border border-[#E5E7EB] bg-white p-3 sm:p-4"
                  >
                    <p className="text-[11px] text-[#6B7280]">{stat.label}</p>
                    <p className="mt-1 font-mono tabular-nums text-sm font-semibold text-[#111827] sm:text-base">
                      {stat.value}
                    </p>
                  </div>
                ))}
              </div>
              <div className="mt-4 space-y-2 sm:hidden">
                {[
                  {
                    entry: "Advance Payment: Morning Slot",
                    meta: "Caretaker · Cash",
                    amount: "+PKR 45,000",
                    positive: true,
                  },
                  {
                    entry: "Balance Payment: Full-Day Stay",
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
                      className={`shrink-0 font-mono tabular-nums font-medium ${row.positive ? "text-[#0F7A6E]" : "text-[#4B5563]"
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
                      <td className="px-4 py-2.5 font-medium">Advance Payment: Morning Slot</td>
                      <td className="px-4 py-2.5 text-[#4B5563]">Caretaker</td>
                      <td className="px-4 py-2.5 text-[#4B5563]">Cash</td>
                      <td className="px-4 py-2.5 text-right font-mono tabular-nums text-[#0F7A6E]">+PKR 45,000</td>
                    </tr>
                    <tr>
                      <td className="px-4 py-2.5 font-medium">Balance Payment: Full-Day Stay</td>
                      <td className="px-4 py-2.5 text-[#4B5563]">Owner</td>
                      <td className="px-4 py-2.5 text-[#4B5563]">Bank transfer</td>
                      <td className="px-4 py-2.5 text-right font-mono tabular-nums text-[#0F7A6E]">+PKR 80,000</td>
                    </tr>
                    <tr>
                      <td className="px-4 py-2.5 font-medium">Settlement Transfer (Caretaker to Owner)</td>
                      <td className="px-4 py-2.5 text-[#4B5563]">Monthly reconciliation</td>
                      <td className="px-4 py-2.5 text-[#4B5563]">Transfer</td>
                      <td className="px-4 py-2.5 text-right font-mono tabular-nums text-[#4B5563]">PKR 45,000</td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {activeTab === "invoices" && (
            <div
              id="preview-panel-invoices"
              role="tabpanel"
              aria-labelledby="preview-tab-invoices"
              className="bg-[#F9FAFB] p-3.5 sm:p-5"
            >
              <div className="mx-auto max-w-2xl rounded-xl border border-[#E5E7EB] bg-white p-4 sm:p-5">
                <div className="flex flex-col items-start justify-between gap-3 border-b border-[#E5E7EB] pb-4 sm:flex-row sm:gap-4">
                  <div>
                    <p className="text-xs font-semibold text-[#111827]">
                      Palm Grove Gardens
                    </p>
                    <p className="mt-0.5 text-[11px] text-[#6B7280]">
                      Shareable guest invoice · Classic layout
                    </p>
                  </div>
                  <div className="sm:text-right">
                    <span className="rounded-full bg-[#E6F6F4] px-2.5 py-0.5 text-[11px] font-semibold text-[#0F7A6E]">
                      Partial · Balance tracked
                    </span>
                    <p className="mt-1 font-mono tabular-nums text-xs font-semibold text-[#111827]">
                      INV-2026-0148
                    </p>
                  </div>
                </div>
                <div className="mt-4 space-y-2 text-xs">
                  <div className="flex items-start justify-between gap-3 text-[#4B5563]">
                    <span>Full-day venue booking</span>
                    <span className="shrink-0 font-mono tabular-nums text-[#111827]">PKR 110,000</span>
                  </div>
                  <div className="flex items-start justify-between gap-3 text-[#4B5563]">
                    <span>Add-ons (BBQ &amp; generator backup)</span>
                    <span className="shrink-0 font-mono tabular-nums text-[#111827]">PKR 15,000</span>
                  </div>
                  <div className="flex items-start justify-between gap-3 border-t border-[#E5E7EB] pt-2 text-[#4B5563]">
                    <span>Advance paid</span>
                    <span className="shrink-0 font-mono tabular-nums text-[#0F7A6E]">-PKR 45,000</span>
                  </div>
                  <div className="flex items-start justify-between gap-3 font-semibold text-[#111827]">
                    <span>Balance due at check-in</span>
                    <span className="shrink-0 font-mono tabular-nums">PKR 80,000</span>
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

export default HeroSection;
