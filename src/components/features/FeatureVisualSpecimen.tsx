import React, { useState } from "react";
import {
  BellAlertIcon,
  CheckBadgeIcon,
  ExclamationTriangleIcon,
  LockClosedIcon,
} from "@heroicons/react/24/outline";
import type { FeatureSlug } from "../../data/features";

function BookingCalendarSpecimen() {
  const [slot, setSlot] = useState<"all" | "morning" | "evening" | "full_day">(
    "all"
  );

  const rows = [
    {
      code: "BK-1042",
      date: "Sat, 14 Nov",
      slotKey: "morning" as const,
      slotLabel: "Morning slot",
      guest: "Sanaullah Khan · 65 guests",
      addons: "BBQ setup",
      status: "Confirmed",
      statusClass: "bg-[#E6F6F4] text-[#0F7A6E]",
    },
    {
      code: "BK-1043",
      date: "Sat, 14 Nov",
      slotKey: "evening" as const,
      slotLabel: "Evening slot",
      guest: "Hamza Tariq · 110 guests",
      addons: "Generator backup · Floodlights",
      status: "Pending",
      statusClass: "bg-[#FEF3C7] text-[#92400E]",
    },
    {
      code: "BK-1044",
      date: "Sun, 15 Nov",
      slotKey: "full_day" as const,
      slotLabel: "Full-day stay",
      guest: "Zainab & Co. · 140 guests",
      addons: "BBQ setup · Generator backup",
      status: "Confirmed",
      statusClass: "bg-[#E6F6F4] text-[#0F7A6E]",
    },
  ];

  const visible =
    slot === "all" ? rows : rows.filter((row) => row.slotKey === slot);

  return (
    <div className="p-4 sm:p-6">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#E5E7EB] pb-4">
        <div>
          <p className="text-xs font-semibold text-[#111827]">
            Palm Grove Gardens · Combined Calendar
          </p>
          <p className="mt-0.5 text-[11px] text-[#6B7280]">
            Real-time shift availability &amp; catalog add-ons
          </p>
        </div>

        <div
          role="tablist"
          aria-label="Filter specimen bookings by slot"
          className="inline-flex flex-wrap gap-1 rounded-lg border border-[#E5E7EB] bg-[#F9FAFB] p-1"
        >
          {(
            [
              ["all", "All slots"],
              ["morning", "Morning"],
              ["evening", "Evening"],
              ["full_day", "Full-day"],
            ] as const
          ).map(([key, label]) => (
            <button
              key={key}
              type="button"
              role="tab"
              aria-selected={slot === key}
              onClick={() => setSlot(key)}
              className={`rounded-md px-2.5 py-1 text-[11px] font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0F7A6E] focus-visible:ring-offset-2 ${
                slot === key
                  ? "bg-[#0F7A6E] text-white"
                  : "text-[#4B5563] hover:text-[#111827]"
              }`}
            >
              {label}
            </button>
          ))}
        </div>
      </div>

      <div className="mt-4 grid gap-4 lg:grid-cols-12">
        <div className="space-y-2.5 lg:col-span-8">
          {visible.map((row) => (
            <div
              key={row.code}
              className="flex flex-col justify-between gap-2 rounded-xl border border-[#E5E7EB] bg-[#F9FAFB] p-3.5 sm:flex-row sm:items-center"
            >
              <div>
                <div className="flex items-center gap-2 text-[11px] text-[#6B7280]">
                  <span className="font-mono tabular-nums font-medium text-[#111827]">
                    {row.code}
                  </span>
                  <span>·</span>
                  <span>{row.date}</span>
                  <span>·</span>
                  <span className="font-medium text-[#0F7A6E]">
                    {row.slotLabel}
                  </span>
                </div>
                <p className="mt-1 text-xs font-semibold text-[#111827]">
                  {row.guest}
                </p>
                <p className="mt-0.5 text-[11px] text-[#6B7280]">
                  Add-ons: {row.addons}
                </p>
              </div>
              <span
                className={`inline-flex w-fit shrink-0 rounded-full px-2.5 py-0.5 text-[11px] font-semibold ${row.statusClass}`}
              >
                {row.status}
              </span>
            </div>
          ))}
        </div>

        <div className="flex flex-col justify-between gap-3 rounded-xl bg-[#11241E] p-4 text-white lg:col-span-4">
          <div>
            <p className="text-[11px] font-semibold text-[#5EEAD4]">
              Conflict engine active
            </p>
            <p className="mt-1.5 text-sm font-semibold leading-snug">
              Sat, 14 Nov · Full-day blocked
            </p>
            <p className="mt-1 text-xs leading-relaxed text-[#D1D5DB]">
              Morning and Evening slots already have active reservations on
              this property.
            </p>
          </div>
          <div className="flex items-center gap-2 rounded-lg border border-[#F59E0B]/30 bg-[#451A03]/60 px-3 py-2 text-[11px] text-[#FCD34D]">
            <ExclamationTriangleIcon className="h-4 w-4 shrink-0 text-[#FBBF24]" />
            <span>Evening already booked</span>
          </div>
        </div>
      </div>
    </div>
  );
}

function PricingPoliciesSpecimen() {
  const [refundPct, setRefundPct] = useState<100 | 75 | 50 | 25>(50);
  const advancePaid = 40000;
  const refundAmount = Math.round((advancePaid * refundPct) / 100);
  const retainedAmount = advancePaid - refundAmount;

  return (
    <div className="grid gap-5 p-4 sm:p-6 md:grid-cols-12">
      <div className="space-y-3 md:col-span-6">
        <div className="flex items-center justify-between">
          <p className="text-xs font-semibold text-[#111827]">
            Property pricing &amp; booking rules
          </p>
          <span className="rounded-full bg-[#E6F6F4] px-2.5 py-0.5 text-[11px] font-semibold text-[#0F7A6E]">
            Auto-confirm on
          </span>
        </div>

        <div className="space-y-2 rounded-xl border border-[#E5E7EB] bg-[#F9FAFB] p-3.5 text-xs">
          {[
            ["Full-day base rate", "PKR 110,000"],
            ["Weekend surcharge", "+15%"],
            ["Cleaning fee", "PKR 8,000"],
            ["Security deposit", "PKR 20,000"],
            ["Minimum notice", "24 hours"],
            ["Cancellation cutoff", "7 days before event"],
          ].map(([label, val]) => (
            <div
              key={label}
              className="flex items-center justify-between gap-2 border-b border-[#E5E7EB] pb-2 last:border-b-0 last:pb-0"
            >
              <span className="text-[#4B5563]">{label}</span>
              <span className="font-mono tabular-nums font-semibold text-[#111827]">
                {val}
              </span>
            </div>
          ))}
        </div>
      </div>

      <div className="flex flex-col justify-between rounded-xl border border-[#E5E7EB] bg-[#F9FAFB] p-4 md:col-span-6">
        <div>
          <p className="text-xs font-semibold text-[#111827]">
            Interactive cancellation &amp; refund preview
          </p>
          <p className="mt-0.5 text-[11px] text-[#6B7280]">
            Select a preset refund rule on PKR 40,000 advance collected
          </p>

          <div className="mt-3 grid grid-cols-4 gap-1.5">
            {([100, 75, 50, 25] as const).map((pct) => (
              <button
                key={pct}
                type="button"
                onClick={() => setRefundPct(pct)}
                className={`rounded-lg border px-2 py-1.5 text-[11px] font-semibold tabular-nums transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0F7A6E] focus-visible:ring-offset-2 ${
                  refundPct === pct
                    ? "border-[#0F7A6E] bg-[#0F7A6E] text-white"
                    : "border-[#E5E7EB] bg-white text-[#4B5563] hover:text-[#111827]"
                }`}
              >
                {pct === 100 ? "Full" : `${pct}%`}
              </button>
            ))}
          </div>
        </div>

        <div className="mt-4 space-y-2 rounded-xl border border-[#E5E7EB] bg-white p-3.5 text-xs">
          <div className="flex items-center justify-between">
            <span className="text-[#4B5563]">Refunded to guest</span>
            <span className="font-mono tabular-nums font-semibold text-[#0F7A6E]">
              PKR {refundAmount.toLocaleString("en-US")}
            </span>
          </div>
          <div className="flex items-center justify-between">
            <span className="text-[#4B5563]">Retained in booking ledger</span>
            <span className="font-mono tabular-nums font-semibold text-[#111827]">
              PKR {retainedAmount.toLocaleString("en-US")}
            </span>
          </div>
          <p className="border-t border-[#E5E7EB] pt-2 text-[11px] text-[#6B7280]">
            Automatically adjusts caretaker held cash &amp; customer total spend.
          </p>
        </div>
      </div>
    </div>
  );
}

function CashLedgerSpecimen() {
  return (
    <div className="p-4 sm:p-6">
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
        {[
          ["Total collections", "PKR 420,000"],
          ["Total expenses", "PKR 68,500"],
          ["Net balance", "PKR 351,500"],
          ["Settled to owner", "PKR 150,000"],
        ].map(([label, val]) => (
          <div
            key={label}
            className="rounded-xl border border-[#E5E7EB] bg-[#F9FAFB] p-3.5"
          >
            <p className="text-[11px] text-[#6B7280]">{label}</p>
            <p className="mt-1 font-mono tabular-nums text-sm font-semibold text-[#111827] sm:text-base">
              {val}
            </p>
          </div>
        ))}
      </div>

      <div className="mt-4 grid gap-4 md:grid-cols-12">
        <div className="space-y-2 rounded-xl border border-[#E5E7EB] bg-white p-4 md:col-span-7">
          <p className="text-xs font-semibold text-[#111827]">
            Split collections &amp; recurring expenses
          </p>
          <div className="space-y-2 text-xs">
            <div className="flex items-center justify-between border-b border-[#F3F4F6] pb-2">
              <div>
                <p className="font-medium text-[#111827]">
                  Advance · Cash (Caretaker)
                </p>
                <p className="text-[11px] text-[#6B7280]">BK-1042 · Sat Morning</p>
              </div>
              <span className="font-mono tabular-nums font-semibold text-[#0F7A6E]">
                +PKR 45,000
              </span>
            </div>
            <div className="flex items-center justify-between border-b border-[#F3F4F6] pb-2">
              <div>
                <p className="font-medium text-[#111827]">
                  Balance · Bank transfer (Owner)
                </p>
                <p className="text-[11px] text-[#6B7280]">BK-1044 · Sun Full-day</p>
              </div>
              <span className="font-mono tabular-nums font-semibold text-[#0F7A6E]">
                +PKR 80,000
              </span>
            </div>
            <div className="flex items-center justify-between">
              <div>
                <p className="font-medium text-[#111827]">
                  Generator diesel · Receipt attached
                </p>
                <p className="text-[11px] text-[#6B7280]">
                  Utilities · Recurring monthly
                </p>
              </div>
              <span className="font-mono tabular-nums font-semibold text-[#4B5563]">
                -PKR 14,500
              </span>
            </div>
          </div>
        </div>

        <div className="flex flex-col justify-between gap-3 rounded-xl bg-[#0F7A6E] p-4 text-white md:col-span-5">
          <div>
            <p className="text-[11px] font-semibold text-[#CCFBF1]">
              Monthly settlement
            </p>
            <p className="mt-1 text-base font-semibold">
              Close caretaker cash without spreadsheets
            </p>
            <p className="mt-1 text-xs leading-relaxed text-[#E6F6F4]">
              Export statement snapshots to CSV or PDF after reconciliation.
            </p>
          </div>
          <div className="flex items-center justify-between rounded-lg bg-[#11241E] px-3.5 py-2.5 text-xs">
            <span className="font-medium">Caretaker → Owner</span>
            <span className="font-mono tabular-nums font-semibold text-[#5EEAD4]">
              Settled
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}

function GuestInvoicesSpecimen() {
  const [template, setTemplate] = useState<
    "Classic" | "Modern" | "Minimal" | "Bold"
  >("Classic");

  const headerStyles: Record<typeof template, string> = {
    Classic: "border-b border-[#E5E7EB] bg-white text-[#111827]",
    Modern: "border-b border-[#0F7A6E]/20 bg-[#E6F6F4] text-[#111827]",
    Minimal: "border-b border-dashed border-[#D1D5DB] bg-[#F9FAFB] text-[#111827]",
    Bold: "bg-[#11241E] text-white",
  };

  return (
    <div className="p-4 sm:p-6">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#E5E7EB] pb-4">
        <div>
          <p className="text-xs font-semibold text-[#111827]">
            Preview guest invoice template
          </p>
          <p className="mt-0.5 text-[11px] text-[#6B7280]">
            Switch between all 4 templates available in Venubok
          </p>
        </div>

        <div
          role="tablist"
          aria-label="Invoice templates"
          className="inline-flex flex-wrap gap-1 rounded-lg border border-[#E5E7EB] bg-[#F9FAFB] p-1"
        >
          {(["Classic", "Modern", "Minimal", "Bold"] as const).map((t) => (
            <button
              key={t}
              type="button"
              role="tab"
              aria-selected={template === t}
              onClick={() => setTemplate(t)}
              className={`rounded-md px-3 py-1 text-[11px] font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0F7A6E] focus-visible:ring-offset-2 ${
                template === t
                  ? "bg-[#0F7A6E] text-white"
                  : "text-[#4B5563] hover:text-[#111827]"
              }`}
            >
              {t}
            </button>
          ))}
        </div>
      </div>

      <div className="mx-auto mt-5 max-w-2xl overflow-hidden rounded-xl border border-[#E5E7EB] bg-white shadow-sm">
        <div
          className={`flex flex-wrap items-start justify-between gap-3 p-4 sm:p-5 ${headerStyles[template]}`}
        >
          <div>
            <p className="text-sm font-semibold">Palm Grove Gardens</p>
            <p
              className={`mt-0.5 text-[11px] ${
                template === "Bold" ? "text-[#D1D5DB]" : "text-[#6B7280]"
              }`}
            >
              {template} layout · Public guest invoice
            </p>
          </div>
          <div className="sm:text-right">
            <span
              className={`inline-block rounded-full px-2.5 py-0.5 text-[11px] font-semibold ${
                template === "Bold"
                  ? "bg-[#5EEAD4]/20 text-[#5EEAD4]"
                  : "bg-[#E6F6F4] text-[#0F7A6E]"
              }`}
            >
              Partial · Balance tracked
            </span>
            <p className="mt-1 font-mono tabular-nums text-xs font-semibold">
              INV-2026-0148
            </p>
          </div>
        </div>

        <div className="space-y-2 p-4 text-xs sm:p-5">
          <div className="flex items-center justify-between text-[#4B5563]">
            <span>Full-day venue booking</span>
            <span className="font-mono tabular-nums text-[#111827]">
              PKR 110,000
            </span>
          </div>
          <div className="flex items-center justify-between text-[#4B5563]">
            <span>Add-ons (BBQ &amp; generator backup)</span>
            <span className="font-mono tabular-nums text-[#111827]">
              PKR 15,000
            </span>
          </div>
          <div className="flex items-center justify-between border-t border-[#E5E7EB] pt-2 text-[#4B5563]">
            <span>Advance collected</span>
            <span className="font-mono tabular-nums text-[#0F7A6E]">
              -PKR 45,000
            </span>
          </div>
          <div className="flex items-center justify-between font-semibold text-[#111827]">
            <span>Balance due</span>
            <span className="font-mono tabular-nums">PKR 80,000</span>
          </div>
          <div className="mt-3 flex flex-wrap items-center justify-between gap-2 border-t border-[#F3F4F6] pt-3 text-[11px] text-[#6B7280]">
            <span>Venue terms &amp; security deposit notes included</span>
            <span className="inline-flex items-center gap-1 rounded-full bg-[#11241E] px-3 py-1 font-semibold text-white">
              <LockClosedIcon className="h-3 w-3 text-[#5EEAD4]" />
              Shareable link &amp; PDF
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}

function StaffInventorySpecimen() {
  return (
    <div className="grid gap-4 p-4 sm:p-6 md:grid-cols-12">
      <div className="rounded-xl border border-[#E5E7EB] bg-[#F9FAFB] p-4 md:col-span-6">
        <div className="flex items-center justify-between gap-2">
          <p className="text-xs font-semibold text-[#111827]">
            Operational staff &amp; monthly payouts
          </p>
          <span className="text-[11px] text-[#6B7280]">Nov cycle</span>
        </div>

        <div className="mt-3 space-y-2 text-xs">
          {[
            {
              name: "Bilal Ahmed · Caretaker",
              meta: "Per booking · 6 events assigned",
              amount: "PKR 18,000",
              status: "Paid",
              paid: true,
            },
            {
              name: "Aslam Raza · Cook",
              meta: "Daily rate · Sat evening BBQ",
              amount: "PKR 12,000",
              status: "Pending",
              paid: false,
            },
            {
              name: "Imran Ali · Cleaner",
              meta: "Fixed monthly · Post-event turn",
              amount: "PKR 22,000",
              status: "Paid",
              paid: true,
            },
          ].map((staff) => (
            <div
              key={staff.name}
              className="flex items-center justify-between gap-3 rounded-lg border border-[#E5E7EB] bg-white p-3"
            >
              <div className="min-w-0">
                <p className="truncate font-medium text-[#111827]">
                  {staff.name}
                </p>
                <p className="mt-0.5 text-[11px] text-[#6B7280]">{staff.meta}</p>
              </div>
              <div className="shrink-0 text-right">
                <p className="font-mono tabular-nums font-semibold text-[#111827]">
                  {staff.amount}
                </p>
                <span
                  className={`mt-1 inline-block rounded-full px-2 py-0.5 text-[11px] font-semibold ${
                    staff.paid
                      ? "bg-[#E6F6F4] text-[#0F7A6E]"
                      : "bg-[#FEF3C7] text-[#92400E]"
                  }`}
                >
                  {staff.status}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="rounded-xl border border-[#E5E7EB] bg-[#F9FAFB] p-4 md:col-span-6">
        <div className="flex items-center justify-between gap-2">
          <p className="text-xs font-semibold text-[#111827]">
            Property inventory &amp; asset status
          </p>
          <span className="text-[11px] text-[#6B7280]">Palm Grove Gardens</span>
        </div>

        <div className="mt-3 space-y-2 text-xs">
          {[
            {
              item: "25kVA Backup Generator",
              detail: "2 units · Cost PKR 480,000",
              status: "Good",
              badge: "bg-[#E6F6F4] text-[#0F7A6E]",
            },
            {
              item: "Banquet Chiavari Chairs",
              detail: "120 units · Main lawn",
              status: "Good",
              badge: "bg-[#E6F6F4] text-[#0F7A6E]",
            },
            {
              item: "Outdoor LED Floodlights",
              detail: "6 units · 1 ballast check",
              status: "Under repair",
              badge: "bg-[#FEF3C7] text-[#92400E]",
            },
          ].map((asset) => (
            <div
              key={asset.item}
              className="flex items-center justify-between gap-3 rounded-lg border border-[#E5E7EB] bg-white p-3"
            >
              <div className="min-w-0">
                <p className="truncate font-medium text-[#111827]">
                  {asset.item}
                </p>
                <p className="mt-0.5 font-mono tabular-nums text-[11px] text-[#6B7280]">
                  {asset.detail}
                </p>
              </div>
              <span
                className={`shrink-0 rounded-full px-2.5 py-0.5 text-[11px] font-semibold ${asset.badge}`}
              >
                {asset.status}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

function WhatsappAnalyticsSpecimen() {
  return (
    <div className="grid gap-4 p-4 sm:p-6 md:grid-cols-12">
      <div className="rounded-xl border border-[#E5E7EB] bg-[#F9FAFB] p-4 md:col-span-7">
        <div className="flex items-center justify-between">
          <p className="text-xs font-semibold text-[#111827]">
            Monthly occupancy &amp; slot performance
          </p>
          <span className="font-mono tabular-nums text-xs font-semibold text-[#0F7A6E]">
            78% · 23/30 days
          </span>
        </div>

        <div className="mt-3 space-y-2.5 text-xs">
          {[
            { label: "Full-day bookings", share: "54%", width: "w-[54%]" },
            { label: "Evening slots", share: "31%", width: "w-[31%]" },
            { label: "Morning slots", share: "15%", width: "w-[15%]" },
          ].map((slot) => (
            <div key={slot.label}>
              <div className="flex items-center justify-between text-[11px]">
                <span className="text-[#4B5563]">{slot.label}</span>
                <span className="font-mono tabular-nums font-semibold text-[#111827]">
                  {slot.share}
                </span>
              </div>
              <div className="mt-1 h-2 w-full overflow-hidden rounded-full bg-[#E5E7EB]">
                <div className={`h-full rounded-full bg-[#0F7A6E] ${slot.width}`} />
              </div>
            </div>
          ))}
        </div>

        <div className="mt-4 flex flex-wrap items-center justify-between gap-2 rounded-lg border border-[#E5E7EB] bg-white px-3 py-2.5 text-[11px]">
          <span className="text-[#4B5563]">6-month profit trend</span>
          <span className="font-mono tabular-nums font-semibold text-[#111827]">
            Best: Oct (+24% margin)
          </span>
        </div>
      </div>

      <div className="flex flex-col justify-between gap-3 rounded-xl bg-[#11241E] p-4 text-white md:col-span-5">
        <div>
          <div className="flex items-center justify-between text-[11px] text-[#5EEAD4]">
            <span className="font-semibold">WhatsApp &amp; Bell alerts</span>
            <CheckBadgeIcon className="h-4 w-4" />
          </div>
          <div className="mt-3 flex flex-col gap-2">
            <div className="self-start rounded-xl rounded-bl-sm bg-[#F9FAFB] px-3 py-2 text-[11px] text-[#111827]">
              Auto-message: Booking BK-1042 confirmed for Saturday Morning.
            </div>
            <div className="self-end rounded-xl rounded-br-sm bg-[#0F7A6E] px-3 py-1.5 text-[11px] font-semibold text-white">
              Received, thanks!
            </div>
          </div>
        </div>

        <div className="flex items-center gap-2.5 rounded-lg border border-white/15 bg-white/[0.06] px-3 py-2.5 text-[11px]">
          <BellAlertIcon className="h-4 w-4 shrink-0 text-[#5EEAD4]" />
          <div>
            <p className="font-semibold text-white">Daily morning reminder</p>
            <p className="text-[#D1D5DB]">
              8:00 AM PKT · In-app bell &amp; web push
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

export function FeatureVisualSpecimen({ slug }: { slug: FeatureSlug }) {
  return (
    <div className="overflow-hidden rounded-2xl border border-[#E5E7EB] bg-white shadow-[0_20px_60px_-20px_rgba(17,24,39,0.10)]">
      <div className="flex items-center justify-between border-b border-[#E5E7EB] bg-[#F9FAFB] px-4 py-2.5 text-[11px] text-[#6B7280] sm:px-6">
        <div className="flex items-center gap-2 font-medium text-[#111827]">
          <span className="h-2 w-2 rounded-full bg-[#16a394]" />
          <span>Venubok Workspace Specimen</span>
        </div>
        <span className="font-mono">app.venubok.me</span>
      </div>

      {slug === "booking-calendar" && <BookingCalendarSpecimen />}
      {slug === "pricing-and-policies" && <PricingPoliciesSpecimen />}
      {slug === "cash-ledger-and-expenses" && <CashLedgerSpecimen />}
      {slug === "guest-invoices" && <GuestInvoicesSpecimen />}
      {slug === "staff-payroll-and-inventory" && <StaffInventorySpecimen />}
      {slug === "whatsapp-analytics-and-alerts" && (
        <WhatsappAnalyticsSpecimen />
      )}
    </div>
  );
}

export default FeatureVisualSpecimen;
