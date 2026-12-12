import React, { useState } from "react";
import { ChevronDownIcon } from "@heroicons/react/24/outline";

export const faqGroups = [
  {
    group: "Bookings & Calendar",
    items: [
      {
        q: "How do morning, evening, and full-day slots prevent double bookings?",
        a: "Each booking is assigned to a specific date and time slot (morning, evening, or full day) with built-in conflict checks so overlapping shifts on the same property cannot be double-booked.",
      },
      {
        q: "Can I manage multiple properties or event venues from one login?",
        a: "Yes. Venubok supports lawns, banquet halls, marquees, resorts, and private venues. You can switch between properties inside one workspace and view bookings across venues on a combined calendar.",
      },
      {
        q: "Can I attach extra services like BBQ or generator backup to a booking?",
        a: "Yes. Your property add-on catalog lets you add itemized extras with quantities and unit pricing directly to a booking and its invoice.",
      },
      {
        q: "Can I set weekend surcharges, security deposits, and cancellation refund rules?",
        a: "Yes. Configure weekend surcharge percentages, cleaning fees, security deposits, minimum booking notice, auto-confirm, and cancellation cutoff/refund rules per venue, with full or custom partial refunds reflected directly in your ledger.",
      },
    ],
  },
  {
    group: "Payments & Cash Ledger",
    items: [
      {
        q: "How does caretaker cash tracking and monthly settlement work?",
        a: "Every advance, balance, or refund records the payment mode (cash, bank transfer, or online) and which team member collected it, then tracks staff-to-owner settlement transfers to close the month.",
      },
      {
        q: "Can we track property expenses and export monthly statements?",
        a: "Yes. Log operational expenses with categories, bill uploads, and recurring schedules, view slot occupancy rates, revenue by time slot, expense category breakdowns, and 6-month profit trends, and export monthly ledger statements to CSV or PDF.",
      },
    ],
  },
  {
    group: "Invoices, Staff & Inventory",
    items: [
      {
        q: "What invoice templates and sharing options are supported?",
        a: "Venubok includes Classic, Modern, Minimal, and Bold templates plus custom layout controls and property terms presets. Every invoice can be downloaded as a PDF or shared via a public guest link.",
      },
      {
        q: "Can I assign staff to bookings, track payroll, and manage property inventory?",
        a: "Yes. Maintain a roster of caretakers, cooks, drivers, and cleaners with fixed, daily, or per-booking pay rates, assign them to individual bookings with task notes, track monthly payouts in Reports, and monitor venue inventory quantities, purchase costs, and item conditions (Good, Damaged, Lost, Under Repair).",
      },
      {
        q: "Can I control what staff or caretakers can view and edit?",
        a: "Yes. Assign staff members to specific properties and configure custom workspace roles and permissions, with actions recorded in the activity log plus an in-app notification center and daily automated morning booking reminders.",
      },
    ],
  },
];

function toFaqSlug(group: string, idx: number): string {
  const slug = group
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");
  return `${slug}-${idx}`;
}

export function FaqSection() {
  const [openKey, setOpenKey] = useState<string | null>("bookings-calendar-0");

  return (
    <section id="faq" className="scroll-mt-24 bg-[#F3FAF9] py-16 sm:py-20 lg:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="grid gap-8 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-5">
            <h2 className="text-2xl font-semibold tracking-tight text-[#111827] sm:text-4xl">
              Got Questions?
            </h2>
            <p className="mt-3 text-sm text-[#4B5563]">
              If you can&apos;t find what you&apos;re looking for,{" "}
              <a
                href="mailto:support@venubok.me"
                className="rounded-sm text-[#0F7A6E] underline underline-offset-4 hover:text-[#0C645A] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0F7A6E] focus-visible:ring-offset-2 focus-visible:ring-offset-[#F3FAF9]"
              >
                get in touch
              </a>
              .
            </p>
          </div>

          <div className="space-y-8 sm:space-y-10 lg:col-span-7">
            {faqGroups.map((section) => (
              <div key={section.group}>
                <h3 className="mb-3 text-xs font-medium text-[#6B7280]">
                  {section.group}
                </h3>
                <div className="space-y-1 border-t border-[#DCECE9] pt-1">
                  {section.items.map((item, idx) => {
                    const key = toFaqSlug(section.group, idx);
                    const isOpen = openKey === key;
                    return (
                      <div
                        key={key}
                        className={`transition-colors ${
                          isOpen
                            ? "my-1.5 rounded-xl border border-[#CBE6E2] bg-white px-3.5 py-2.5 shadow-sm sm:px-4"
                            : "border-b border-[#DCECE9] px-1 py-2.5 sm:py-3"
                        }`}
                      >
                        <button
                          type="button"
                          aria-expanded={isOpen}
                          aria-controls={`faq-panel-${key}`}
                          onClick={() => setOpenKey(isOpen ? null : key)}
                          className="flex min-h-[44px] w-full items-center justify-between gap-4 rounded-lg py-1 text-left text-sm font-medium text-[#111827] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0F7A6E] focus-visible:ring-offset-2"
                        >
                          <span>{item.q}</span>
                          <ChevronDownIcon
                            className={`h-4 w-4 shrink-0 text-[#16a394] transition-transform duration-150 ${
                              isOpen ? "rotate-180" : ""
                            }`}
                          />
                        </button>
                        {isOpen && (
                          <p
                            id={`faq-panel-${key}`}
                            className="mt-1 border-l-2 border-[#16a394] pl-3 pb-1.5 pr-2 text-xs leading-relaxed text-[#4B5563] sm:pr-4"
                          >
                            {item.a}
                          </p>
                        )}
                      </div>
                    );
                  })}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

export default FaqSection;
