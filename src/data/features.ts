export type FeatureSlug =
  | "booking-calendar"
  | "pricing-and-policies"
  | "cash-ledger-and-expenses"
  | "guest-invoices"
  | "staff-payroll-and-inventory"
  | "whatsapp-analytics-and-alerts";

export interface FeatureDeepDive {
  eyebrow: string;
  heading: string;
  body: string;
  bullets: string[];
}

export interface FeatureFaqItem {
  q: string;
  a: string;
}

export interface FeaturePageData {
  slug: FeatureSlug;
  shortTitle: string;
  navDescription: string;
  categoryTag: string;
  metaTitle: string;
  metaDescription: string;
  heroHeadline: string;
  heroSubheadline: string;
  availabilityLabel: string;
  planBadges: Array<"Starter" | "Pro" | "Business">;
  deepDives: FeatureDeepDive[];
  beforeItems: string[];
  afterItems: string[];
  faqs: FeatureFaqItem[];
  relatedSlugs: FeatureSlug[];
}

export const FEATURE_PAGES: FeaturePageData[] = [
  {
    slug: "booking-calendar",
    shortTitle: "Booking Calendar & Add-ons",
    navDescription: "Slots, conflict checks, add-ons, multi-property view",
    categoryTag: "01 · Bookings & Calendar",
    metaTitle: "Slot-Based Booking Calendar & Add-ons | Venubok",
    metaDescription:
      "Manage morning, evening, and full-day venue slots across month, week, and day views with double-booking checks, itemized add-ons, and a combined multi-property calendar.",
    heroHeadline: "Eliminate double bookings across every shift and venue",
    heroSubheadline:
      "Schedule morning, evening, and full-day stays across lawns, banquet halls, and event spaces, with automatic overlap blocking, itemized add-ons, and a combined multi-property calendar.",
    availabilityLabel: "Core scheduling in Starter · Combined calendar in Pro & Business",
    planBadges: ["Starter", "Pro", "Business"],
    deepDives: [
      {
        eyebrow: "Shift-aware calendar",
        heading: "Morning, evening, and full-day slots",
        body: "Switch seamlessly between month, week, and day views built for half-day and full-day venue shifts instead of generic hotel nights.",
        bullets: [
          "Instant visual status for Confirmed, Pending, Completed, and Cancelled stays",
          "Filter bookings by Morning, Evening, or Full-day slot with one click",
          "Track guest counts and check-in / check-out timings per booking",
        ],
      },
      {
        eyebrow: "Zero conflicts",
        heading: "Automatic double-booking protection",
        body: "Venubok checks overlapping shifts on the same property before a booking is saved, blocking full-day stays when an evening shift is taken and vice versa.",
        bullets: [
          "Full-day bookings block Morning and Evening on the same date",
          "Clear conflict warnings prevent accidental overlaps from staff members",
          "Safe status transitions preserve your availability history",
        ],
      },
      {
        eyebrow: "Property catalog",
        heading: "Itemized add-ons with locked historical rates",
        body: "Attach BBQ setups, generator backup, stage lighting, or pool heating directly from your venue catalog with quantities and unit pricing.",
        bullets: [
          "Each booking snapshots unit prices at the time of booking",
          "Updating catalog rates later never alters past booking totals",
          "Deactivate seasonal add-ons for new bookings while keeping old invoices intact",
        ],
      },
      {
        eyebrow: "Multi-property",
        heading: "Combined calendar & repeat guest CRM",
        body: "Run one lawn or switch between up to 10 venues in a single workspace while spotting VIP and repeat guests at a glance.",
        bullets: [
          "Global bookings calendar merges availability across properties (Pro & Business)",
          "Customer profiles with VIP, Repeat, and Regular tags plus stay history",
          "Workspace-scoped phone validation prevents duplicate customer records",
        ],
      },
    ],
    beforeItems: [
      "Checking two paper registers and WhatsApp chats before quoting an evening slot",
      "Risking overlapping full-day and half-day bookings between owner and caretaker",
      "Re-typing add-on charges separately when creating an invoice",
    ],
    afterItems: [
      "Live month, week, and day calendar showing exact slot status across properties",
      "Automatic conflict check prevents double-booked shifts before confirmation",
      "Catalog add-ons flow cleanly into booking totals and guest invoices",
    ],
    faqs: [
      {
        q: "How does Venubok prevent double bookings between half-day and full-day stays?",
        a: "Before creating or updating a booking, Venubok checks existing non-cancelled bookings on the same date and property. A Full-day booking conflicts with Morning or Evening on that date, and vice versa.",
      },
      {
        q: "What happens to old bookings if I change an add-on's price later?",
        a: "Existing bookings lock the historical unit price of attached add-ons at booking time, so updating catalog pricing only applies to future bookings.",
      },
      {
        q: "Which plans include the combined multi-property calendar?",
        a: "Starter covers 1 property, while Pro (up to 3 properties) and Business (up to 10 properties) unlock the combined calendar view across all properties in your workspace.",
      },
    ],
    relatedSlugs: [
      "pricing-and-policies",
      "cash-ledger-and-expenses",
      "guest-invoices",
    ],
  },
  {
    slug: "pricing-and-policies",
    shortTitle: "Pricing Rules & Cancellation Policies",
    navDescription: "Weekend surcharges, deposits, notice rules & refunds",
    categoryTag: "02 · Pricing & Policies",
    metaTitle: "Venue Pricing Rules & Cancellation Policies | Venubok",
    metaDescription:
      "Configure weekend surcharge percentages, cleaning fees, security deposits, minimum notice hours, auto-confirm, and cancellation cutoff refunds per property.",
    heroHeadline: "Automate weekend rates, deposits, and fair refund rules",
    heroSubheadline:
      "Define weekend surcharges, cleaning fees, security deposits, minimum booking notice, and cancellation cutoff rules once per property, with full or custom partial refunds synced straight to your ledger.",
    availabilityLabel: "Included across Starter, Pro & Business",
    planBadges: ["Starter", "Pro", "Business"],
    deepDives: [
      {
        eyebrow: "Dynamic rate rules",
        heading: "Weekend surcharges & property fees",
        body: "Stop manually recalculating peak-day rates on calculators. Configure base full-day and half-day rates alongside weekend rules per property.",
        bullets: [
          "Configurable weekend surcharge percentage for high-demand Friday–Sunday dates",
          "Automatic cleaning fee and security deposit configuration per venue",
          "Currency settings tailored for PKR and international multi-currency teams",
        ],
      },
      {
        eyebrow: "Booking guardrails",
        heading: "Minimum notice & auto-confirm controls",
        body: "Control how late staff can take last-minute reservations and whether new bookings start as Pending or Confirmed.",
        bullets: [
          "Set minimum notice hours before check-in time per property",
          "Toggle auto-confirm bookings on or off depending on your approval workflow",
          "Track guest capacity limits alongside property details",
        ],
      },
      {
        eyebrow: "Cancellation engine",
        heading: "Cutoff days & preset refund rules",
        body: "Keep guest terms consistent by setting your property's cancellation policy, cutoff days, and default refund percentage.",
        bullets: [
          "Set flexible cancellation cutoff windows and refund percentages per venue",
          "Record mandatory cancellation reasons and timestamps for audit clarity",
          "Cancelled bookings free the date slot automatically while preserving history",
        ],
      },
      {
        eyebrow: "Ledger-synced refunds",
        heading: "Full or custom partial refunds",
        body: "When an event cancels, process a full refund or pick 25%, 50%, 75%, or a custom PKR amount, automatically synced with booking balances and staff cash.",
        bullets: [
          "One-click Full refund or quick-fill partial percentages (25%, 50%, 75%)",
          "Custom manual refund amounts validated against advances collected",
          "Refund entries update both customer lifetime spend and caretaker held cash",
        ],
      },
    ],
    beforeItems: [
      "Staff quoting weekday pricing on Saturday nights by mistake",
      "Inconsistent verbal promises about deposit deductions and cancellation refunds",
      "Forgetting to deduct refunded advances from monthly caretaker cash totals",
    ],
    afterItems: [
      "Per-property surcharges, cleaning fees, and security deposits baked into quotes",
      "Documented cancellation cutoff rules and timestamped cancel reasons",
      "Every full or partial refund adjusts booking status, customer spend, and ledger cash",
    ],
    faqs: [
      {
        q: "Can each property in my workspace have different pricing and deposit rules?",
        a: "Yes. Full-day rate, half-day rate, weekend surcharge percentage, cleaning fee, security deposit, and cancellation policy settings are stored independently for each property.",
      },
      {
        q: "How do partial refunds work when a guest cancels a booking?",
        a: "In the cancellation modal you can issue a full refund of the advance collected, pick a preset percentage (25%, 50%, 75%), or enter a custom refund amount, and Venubok records the refund transaction automatically.",
      },
      {
        q: "What happens to a cancelled booking's slot and customer history?",
        a: "The calendar frees the date slot for new bookings immediately, while the cancelled booking record, reason, and financial audit trail remain visible for reference.",
      },
    ],
    relatedSlugs: [
      "booking-calendar",
      "cash-ledger-and-expenses",
      "guest-invoices",
    ],
  },
  {
    slug: "cash-ledger-and-expenses",
    shortTitle: "Cash Ledger, Expenses & Settlements",
    navDescription: "Split payments, caretaker settlements, bills & exports",
    categoryTag: "03 · Money & Ledger",
    metaTitle: "Split-Payment Ledger, Caretaker Settlements & Expenses | Venubok",
    metaDescription:
      "Track cash, bank, and online advances, attribute every payment to the collector, log expenses with receipt uploads and recurring bills, and close monthly staff settlements.",
    heroHeadline: "Account for every rupee between bookings, bills, and staff",
    heroSubheadline:
      "Track advance and balance payments across cash, bank transfer, or online modes with collector attribution, log property expenses with receipts, and close monthly caretaker-to-owner settlements cleanly.",
    availabilityLabel: "Payments & expenses in Starter · Staff ledger, recurring bills & exports in Pro & Business",
    planBadges: ["Starter", "Pro", "Business"],
    deepDives: [
      {
        eyebrow: "Split payments",
        heading: "Advance, balance, and refund tracking",
        body: "Record partial deposits (bayana), remaining arrival balances, and refunds across cash, bank transfer, cheque, or online channels.",
        bullets: [
          "Booking payment status updates automatically: Unpaid → Partial → Paid",
          "Multi-payment timeline shows exact date, method, and amount per entry",
          "Deleting or voiding bookings keeps customer totals and balances accurate",
        ],
      },
      {
        eyebrow: "Collector attribution",
        heading: "Know who holds what cash",
        body: "Every payment records which team member (owner, manager, or caretaker) actually received the funds so nothing disappears between handoffs.",
        bullets: [
          "Clear net held-cash balances broken down per collector",
          "Separates direct owner bank transfers from on-site caretaker cash collections",
          "Eliminates end-of-month guesswork across multiple properties",
        ],
      },
      {
        eyebrow: "Monthly reconciliation",
        heading: "Staff-to-owner settlement ledger",
        body: "Record caretaker-to-owner cash transfers and close the month with a verified audit trail (plus reversible unsettle controls if an entry needs correction).",
        bullets: [
          "Dedicated settlement history showing settled vs. outstanding staff balances",
          "Reconcile individual collectors without editing raw booking receipts",
          "Role-guarded ledger access on Pro and Business plans",
        ],
      },
      {
        eyebrow: "Expense control",
        heading: "Categories, receipt uploads & recurring bills",
        body: "Log diesel, maintenance, cleaning, and utility expenses under custom categories, attach bill photos up to 5 MB, and automate recurring monthly bills.",
        bullets: [
          "Custom workspace expense categories with case-insensitive duplicate protection",
          "Upload bill and receipt photos straight to each expense entry",
          "Schedule daily, weekly, or monthly recurring expenses plus CSV & PDF exports",
        ],
      },
    ],
    beforeItems: [
      "Cash advances handed to caretakers written on loose notebooks or voice notes",
      "Missing fuel or generator repair receipts at month-end reconciliation",
      "Hours spent adding up columns in Excel to see real net profit",
    ],
    afterItems: [
      "Every payment tied to its collector, mode, and booking ID",
      "Expenses categorized with uploaded receipt proofs and recurring automation",
      "One monthly ledger showing collections, expenses, and caretaker settlements",
    ],
    faqs: [
      {
        q: "How does collector attribution work for cash vs. bank transfers?",
        a: "When logging a payment, staff choose both the payment mode (Cash, Bank, Online, Cheque) and the team member who collected it. Cash held by staff appears in their settlement balance until transferred to the owner.",
      },
      {
        q: "Can we attach bill images and set up recurring utility or maintenance expenses?",
        a: "Yes. On Pro and Business plans you can upload receipt files alongside expenses and configure recurring daily, weekly, or monthly expenses.",
      },
      {
        q: "Can I export monthly financial records for my accountant?",
        a: "Yes. Reports and ledger views support CSV and PDF exports covering collections, expenses, and staff settlements.",
      },
    ],
    relatedSlugs: [
      "staff-payroll-and-inventory",
      "whatsapp-analytics-and-alerts",
      "guest-invoices",
    ],
  },
  {
    slug: "guest-invoices",
    shortTitle: "Branded Guest Invoices",
    navDescription: "4 templates, custom terms, PDF download & share links",
    categoryTag: "04 · Branded Invoices",
    metaTitle: "Branded Guest Invoices & Shareable Links | Venubok",
    metaDescription:
      "Generate branded venue invoices with Classic, Modern, Minimal, and Bold templates, custom blocks, property terms presets, PDF downloads, and phone-friendly public guest links.",
    heroHeadline: "Send branded guest invoices that look clear on any phone",
    heroSubheadline:
      "Pick from four built-in invoice layouts, customize headers and venue rules, and share a live guest link or downloadable PDF right from any booking.",
    availabilityLabel: "Standard PDF in Starter · Custom themes & branding in Pro & Business",
    planBadges: ["Starter", "Pro", "Business"],
    deepDives: [
      {
        eyebrow: "4 ready-made themes",
        heading: "Classic, Modern, Minimal, and Bold",
        body: "Switch visual layouts in seconds without fighting Word templates. Each layout is designed cleanly for event venues, lawns, and banquet bookings.",
        bullets: [
          "Instant preview before sending to guests",
          "Pro & Business unlock custom theme selection and layout block controls",
          "Starter includes clean Standard PDF generation out of the box",
        ],
      },
      {
        eyebrow: "Your venue identity",
        heading: "Logo, contact block, and venue terms",
        body: "Embed your property logo, address, check-in rules, security deposit notes, and cancellation policy presets consistently on every bill.",
        bullets: [
          "Configure custom layout blocks and property terms per venue",
          "Automatic invoice numbering (e.g., INV-2026-0148) tied to booking records",
          "Displays itemized slot fees, add-ons, advances paid, and remaining balance",
        ],
      },
      {
        eyebrow: "Public guest links",
        heading: "Mobile-friendly link guests open instantly",
        body: "Stop compressing blurry screenshots in WhatsApp. Share a unique, read-only invoice URL that renders cleanly on desktop or mobile.",
        bullets: [
          "Guest view stays synced with updated payments and add-on line items",
          "Guests can review breakdown and download their PDF copy from the public link",
          "Share URL straight over WhatsApp or email in one tap",
        ],
      },
      {
        eyebrow: "Pixel-sharp PDFs",
        heading: "One-click server-rendered PDF export",
        body: "Download crisp A4-ready PDFs for guests who need printed receipts, corporate event approvals, or your internal filing.",
        bullets: [
          "Clear line-item math with tabular totals and no rounding errors",
          "Shows Draft, Sent, Paid, and Overdue invoice states",
          "Consistent layout between web preview and downloaded PDF",
        ],
      },
    ],
    beforeItems: [
      "Manually editing old Word or Canva files and exporting wrong balances",
      "Re-sending updated screenshots whenever a guest adds generator backup or pays a second installment",
      "Missing house rules and cancellation terms on informal receipts",
    ],
    afterItems: [
      "Auto-populated invoices pulling slot rates, add-ons, and split payments",
      "4 polished templates with your logo and venue terms baked in",
      "Shareable phone-friendly guest link plus instant PDF download",
    ],
    faqs: [
      {
        q: "Which invoice templates are included?",
        a: "Venubok offers Classic, Modern, Minimal, and Bold templates plus custom layout block controls and property terms presets on Pro and Business plans. Starter includes the Standard PDF invoice.",
      },
      {
        q: "If a guest makes a partial payment later, does the shareable invoice link update?",
        a: "Yes. Public guest invoice links reflect the current invoice record and payment status (`Paid`, `Partial`, `Overdue`) alongside downloadable PDF access.",
      },
      {
        q: "Can different properties use different logos and venue rules?",
        a: "Yes. Each workspace property stores its own branding, logo, and invoice template/terms configuration.",
      },
    ],
    relatedSlugs: [
      "booking-calendar",
      "pricing-and-policies",
      "cash-ledger-and-expenses",
    ],
  },
  {
    slug: "staff-payroll-and-inventory",
    shortTitle: "Staff Payroll & Property Inventory",
    navDescription: "Booking crew assignments, salary tracking & asset conditions",
    categoryTag: "05 · Crew & Inventory",
    metaTitle: "Operational Staff Payroll, Booking Assignments & Inventory | Venubok",
    metaDescription:
      "Manage caretakers, cooks, drivers, and cleaners with Fixed, Daily, or Per-Booking salaries, assign staff to bookings, track monthly payouts, and monitor property inventory conditions.",
    heroHeadline: "Coordinate event crews, staff payroll, and venue assets",
    heroSubheadline:
      "Separate from your app login users, manage your on-ground venue crew with Fixed, Daily, or Per-Booking pay, assign staff to individual events, and keep tabs on generators, chairs, and equipment.",
    availabilityLabel: "Crew & inventory in Starter · Monthly payroll reports, roles & activity log in Pro & Business",
    planBadges: ["Starter", "Pro", "Business"],
    deepDives: [
      {
        eyebrow: "Operational crew roster",
        heading: "Caretakers, cooks, drivers, and cleaners",
        body: "Track non-login venue staff in a dedicated directory with phone numbers, CNIC details, join dates, active/inactive states, and compensation structures.",
        bullets: [
          "Supports Caretaker, Cook, Driver, and Cleaner operational roles",
          "Configure Fixed monthly, Daily, or Per-booking salary rates per person",
          "Link a staff profile to a Venubok user login when appropriate",
        ],
      },
      {
        eyebrow: "Per-booking assignments",
        heading: "Assign staff and task notes to every event",
        body: "Attach specific staff members to upcoming bookings with task instructions and live progress tracking so everyone knows their shift duties.",
        bullets: [
          "Assign multiple crew members per booking with custom task notes",
          "Track execution status cleanly: Assigned → In progress → Done",
          "Automatically feeds per-booking payout counts for monthly payroll",
        ],
      },
      {
        eyebrow: "Monthly staff payouts",
        heading: "Staff payment summary & status tracking",
        body: "Inside Reports, review each team member's assigned booking count, calculated monthly salary due, and toggle payout status between Pending and Paid.",
        bullets: [
          "Calculates amounts based on salary type (Fixed, Daily, Per booking)",
          "Track Pending vs. Paid monthly staff payroll without external spreadsheets",
          "Paired with workspace Roles, Permissions, and Activity Logs on Pro & Business",
        ],
      },
      {
        eyebrow: "Asset tracking",
        heading: "Property inventory quantities & conditions",
        body: "Log venue assets (backup generators, seating, tents, lighting, and kitchen gear) alongside quantities, purchase dates, costs, and live condition.",
        bullets: [
          "Track condition statuses: Good, Damaged, Lost, and Under repair",
          "Record purchase date, unit count, and purchase cost for asset accountability",
          "Catch damaged or missing gear early before weekend bookings arrive",
        ],
      },
    ],
    beforeItems: [
      "Counting per-event caretaker or cook wages manually from WhatsApp chat logs",
      "No clear record of which staff member was assigned to Friday evening setup",
      "Discovering broken chairs or generator faults only hours before guests arrive",
    ],
    afterItems: [
      "Dedicated staff directory with Fixed, Daily, and Per-booking pay rules",
      "Per-booking crew assignments with task notes and Pending / Paid tracking",
      "Complete inventory log tracking asset quantities, purchase costs, and conditions",
    ],
    faqs: [
      {
        q: "How is the operational Staff roster different from Workspace Users?",
        a: "Workspace Users are team accounts that log in to Venubok (limited to 2, 6, or 25 seats by plan). Operational Staff are your on-site venue crew (caretakers, cooks, drivers, and cleaners) who can be assigned to bookings and tracked for Fixed, Daily, or Per-booking payroll even if they never log in.",
      },
      {
        q: "What salary structures are supported for venue staff?",
        a: "Venubok supports Fixed salaries, Daily rates, and Per-booking rates based on assigned events, with monthly payout totals and Pending/Paid toggles in Reports.",
      },
      {
        q: "What inventory details can I store per property?",
        a: "You can store item name, quantity, unit, condition (`Good`, `Damaged`, `Lost`, `Under repair`), purchase date, purchase cost, and maintenance notes.",
      },
    ],
    relatedSlugs: [
      "cash-ledger-and-expenses",
      "whatsapp-analytics-and-alerts",
      "booking-calendar",
    ],
  },
  {
    slug: "whatsapp-analytics-and-alerts",
    shortTitle: "WhatsApp, Analytics & Daily Reminders",
    navDescription: "Automated WhatsApp, occupancy, 6-month trends & alerts",
    categoryTag: "06 · Growth & Alerts",
    metaTitle: "Automated WhatsApp, Occupancy Analytics & Daily Reminders | Venubok",
    metaDescription:
      "Send automated WhatsApp booking messages, monitor monthly occupancy, slot revenue, expense breakdowns, and 6-month profit trends, plus get in-app notifications and daily 8:00 AM reminders.",
    heroHeadline: "Turn booking data into profit insight and timely reminders",
    heroSubheadline:
      "Keep guests informed on WhatsApp, measure monthly slot occupancy and 6-month profit trends in Reports, and start each day with in-app bell alerts, push notifications, and 8:00 AM booking reminders.",
    availabilityLabel: "Manual WhatsApp & alerts in Starter · Automated WhatsApp & Analytics in Pro & Business",
    planBadges: ["Starter", "Pro", "Business"],
    deepDives: [
      {
        eyebrow: "WhatsApp messaging",
        heading: "Manual wa.me & automated guest messages",
        body: "Follow up on pending bookings, send confirmations, and remind guests of remaining balances where they already check their phone.",
        bullets: [
          "One-tap wa.me guest messaging included on Starter, Pro, and Business",
          "Automated WhatsApp guest messages unlocked on Pro and Business",
          "Log notification delivery history (`Pending`, `Sent`, `Delivered`, `Failed`) per booking",
        ],
      },
      {
        eyebrow: "Slot & occupancy analytics",
        heading: "Occupancy rate & Morning vs. Evening revenue",
        body: "See how many days in the month your venue was booked and compare revenue across Morning, Evening, and Full-day slots.",
        bullets: [
          "Monthly occupancy percentage calculated from booked days vs. days in month",
          "Revenue breakdown and booking count split by Morning, Evening, and Full-day",
          "Current month vs. previous month revenue pacing and profit margin KPIs",
        ],
      },
      {
        eyebrow: "6-month financial trends",
        heading: "Profit trends & expense category breakdown",
        body: "Spot your strongest and slowest months automatically alongside visual category breakdowns showing where operational cash goes.",
        bullets: [
          "6-month Revenue, Expense, and Net Profit trend spotlighting Best and Worst month",
          "Expense breakdown by category with percentage share of total spend",
          "Integrated monthly Staff Payment Summary inside the same Reports screen",
        ],
      },
      {
        eyebrow: "Notifications & reminders",
        heading: "In-app notification center, push & 8:00 AM cron",
        body: "Never walk into a shift unprepared: team members get instant in-app bell notifications, optional browser/PWA push alerts, and automated morning reminders.",
        bullets: [
          "In-app notification bell with read/unread state and deep links to bookings",
          "Web push notifications & installable PWA support across desktop and mobile",
          "Automated daily morning reminder check running at 8:00 AM PKT",
        ],
      },
    ],
    beforeItems: [
      "Forgetting to confirm tomorrow's morning setup until late at night",
      "Guessing whether Morning or Full-day bookings actually drive more profit",
      "Chasing staff over phone calls to confirm payment or booking updates",
    ],
    afterItems: [
      "Automated WhatsApp guest updates and daily 8:00 AM team reminders",
      "Exact occupancy rates, slot revenue splits, and 6-month profit trend charts",
      "Centralized in-app bell center and real-time push alerts on mobile or desktop",
    ],
    faqs: [
      {
        q: "How does WhatsApp messaging differ between Starter, Pro, and Business?",
        a: "Starter includes manual `wa.me` send directly from a booking record. Pro and Business unlock automated WhatsApp guest messages for confirmations, reminders, and payment updates.",
      },
      {
        q: "What metrics appear on the Reports & Analytics screen?",
        a: "Reports display monthly revenue, growth vs. prior month, net profit, profit margin, occupancy rate (booked days out of total days), revenue by slot (Full-day, Morning, Evening), expense category breakdowns, a 6-month profit trend highlighting best/worst months, and Staff Payment Summary.",
      },
      {
        q: "When do daily automated booking reminders trigger?",
        a: "Venubok runs a daily automated morning reminder schedule at 8:00 AM PKT alongside real-time in-app bell and web push notifications for workspace events.",
      },
    ],
    relatedSlugs: [
      "booking-calendar",
      "cash-ledger-and-expenses",
      "staff-payroll-and-inventory",
    ],
  },
];

export const FEATURE_MAP: Record<FeatureSlug, FeaturePageData> = Object.fromEntries(
  FEATURE_PAGES.map((page) => [page.slug, page])
) as Record<FeatureSlug, FeaturePageData>;

export function getFeatureBySlug(slug: string): FeaturePageData | undefined {
  return FEATURE_PAGES.find((page) => page.slug === slug);
}
