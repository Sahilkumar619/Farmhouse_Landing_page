import React from "react";
import { FEATURE_PAGES } from "../../data/features";
import { SOLUTION_PAGES } from "../../data/solutions";

const currentYear = new Date().getFullYear();
const baseUrl = import.meta.env.BASE_URL;

const navFooterLinks = [
  { label: "Features", href: `${baseUrl}features/` },
  { label: "Solutions", href: `${baseUrl}solutions/` },
  { label: "Workflow", href: `${baseUrl}#workflow` },
  { label: "Pricing", href: `${baseUrl}#pricing` },
  { label: "FAQ", href: `${baseUrl}#faq` },
  { label: "Log in", href: "https://app.venubok.me/auth/login" },
];

const contactFooterLinks = [
  { label: "support@venubok.me", href: "mailto:support@venubok.me" },
];

export function FooterSection() {
  return (
    <footer id="contact" className="scroll-mt-24 bg-[#F3FAF9]">
      <div className="overflow-hidden rounded-t-3xl bg-white pt-14 text-center sm:pt-20">
        <div className="mx-auto max-w-4xl px-4 sm:px-6">
          <h2 className="text-2xl font-semibold tracking-tight text-[#111827] sm:text-4xl">
            Run next weekend&apos;s bookings out of one ledger
          </h2>
          <p className="mx-auto mt-3 max-w-md text-xs leading-relaxed text-[#4B5563] sm:text-sm">
            Venubok keeps slot bookings, staff cash, expenses, and guest
            invoices organized across all your venues and properties.
          </p>

          <div className="mt-6">
            <a
              href="https://app.venubok.me/auth/register"
              className="block w-full rounded-lg bg-[#0F7A6E] px-5 py-2.5 text-center text-xs font-medium text-white transition-[background-color,transform] hover:bg-[#0C645A] active:scale-[0.99] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0F7A6E] focus-visible:ring-offset-2 sm:inline-block sm:w-auto"
            >
              Sign up
            </a>
          </div>

          <nav aria-label="Footer navigation" className="mt-8 flex flex-wrap items-center justify-center gap-x-5 gap-y-2 text-xs font-medium text-[#111827] sm:mt-10 sm:gap-x-6">
            {navFooterLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                className="rounded-sm py-1 transition-colors hover:text-[#0F7A6E] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0F7A6E] focus-visible:ring-offset-2"
              >
                {link.label}
              </a>
            ))}
          </nav>

          <nav
            aria-label="Feature pages"
            className="mt-3 flex flex-wrap items-center justify-center gap-x-4 gap-y-1.5 text-[11px] text-[#6B7280]"
          >
            {FEATURE_PAGES.map((feature) => (
              <a
                key={feature.slug}
                href={`${baseUrl}features/${feature.slug}/`}
                className="rounded-sm py-0.5 transition-colors hover:text-[#0F7A6E] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0F7A6E] focus-visible:ring-offset-2"
              >
                {feature.shortTitle}
              </a>
            ))}
          </nav>

          <nav
            aria-label="Solution pages"
            className="mt-2 flex flex-wrap items-center justify-center gap-x-4 gap-y-1.5 text-[11px] text-[#6B7280]"
          >
            {SOLUTION_PAGES.map((solution) => (
              <a
                key={solution.slug}
                href={`${baseUrl}solutions/${solution.slug}/`}
                className="rounded-sm py-0.5 transition-colors hover:text-[#0F7A6E] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0F7A6E] focus-visible:ring-offset-2"
              >
                {solution.shortTitle}
              </a>
            ))}
          </nav>

          <div className="mt-3 flex flex-col items-center justify-center gap-1 border-t border-[#F3F4F6] pt-3 text-xs text-[#4B5563] sm:flex-row sm:gap-6">
            {contactFooterLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                className="rounded-sm py-0.5 transition-colors hover:text-[#0F7A6E] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0F7A6E] focus-visible:ring-offset-2"
              >
                {link.label}
              </a>
            ))}
          </div>

          <div className="mt-3 flex flex-wrap items-center justify-center gap-x-4 gap-y-1 text-[11px] text-[#6B7280]">
            <a href={`${baseUrl}legal`} className="rounded-sm py-1 hover:text-[#111827] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0F7A6E] focus-visible:ring-offset-2">
              Privacy Policy &amp; Terms
            </a>
            <span>·</span>
            <span>&copy; {currentYear} Venubok</span>
          </div>
        </div>

        {/* Quiet flat wordmark */}
        <div
          aria-hidden="true"
          className="pointer-events-none mt-10 select-none overflow-hidden pb-2 leading-none"
        >
          <svg
            aria-hidden="true"
            focusable="false"
            viewBox="0 0 800 130"
            className="mx-auto block h-auto w-full max-w-[640px] fill-[#E6F4F2]"
          >
            <text
              x="50%"
              y="105"
              textAnchor="middle"
              fontFamily="Inter, system-ui, sans-serif"
              fontWeight="600"
              fontSize="128"
              letterSpacing="-3"
            >
              venubok
            </text>
          </svg>
        </div>
      </div>
    </footer>
  );
}

export default FooterSection;
