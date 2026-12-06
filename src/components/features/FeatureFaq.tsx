import React, { useState } from "react";
import { ChevronDownIcon } from "@heroicons/react/24/outline";
import type { FeatureFaqItem } from "../../data/features";

export function FeatureFaq({ items }: { items: FeatureFaqItem[] }) {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <div className="space-y-1.5 border-t border-[#DCECE9] pt-2">
      {items.map((item, idx) => {
        const isOpen = openIndex === idx;
        return (
          <div
            key={item.q}
            className={`transition-colors ${
              isOpen
                ? "my-1.5 rounded-xl border border-[#CBE6E2] bg-white px-4 py-3 shadow-sm"
                : "border-b border-[#DCECE9] px-1 py-2.5 sm:py-3"
            }`}
          >
            <button
              type="button"
              aria-expanded={isOpen}
              aria-controls={`feature-faq-panel-${idx}`}
              onClick={() => setOpenIndex(isOpen ? null : idx)}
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
                id={`feature-faq-panel-${idx}`}
                className="mt-1 border-l-2 border-[#16a394] pb-1.5 pl-3 pr-2 text-xs leading-relaxed text-[#4B5563] sm:pr-4"
              >
                {item.a}
              </p>
            )}
          </div>
        );
      })}
    </div>
  );
}

export default FeatureFaq;
