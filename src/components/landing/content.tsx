import React from "react";
import {
  BanknotesIcon,
  BuildingLibraryIcon,
  GlobeAltIcon,
  ReceiptPercentIcon,
  ArrowUpTrayIcon,
  DocumentArrowDownIcon,
  TableCellsIcon,
  ArrowsRightLeftIcon,
} from "@heroicons/react/24/outline";

const paymentTiles = [
  { icon: BanknotesIcon, label: "Cash" },
  { icon: BuildingLibraryIcon, label: "Bank" },
  { icon: GlobeAltIcon, label: "Online" },
  { icon: ReceiptPercentIcon, label: "Advance" },
  { icon: ArrowsRightLeftIcon, label: "Balance" },
  { icon: ArrowUpTrayIcon, label: "Refund" },
  { icon: TableCellsIcon, label: "CSV" },
  { icon: DocumentArrowDownIcon, label: "PDF" },
];

export function HeroSectionFour() {
  return (
    <section id="workflow" className="scroll-mt-24 bg-white py-12 sm:py-16 lg:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="text-2xl font-semibold tracking-tight text-[#111827] sm:text-4xl">
            Manage every shift, payment, and property
          </h2>
        </div>

        {/* Bento Grid (2 columns top, 3 columns bottom with hairline dividers) */}
        <div className="mt-8 overflow-hidden rounded-2xl border border-[#E5E7EB] bg-[#F9FAFB] sm:mt-14">
          {/* Top 2 Columns */}
          <div className="grid border-b border-dashed border-[#D1D5DB] md:grid-cols-2">
            {/* Left Bento */}
            <div className="border-b border-dashed border-[#D1D5DB] p-4 sm:p-8 md:border-b-0 md:border-r">
              <p className="text-sm text-[#4B5563]">
                <strong className="font-semibold text-[#111827]">
                  Itemized booking add-ons.
                </strong>{" "}
                Attach catalog items like BBQ setups, generator backup, or pool
                heating directly to any slot booking.
              </p>
              <div className="mt-5 rounded-xl border border-[#E5E7EB] bg-white p-3.5 shadow-sm sm:mt-6 sm:p-4">
                <div className="flex items-center justify-between gap-2 border-b border-[#F3F4F6] pb-2.5 text-xs">
                  <span className="font-medium text-[#111827]">
                    Booking Add-ons · Full-Day Slot
                  </span>
                  <span className="shrink-0 font-mono text-[#6B7280]">PKR 125,000</span>
                </div>
                <div className="mt-3 space-y-2 text-xs text-[#4B5563]">
                  <div className="flex items-start justify-between gap-2">
                    <span>Base full-day booking</span>
                    <span className="shrink-0 font-mono text-[#111827]">PKR 110,000</span>
                  </div>
                  <div className="flex items-start justify-between gap-2">
                    <span>BBQ &amp; coal setup (1 unit)</span>
                    <span className="shrink-0 font-mono text-[#111827]">PKR 5,000</span>
                  </div>
                  <div className="flex items-start justify-between gap-2">
                    <span>Generator backup (evening)</span>
                    <span className="shrink-0 font-mono text-[#111827]">PKR 10,000</span>
                  </div>
                </div>
                <div className="mt-4 flex flex-wrap items-center justify-between gap-2 pt-2">
                  <span className="rounded border border-[#E5E7EB] bg-[#F9FAFB] px-2 py-0.5 text-[11px] text-[#4B5563]">
                    Pending -&gt; Confirmed
                  </span>
                  <span className="rounded-md bg-[#16a394] px-3 py-1 text-[11px] font-medium text-white">
                    Save booking
                  </span>
                </div>
              </div>
            </div>

            {/* Right Bento */}
            <div className="p-4 sm:p-8">
              <p className="text-sm text-[#4B5563]">
                <strong className="font-semibold text-[#111827]">
                  All payment modes and exports.
                </strong>{" "}
                Track advances, balances, and refunds across cash, bank, and
                online channels, then export statements.
              </p>
              <div className="mt-5 grid grid-cols-2 gap-2.5 sm:mt-6 sm:grid-cols-4 sm:gap-3">
                {paymentTiles.map(({ icon: Icon, label }) => (
                  <div
                    key={label}
                    className="flex flex-col items-center justify-center gap-1.5 rounded-xl border border-[#E5E7EB] bg-white py-3.5 shadow-sm sm:py-4"
                  >
                    <Icon className="h-5 w-5 text-[#16a394]" />
                    <span className="text-[11px] font-medium text-[#4B5563]">
                      {label}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Bottom 3 Columns */}
          <div className="grid md:grid-cols-3">
            {/* Bottom 1 */}
            <div className="border-b border-dashed border-[#D1D5DB] p-4 sm:p-7 md:border-b-0 md:border-r">
              <p className="text-sm text-[#4B5563]">
                <strong className="font-semibold text-[#111827]">
                  Multi-property workspaces.
                </strong>{" "}
                Switch properties and inspect combined schedules in one view.
              </p>
              <div className="mt-5 space-y-2 rounded-xl border border-[#E5E7EB] bg-white p-3.5 text-xs">
                <div className="flex items-center justify-between">
                  <span className="font-medium text-[#111827]">Palm Grove Farmhouse</span>
                  <span className="rounded bg-[#E6F6F4] px-2 py-0.5 text-[10px] font-medium text-[#0F7A6E]">
                    Active
                  </span>
                </div>
                <div className="flex items-center justify-between text-[#4B5563]">
                  <span>Green Meadows Lawn</span>
                  <span className="rounded bg-[#F3F4F6] px-2 py-0.5 text-[10px]">
                    3 slots
                  </span>
                </div>
                <div className="flex items-center justify-between text-[#4B5563]">
                  <span>Courtyard Retreat</span>
                  <span className="rounded bg-[#F3F4F6] px-2 py-0.5 text-[10px]">
                    Combined view
                  </span>
                </div>
              </div>
            </div>

            {/* Bottom 2 */}
            <div className="border-b border-dashed border-[#D1D5DB] p-4 sm:p-7 md:border-b-0 md:border-r">
              <p className="text-sm text-[#4B5563]">
                <strong className="font-semibold text-[#111827]">
                  Caretaker cash handoff.
                </strong>{" "}
                Record staff-to-owner settlement transfers and clear open balances.
              </p>
              <div className="mt-5 rounded-xl border border-[#E5E7EB] bg-white p-3.5 text-xs">
                <div className="flex items-center justify-between text-[11px] text-[#6B7280]">
                  <span>Monthly Settlement</span>
                  <span className="rounded bg-[#E6F6F4] px-2 py-0.5 font-medium text-[#0F7A6E]">
                    Settled
                  </span>
                </div>
                <p className="mt-2 font-medium text-[#111827]">
                  Caretaker -&gt; Property Owner
                </p>
                <p className="mt-1 font-mono text-sm font-semibold text-[#111827]">
                  PKR 45,000
                </p>
                <p className="mt-1 text-[11px] text-[#6B7280]">
                  Advance cash handed over and logged
                </p>
              </div>
            </div>

            {/* Bottom 3 */}
            <div className="p-4 sm:p-7">
              <p className="text-sm text-[#4B5563]">
                <strong className="font-semibold text-[#111827]">
                  Customer profiles &amp; expenses.
                </strong>{" "}
                Keep repeat guest tags alongside recurring bills and profit reports.
              </p>
              <div className="mt-5 space-y-2 rounded-xl border border-[#E5E7EB] bg-white p-3.5 text-xs">
                <div className="flex items-center justify-between">
                  <span className="font-medium text-[#111827]">Repeat Guest</span>
                  <span className="rounded bg-sky-50 px-2 py-0.5 text-[10px] font-medium text-sky-700">
                    Repeat
                  </span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="font-medium text-[#111827]">Corporate Retreat</span>
                  <span className="rounded bg-amber-50 px-2 py-0.5 text-[10px] font-medium text-amber-700">
                    VIP
                  </span>
                </div>
                <div className="flex items-center justify-between text-[#4B5563]">
                  <span>Utilities &amp; Payroll</span>
                  <span className="font-mono text-[11px] text-[#111827]">Bill attached</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default HeroSectionFour;
