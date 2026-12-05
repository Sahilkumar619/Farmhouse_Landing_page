import React, { useEffect, useRef, useState } from "react";
import { Bars3Icon, XMarkIcon } from "@heroicons/react/24/outline";

const navLinks = [
  { label: "Features", href: "#features" },
  { label: "Workflow", href: "#workflow" },
  { label: "Pricing", href: "#pricing" },
  { label: "FAQ", href: "#faq" },
  { label: "Contact", href: "#contact" },
];

export default function DefaultNavbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const navRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!mobileOpen) return;
    const handlePointerDown = (e: MouseEvent | TouchEvent) => {
      if (navRef.current && !navRef.current.contains(e.target as Node)) {
        setMobileOpen(false);
      }
    };
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMobileOpen(false);
    };
    document.addEventListener("mousedown", handlePointerDown);
    document.addEventListener("touchstart", handlePointerDown);
    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.removeEventListener("mousedown", handlePointerDown);
      document.removeEventListener("touchstart", handlePointerDown);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [mobileOpen]);

  return (
    <div ref={navRef} className="fixed left-0 right-0 top-3 z-50 px-3 sm:top-4 sm:px-4">
      <nav
        aria-label="Primary navigation"
        className={`mx-auto max-w-4xl border border-[#E5E7EB] bg-white/95 px-3 py-2 shadow-sm backdrop-blur sm:px-4 md:rounded-full ${mobileOpen ? "rounded-2xl" : "rounded-full"
          }`}
      >
        <div className="flex items-center justify-between gap-3 sm:gap-4">
          <a
            href={import.meta.env.BASE_URL}
            className="flex items-center gap-2 rounded-md pl-1 text-sm font-semibold tracking-tight text-[#111827] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0F7A6E] focus-visible:ring-offset-2 sm:pl-2"
          >
            <img
              src={`${import.meta.env.BASE_URL}logo-sm.svg`}
              alt="Venubok"
              className="h-6 w-6 rounded-md object-contain"
            />
            <span>venubok</span>
          </a>

          <div className="hidden items-center gap-6 md:flex">
            {navLinks.map((item) => (
              <a
                key={item.label}
                href={item.href}
                className="inline-flex items-center gap-1 rounded-md text-xs font-medium text-[#4B5563] transition-colors hover:text-[#111827] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0F7A6E] focus-visible:ring-offset-2"
              >
                <span>{item.label}</span>
              </a>
            ))}
          </div>

          <div className="hidden items-center gap-2 md:flex">
            <a
              href="https://app.venubok.me/auth/login"
              className="rounded-lg px-2.5 py-1.5 text-xs font-medium text-[#4B5563] transition-colors hover:text-[#111827] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0F7A6E] focus-visible:ring-offset-2"
            >
              Log in
            </a>
            <a
              href="https://app.venubok.me/auth/register"
              className="rounded-lg bg-[#0F7A6E] px-3.5 py-1.5 text-xs font-medium text-white transition-[background-color,transform] hover:bg-[#0C645A] active:scale-[0.99] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0F7A6E] focus-visible:ring-offset-2"
            >
              Open your ledger
            </a>
          </div>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-controls="mobile-nav-menu"
            className="inline-flex h-10 w-10 items-center justify-center rounded-full text-[#4B5563] hover:bg-[#F9FAFB] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0F7A6E] focus-visible:ring-offset-2 md:hidden"
            aria-label="Toggle navigation"
          >
            {mobileOpen ? (
              <XMarkIcon className="h-5 w-5" />
            ) : (
              <Bars3Icon className="h-5 w-5" />
            )}
          </button>
        </div>

        {mobileOpen && (
          <div id="mobile-nav-menu" className="mt-2 border-t border-[#E5E7EB] px-1 pb-2 pt-3 md:hidden">
            <div className="flex flex-col gap-1">
              {navLinks.map((item) => (
                <a
                  key={item.label}
                  href={item.href}
                  onClick={() => setMobileOpen(false)}
                  className="rounded-lg px-3 py-2.5 text-sm font-medium text-[#4B5563] hover:bg-[#F9FAFB] hover:text-[#111827] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0F7A6E] focus-visible:ring-offset-2"
                >
                  {item.label}
                </a>
              ))}
              <div className="mt-2 flex flex-col gap-2 sm:flex-row">
                <a
                  href="https://app.venubok.me/auth/login"
                  className="flex-1 rounded-lg border border-[#E5E7EB] bg-white px-3 py-2.5 text-center text-xs font-medium text-[#111827] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0F7A6E] focus-visible:ring-offset-2"
                >
                  Log in
                </a>
                <a
                  href="https://app.venubok.me/auth/register"
                  className="flex-1 rounded-lg bg-[#0F7A6E] px-3 py-2.5 text-center text-xs font-medium text-white transition-[background-color,transform] hover:bg-[#0C645A] active:scale-[0.99] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0F7A6E] focus-visible:ring-offset-2"
                >
                  Open your ledger
                </a>
              </div>
            </div>
          </div>
        )}
      </nav>
    </div>
  );
}
