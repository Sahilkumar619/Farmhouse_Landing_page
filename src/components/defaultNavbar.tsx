import React, { useEffect, useRef, useState } from "react";
import {
  Bars3Icon,
  ChevronDownIcon,
  XMarkIcon,
} from "@heroicons/react/24/outline";
import { FEATURE_PAGES } from "../data/features";
import { SOLUTION_PAGES } from "../data/solutions";

const baseUrl = import.meta.env.BASE_URL;

const navLinks = [
  { label: "Workflow", href: `${baseUrl}#workflow` },
  { label: "Pricing", href: `${baseUrl}#pricing` },
  { label: "FAQ", href: `${baseUrl}#faq` },
  { label: "Contact", href: `${baseUrl}#contact` },
];

export default function DefaultNavbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [featuresOpen, setFeaturesOpen] = useState(false);
  const [solutionsOpen, setSolutionsOpen] = useState(false);
  const [mobileFeaturesOpen, setMobileFeaturesOpen] = useState(false);
  const [mobileSolutionsOpen, setMobileSolutionsOpen] = useState(false);
  const navRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!mobileOpen && !featuresOpen && !solutionsOpen) return;
    const handlePointerDown = (e: MouseEvent | TouchEvent) => {
      if (navRef.current && !navRef.current.contains(e.target as Node)) {
        setMobileOpen(false);
        setFeaturesOpen(false);
        setSolutionsOpen(false);
      }
    };
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setMobileOpen(false);
        setFeaturesOpen(false);
        setSolutionsOpen(false);
      }
    };
    document.addEventListener("mousedown", handlePointerDown);
    document.addEventListener("touchstart", handlePointerDown);
    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.removeEventListener("mousedown", handlePointerDown);
      document.removeEventListener("touchstart", handlePointerDown);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [mobileOpen, featuresOpen, solutionsOpen]);

  return (
    <div ref={navRef} className="fixed left-0 right-0 top-3 z-50 px-3 sm:top-4 sm:px-4">
      <nav
        aria-label="Primary navigation"
        className={`mx-auto max-w-4xl border border-[#E5E7EB] bg-white/95 px-3 py-2 shadow-sm backdrop-blur sm:px-4 md:rounded-full ${
          mobileOpen ? "rounded-2xl" : "rounded-full"
        }`}
      >
        <div className="flex items-center justify-between gap-3 sm:gap-4">
          <a
            href={baseUrl}
            className="flex items-center gap-2 rounded-md pl-1 text-sm font-semibold tracking-tight text-[#111827] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0F7A6E] focus-visible:ring-offset-2 sm:pl-2"
          >
            <img
              src={`${baseUrl}logo-sm.svg`}
              alt="Venubok"
              className="h-6 w-6 rounded-md object-contain"
            />
            <span>venubok</span>
          </a>

          <div className="hidden items-center gap-5 md:flex">
            <div className="relative">
              <button
                type="button"
                aria-expanded={featuresOpen}
                aria-haspopup="menu"
                aria-controls="desktop-features-menu"
                onClick={() => {
                  setFeaturesOpen((prev) => !prev);
                  setSolutionsOpen(false);
                }}
                className="inline-flex items-center gap-1 rounded-md text-xs font-medium text-[#4B5563] transition-colors hover:text-[#111827] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0F7A6E] focus-visible:ring-offset-2"
              >
                <span>Features</span>
                <ChevronDownIcon
                  className={`h-3.5 w-3.5 transition-transform duration-150 ${
                    featuresOpen ? "rotate-180" : ""
                  }`}
                />
              </button>

              {featuresOpen && (
                <div
                  id="desktop-features-menu"
                  role="menu"
                  className="absolute left-0 top-full mt-3 w-[350px] rounded-2xl border border-[#E5E7EB] bg-white p-2 shadow-[0_20px_50px_-15px_rgba(17,24,39,0.14)]"
                >
                  <div className="space-y-0.5">
                    {FEATURE_PAGES.map((page) => (
                      <a
                        key={page.slug}
                        role="menuitem"
                        href={`${baseUrl}features/${page.slug}/`}
                        onClick={() => setFeaturesOpen(false)}
                        className="block rounded-xl px-3 py-2 transition-colors hover:bg-[#F9FAFB] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0F7A6E] focus-visible:ring-offset-2"
                      >
                        <p className="text-xs font-semibold text-[#111827]">
                          {page.shortTitle}
                        </p>
                        <p className="mt-0.5 text-[11px] text-[#6B7280]">
                          {page.navDescription}
                        </p>
                      </a>
                    ))}
                  </div>
                  <div className="mt-1.5 border-t border-[#F3F4F6] pt-1.5">
                    <a
                      role="menuitem"
                      href={`${baseUrl}features/`}
                      onClick={() => setFeaturesOpen(false)}
                      className="flex items-center justify-between rounded-xl px-3 py-2 text-xs font-semibold text-[#0F7A6E] transition-colors hover:bg-[#E6F6F4]/60 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0F7A6E] focus-visible:ring-offset-2"
                    >
                      <span>View all features</span>
                      <span aria-hidden="true">→</span>
                    </a>
                  </div>
                </div>
              )}
            </div>

            <div className="relative">
              <button
                type="button"
                aria-expanded={solutionsOpen}
                aria-haspopup="menu"
                aria-controls="desktop-solutions-menu"
                onClick={() => {
                  setSolutionsOpen((prev) => !prev);
                  setFeaturesOpen(false);
                }}
                className="inline-flex items-center gap-1 rounded-md text-xs font-medium text-[#4B5563] transition-colors hover:text-[#111827] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0F7A6E] focus-visible:ring-offset-2"
              >
                <span>Solutions</span>
                <ChevronDownIcon
                  className={`h-3.5 w-3.5 transition-transform duration-150 ${
                    solutionsOpen ? "rotate-180" : ""
                  }`}
                />
              </button>

              {solutionsOpen && (
                <div
                  id="desktop-solutions-menu"
                  role="menu"
                  className="absolute left-0 top-full mt-3 w-[330px] rounded-2xl border border-[#E5E7EB] bg-white p-2 shadow-[0_20px_50px_-15px_rgba(17,24,39,0.14)]"
                >
                  <div className="space-y-0.5">
                    {SOLUTION_PAGES.map((page) => (
                      <a
                        key={page.slug}
                        role="menuitem"
                        href={`${baseUrl}solutions/${page.slug}/`}
                        onClick={() => setSolutionsOpen(false)}
                        className="block rounded-xl px-3 py-2 transition-colors hover:bg-[#F9FAFB] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0F7A6E] focus-visible:ring-offset-2"
                      >
                        <p className="text-xs font-semibold text-[#111827]">
                          {page.shortTitle}
                        </p>
                        <p className="mt-0.5 text-[11px] text-[#6B7280]">
                          {page.navDescription}
                        </p>
                      </a>
                    ))}
                  </div>
                  <div className="mt-1.5 border-t border-[#F3F4F6] pt-1.5">
                    <a
                      role="menuitem"
                      href={`${baseUrl}solutions/`}
                      onClick={() => setSolutionsOpen(false)}
                      className="flex items-center justify-between rounded-xl px-3 py-2 text-xs font-semibold text-[#0F7A6E] transition-colors hover:bg-[#E6F6F4]/60 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0F7A6E] focus-visible:ring-offset-2"
                    >
                      <span>View all solutions</span>
                      <span aria-hidden="true">→</span>
                    </a>
                  </div>
                </div>
              )}
            </div>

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
              Sign up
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
              <button
                type="button"
                aria-expanded={mobileFeaturesOpen}
                onClick={() => setMobileFeaturesOpen((prev) => !prev)}
                className="flex w-full items-center justify-between rounded-lg px-3 py-2.5 text-left text-sm font-medium text-[#4B5563] hover:bg-[#F9FAFB] hover:text-[#111827] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0F7A6E] focus-visible:ring-offset-2"
              >
                <span>Features</span>
                <ChevronDownIcon
                  className={`h-4 w-4 transition-transform duration-150 ${
                    mobileFeaturesOpen ? "rotate-180" : ""
                  }`}
                />
              </button>

              {mobileFeaturesOpen && (
                <div className="ml-2 space-y-0.5 border-l border-[#E5E7EB] pl-3 pb-1.5">
                  <a
                    href={`${baseUrl}features/`}
                    onClick={() => setMobileOpen(false)}
                    className="block rounded-lg px-2.5 py-2 text-xs font-semibold text-[#0F7A6E] hover:bg-[#F9FAFB]"
                  >
                    All features →
                  </a>
                  {FEATURE_PAGES.map((page) => (
                    <a
                      key={page.slug}
                      href={`${baseUrl}features/${page.slug}/`}
                      onClick={() => setMobileOpen(false)}
                      className="block rounded-lg px-2.5 py-2 text-xs font-medium text-[#4B5563] hover:bg-[#F9FAFB] hover:text-[#111827]"
                    >
                      {page.shortTitle}
                    </a>
                  ))}
                </div>
              )}

              <button
                type="button"
                aria-expanded={mobileSolutionsOpen}
                onClick={() => setMobileSolutionsOpen((prev) => !prev)}
                className="flex w-full items-center justify-between rounded-lg px-3 py-2.5 text-left text-sm font-medium text-[#4B5563] hover:bg-[#F9FAFB] hover:text-[#111827] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0F7A6E] focus-visible:ring-offset-2"
              >
                <span>Solutions</span>
                <ChevronDownIcon
                  className={`h-4 w-4 transition-transform duration-150 ${
                    mobileSolutionsOpen ? "rotate-180" : ""
                  }`}
                />
              </button>

              {mobileSolutionsOpen && (
                <div className="ml-2 space-y-0.5 border-l border-[#E5E7EB] pl-3 pb-1.5">
                  <a
                    href={`${baseUrl}solutions/`}
                    onClick={() => setMobileOpen(false)}
                    className="block rounded-lg px-2.5 py-2 text-xs font-semibold text-[#0F7A6E] hover:bg-[#F9FAFB]"
                  >
                    All solutions →
                  </a>
                  {SOLUTION_PAGES.map((page) => (
                    <a
                      key={page.slug}
                      href={`${baseUrl}solutions/${page.slug}/`}
                      onClick={() => setMobileOpen(false)}
                      className="block rounded-lg px-2.5 py-2 text-xs font-medium text-[#4B5563] hover:bg-[#F9FAFB] hover:text-[#111827]"
                    >
                      {page.shortTitle}
                    </a>
                  ))}
                </div>
              )}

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
                  Sign up
                </a>
              </div>
            </div>
          </div>
        )}
      </nav>
    </div>
  );
}
