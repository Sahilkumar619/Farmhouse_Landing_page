import React, { useEffect, useRef } from "react";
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
  { label: "Multi-property workspaces" },
  { label: "Profit & revenue reports" },
  { label: "Expense tracking", dark: true },
  { label: "Bill & receipt uploads" },
  { label: "Recurring expenses" },
  { label: "Map pinning", dark: true },
  { label: "Combined venue calendar" },
];

const ROW_TWO_PILLS: MarqueePill[] = [
  { label: "Team roles & permissions" },
  { label: "Staff invitations" },
  { label: "Activity log", dark: true },
  { label: "Device sessions" },
  { label: "Install as an app" },
  { label: "Push notifications", dark: true },
  { label: "Multi-currency" },
  { label: "Customer profiles & tags", dark: true },
  { label: "CSV & PDF exports" },
];

function PillGroup({
  pills,
  hidden = false,
  groupRef,
}: {
  pills: MarqueePill[];
  hidden?: boolean;
  groupRef?: React.RefObject<HTMLDivElement>;
}) {
  return (
    <div
      ref={groupRef}
      aria-hidden={hidden}
      className="flex shrink-0 items-center gap-2.5 pr-2.5 sm:gap-3 sm:pr-3"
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
  speedPxPerSec,
  pausedRef,
}: {
  pills: MarqueePill[];
  direction: "left" | "right";
  speedPxPerSec: number;
  pausedRef: React.MutableRefObject<boolean>;
}) {
  const trackRef = useRef<HTMLDivElement>(null);
  const firstGroupRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    let frameId = 0;
    let lastTime = performance.now();
    let progress = 0;

    const tick = (now: number) => {
      const dt = Math.min((now - lastTime) / 1000, 0.05);
      lastTime = now;

      const track = trackRef.current;
      const firstGroup = firstGroupRef.current;

      if (track && firstGroup) {
        const halfWidth = firstGroup.offsetWidth;
        if (halfWidth > 0) {
          if (!pausedRef.current) {
            progress = (progress + speedPxPerSec * dt) % halfWidth;
          }
          const x = direction === "left" ? -progress : -(halfWidth - progress);
          track.style.transform = `translate3d(${x.toFixed(2)}px, 0, 0)`;
        }
      }

      frameId = window.requestAnimationFrame(tick);
    };

    frameId = window.requestAnimationFrame(tick);
    return () => window.cancelAnimationFrame(frameId);
  }, [direction, speedPxPerSec, pausedRef]);

  return (
    <div className="relative flex overflow-hidden py-1">
      <div ref={trackRef} className="flex w-max items-center will-change-transform">
        <PillGroup pills={pills} groupRef={firstGroupRef} />
        <PillGroup pills={pills} hidden />
      </div>
    </div>
  );
}

export function HeroSectionFour() {
  const marqueePausedRef = useRef(false);

  return (
    <section
      id="workflow"
      className="scroll-mt-24 bg-white py-14 sm:py-20 lg:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        {/* Top Heading Row */}
        <div className="grid gap-4 md:grid-cols-12 md:items-end md:gap-8">
          <div className="md:col-span-7">
            <h2 className="text-[28px] font-bold leading-[1.12] tracking-tight text-[#111827] sm:text-4xl lg:text-[42px]">
              The four things that run your venue.
            </h2>
          </div>
          <div className="md:col-span-5">
            <p className="text-sm leading-relaxed text-[#4B5563] sm:text-[15px]">
              Bookings, money, invoices and guest messages, built around how
              farmhouses, lawns, and event venues actually work.
            </p>
          </div>
        </div>

        {/* 4-Card Asymmetric Bento Grid */}
        <div className="mt-8 grid grid-cols-1 gap-4 sm:mt-10 sm:gap-5 md:grid-cols-12">
          {/* Card 01: Bookings */}
          <div className="flex flex-col justify-between gap-6 rounded-3xl bg-[#11241E] p-6 text-white sm:p-8 md:col-span-7 lg:flex-row lg:items-center">
            <div className="max-w-xs">
              <p className="text-[11px] font-semibold tracking-wide text-[#5EEAD4]">
                01 · Bookings
              </p>
              <h3 className="mt-2.5 text-xl font-bold leading-snug tracking-tight text-white sm:text-2xl">
                No more double bookings
              </h3>
              <p className="mt-2.5 text-xs leading-relaxed text-[#D1D5DB] sm:text-sm">
                Morning, evening and full-day slots in month, week or day view. A
                taken slot is blocked automatically.
              </p>
            </div>

            <div className="w-full shrink-0 space-y-2.5 lg:w-[270px]">
              <div className="hidden items-center justify-between rounded-xl border border-white/10 bg-white/[0.06] px-3.5 py-2.5 text-xs sm:flex">
                <span className="font-medium text-[#E5E7EB]">Morning</span>
                <span className="font-semibold text-[#5EEAD4]">Confirmed</span>
              </div>
              <div className="hidden items-center justify-between rounded-xl border border-white/10 bg-white/[0.06] px-3.5 py-2.5 text-xs sm:flex">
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
          <div className="flex flex-col justify-between gap-6 rounded-3xl bg-[#16a394] p-6 text-white sm:p-8 md:col-span-5">
            <div>
              <p className="text-[11px] font-semibold tracking-wide text-[#CCFBF1]">
                02 · Money
              </p>
              <h3 className="mt-2.5 text-xl font-bold leading-snug tracking-tight text-white sm:text-2xl">
                Know where every rupee is
              </h3>
              <p className="mt-2.5 text-xs leading-relaxed text-[#E6F6F4] sm:text-sm">
                Advance, balance and refund by cash, bank or online, with who
                collected it.
              </p>
            </div>

            <div className="flex items-center justify-between rounded-xl bg-[#11241E] px-4 py-3 text-xs shadow-sm">
              <span className="font-semibold text-white">
                Caretaker -&gt; Owner
              </span>
              <span className="font-semibold text-[#5EEAD4]">Settled</span>
            </div>
          </div>

          {/* Card 03: Invoices */}
          <div className="flex flex-col justify-between gap-6 rounded-3xl border border-[#E5E7EB] bg-white p-6 text-[#111827] shadow-[0_1px_3px_rgba(17,24,39,0.04)] sm:flex-row sm:items-center sm:p-8 md:col-span-6">
            <div className="max-w-xs">
              <p className="text-[11px] font-semibold tracking-wide text-[#0F7A6E]">
                03 · Invoices
              </p>
              <h3 className="mt-2.5 text-xl font-bold leading-snug tracking-tight text-[#111827] sm:text-2xl">
                Invoices guests open on their phone
              </h3>
              <p className="mt-2.5 text-xs leading-relaxed text-[#4B5563] sm:text-sm">
                Your logo and venue terms, as a PDF or a shareable link.
              </p>
            </div>

            <div className="hidden w-[210px] shrink-0 rounded-2xl border border-[#E5E7EB] bg-[#F8FAFC] p-3.5 sm:block">
              <p className="font-mono text-[10px] font-semibold tracking-wider text-[#6B7280]">
                [YOUR LOGO]
              </p>
              <div className="mt-2.5 space-y-1.5">
                <div className="h-1.5 w-full rounded-full bg-[#E5E7EB]" />
                <div className="h-1.5 w-3/4 rounded-full bg-[#E5E7EB]" />
                <div className="h-1.5 w-4/5 rounded-full bg-[#E5E7EB]" />
              </div>
              <div className="mt-4 inline-flex w-full items-center justify-center gap-1.5 rounded-full bg-[#11241E] px-3 py-1.5 text-[11px] font-semibold text-white">
                <LockClosedIcon className="h-3 w-3 text-[#5EEAD4]" />
                <span>Share link</span>
              </div>
            </div>
          </div>

          {/* Card 04: WhatsApp */}
          <div className="flex flex-col justify-between gap-6 rounded-3xl bg-[#11241E] p-6 text-white sm:flex-row sm:items-center sm:p-8 md:col-span-6">
            <div className="max-w-xs">
              <p className="text-[11px] font-semibold tracking-wide text-[#5EEAD4]">
                04 · WhatsApp
              </p>
              <h3 className="mt-2.5 text-xl font-bold leading-snug tracking-tight text-white sm:text-2xl">
                Message guests where they already are
              </h3>
              <p className="mt-2.5 text-xs leading-relaxed text-[#D1D5DB] sm:text-sm">
                Send from any booking. Automated guest messages on Pro and
                Business.
              </p>
            </div>

            <div className="hidden w-[225px] shrink-0 flex-col gap-2 sm:flex">
              <div className="self-start rounded-2xl rounded-bl-sm bg-[#F8FAFC] px-3.5 py-2.5 text-[11px] leading-relaxed text-[#111827] shadow-sm">
                Your booking for Saturday evening is confirmed.
              </div>
              <div className="self-end rounded-2xl rounded-br-sm bg-[#16a394] px-3.5 py-1.5 text-[11px] font-semibold text-white shadow-sm">
                Thank you!
              </div>
            </div>
          </div>
        </div>

        {/* Moving Feature Pills Marquee */}
        <div className="mt-10 sm:mt-12">
          <div className="mb-3 px-0.5">
            <p className="text-[11px] font-semibold uppercase tracking-[0.12em] text-[#6B7280]">
              <span className="sm:hidden">And everything else</span>
              <span className="hidden sm:inline">And everything else you need</span>
            </p>
          </div>

          <div
            className="relative space-y-2.5 overflow-hidden"
            onMouseEnter={() => {
              marqueePausedRef.current = true;
            }}
            onMouseLeave={() => {
              marqueePausedRef.current = false;
            }}
            onTouchStart={() => {
              marqueePausedRef.current = true;
            }}
            onTouchEnd={() => {
              marqueePausedRef.current = false;
            }}
          >
            {/* Left & right soft edge fades */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-y-0 left-0 z-10 w-8 bg-gradient-to-r from-white to-transparent sm:w-20"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-y-0 right-0 z-10 w-8 bg-gradient-to-l from-white to-transparent sm:w-20"
            />

            <MarqueeRow
              pills={ROW_ONE_PILLS}
              direction="left"
              speedPxPerSec={42}
              pausedRef={marqueePausedRef}
            />
            <MarqueeRow
              pills={ROW_TWO_PILLS}
              direction="right"
              speedPxPerSec={36}
              pausedRef={marqueePausedRef}
            />
          </div>
        </div>
      </div>
    </section>
  );
}

export default HeroSectionFour;
