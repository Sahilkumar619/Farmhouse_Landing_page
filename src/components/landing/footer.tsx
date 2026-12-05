import React from "react";

const currentYear = new Date().getFullYear();

const navFooterLinks = [
  { label: "Features", href: "#features" },
  { label: "Workflow", href: "#workflow" },
  { label: "Pricing", href: "#pricing" },
  { label: "FAQ", href: "#faq" },
  { label: "Log in", href: "https://app.venubok.me/auth/login" },
];

const contactFooterLinks = [
  { label: "Email: [ADD CONTACT EMAIL]", href: "mailto:[ADD CONTACT EMAIL]" },
  { label: "Phone: [ADD PHONE NUMBER]", href: "tel:[ADD PHONE NUMBER]" },
];

export function FooterTwo() {
  return (
    <footer id="contact" className="scroll-mt-24 bg-[#F3FAF9]">
      <div className="overflow-hidden rounded-t-3xl bg-white pt-14 text-center sm:pt-20">
        <div className="mx-auto max-w-4xl px-4 sm:px-6">
          <h2 className="text-2xl font-semibold tracking-tight text-[#111827] sm:text-4xl">
            Run next weekend&apos;s bookings out of one ledger
          </h2>
          <p className="mx-auto mt-3 max-w-md text-xs leading-relaxed text-[#4B5563] sm:text-sm">
            Venubok keeps slot bookings, staff cash, expenses, and guest
            invoices organized across farmhouses and event venues.
          </p>

          <div className="mt-6">
            <a
              href="https://app.venubok.me/auth/register"
              className="block w-full rounded-lg bg-[#16a394] px-5 py-2.5 text-center text-xs font-medium text-white transition-colors hover:bg-[#128579] sm:inline-block sm:w-auto"
            >
              Open your ledger
            </a>
          </div>

          <nav className="mt-8 flex flex-wrap items-center justify-center gap-x-5 gap-y-2 text-xs font-medium text-[#111827] sm:mt-10 sm:gap-x-6">
            {navFooterLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                className="py-1 transition-colors hover:text-[#16a394]"
              >
                {link.label}
              </a>
            ))}
          </nav>

          <div className="mt-3 flex flex-col items-center justify-center gap-1 border-t border-[#F3F4F6] pt-3 text-xs text-[#4B5563] sm:flex-row sm:gap-6">
            {contactFooterLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                className="py-0.5 transition-colors hover:text-[#16a394]"
              >
                {link.label}
              </a>
            ))}
          </div>

          <div className="mt-3 flex flex-wrap items-center justify-center gap-x-4 gap-y-1 text-[11px] text-[#6B7280]">
            <a href="[ADD TERMS URL]" className="py-1 hover:text-[#111827]">
              Privacy Policy &amp; Terms
            </a>
            <span>·</span>
            <span>&copy; {currentYear} Venubok</span>
          </div>
        </div>

        {/* Large Subtle Watermark matching Mainline template */}
        <div
          aria-hidden="true"
          className="pointer-events-none mt-8 select-none overflow-hidden leading-none"
        >
          <p className="bg-gradient-to-b from-[#CCEBE7] to-white bg-clip-text text-[20vw] font-semibold tracking-tight text-transparent sm:text-[14rem] md:text-[17rem]">
            venubok
          </p>
        </div>
      </div>
    </footer>
  );
}

export default FooterTwo;
