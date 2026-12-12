import type { FeatureFaqItem, FeatureSlug } from "./features";

export type SolutionSlug =
  | "banquet-halls-and-marquees"
  | "event-lawns-and-gardens"
  | "multi-venue-operators";

export interface SolutionWorkflowHighlight {
  eyebrow: string;
  heading: string;
  body: string;
  featureSlug: FeatureSlug;
}

export interface SolutionPainPoint {
  title: string;
  detail: string;
}

export interface SolutionPageData {
  slug: SolutionSlug;
  shortTitle: string;
  navDescription: string;
  audienceTag: string;
  recommendedPlan: string;
  recommendedSummary: string;
  metaTitle: string;
  metaDescription: string;
  heroHeadline: string;
  heroSubheadline: string;
  painPoints: SolutionPainPoint[];
  workflowHighlights: SolutionWorkflowHighlight[];
  faqs: FeatureFaqItem[];
}

export const SOLUTION_PAGES: SolutionPageData[] = [
  {
    slug: "banquet-halls-and-marquees",
    shortTitle: "Banquet Halls & Marquees",
    navDescription: "Day/evening shifts, bayana tracking, crew & guest invoices",
    audienceTag: "Solution · Banquet Halls & Marquees",
    recommendedPlan: "Pro or Business",
    recommendedSummary:
      "Recommended for busy halls managing multiple halls, staff collections, and automated WhatsApp updates.",
    metaTitle: "Banquet Hall & Marquee Management Software | Venubok",
    metaDescription:
      "Manage lunch and dinner hall shifts, split bayana advances, booking crew assignments, and branded guest invoices for banquet halls and marquees.",
    heroHeadline: "Run lunch and dinner hall shifts without diary mix-ups",
    heroSubheadline:
      "Replace paper booking books and scattered WhatsApp threads with a shift-aware calendar, split-payment bayana ledger, crew payroll tracking, and phone-friendly guest invoices.",
    painPoints: [
      {
        title: "Afternoon and night slot overlaps",
        detail:
          "Double-check shifts automatically before a full-day reservation collides with an existing evening walima or corporate dinner.",
      },
      {
        title: "Untracked bayana installments",
        detail:
          "Record multiple advances across cash, bank transfer, and online payments with clear collector attribution and live balance totals.",
      },
      {
        title: "Last-minute add-on & staff confusion",
        detail:
          "Attach generator, stage lighting, or BBQ packages directly to the booking and assign cooks, caretakers, and cleaners with task notes.",
      },
    ],
    workflowHighlights: [
      {
        eyebrow: "01 · Shift calendar",
        heading: "Block taken shifts across halls automatically",
        body: "Schedule Morning, Evening, or Full-day bookings with guest counts and itemized add-ons locked at booking-time pricing.",
        featureSlug: "booking-calendar",
      },
      {
        eyebrow: "02 · Advance & balance ledger",
        heading: "Track bayana cash vs. bank transfers",
        body: "Know whether an installment went to the owner's bank or was collected in cash by your hall manager, ready for monthly settlement.",
        featureSlug: "cash-ledger-and-expenses",
      },
      {
        eyebrow: "03 · Guest invoices",
        heading: "Share clean invoices over WhatsApp",
        body: "Generate Classic, Modern, Minimal, or Bold invoices showing hall rent, add-ons, advance paid, remaining due, and house rules.",
        featureSlug: "guest-invoices",
      },
      {
        eyebrow: "04 · Hall crew & payouts",
        heading: "Assign cooks, caretakers, and cleaners per event",
        body: "Assign staff to specific bookings with Fixed, Daily, or Per-booking rates and track monthly payouts in Reports.",
        featureSlug: "staff-payroll-and-inventory",
      },
    ],
    faqs: [
      {
        q: "Can Venubok manage both daytime and night shifts on the same marquee?",
        a: "Yes. Every date supports Morning, Evening, and Full-day slots with automatic overlap checks so a full-day booking cannot override a booked evening shift.",
      },
      {
        q: "How does bayana and balance tracking work across multiple installments?",
        a: "Each booking records individual advance, balance, and refund entries along with payment mode (cash, bank transfer, online, cheque) and collector attribution, updating payment status automatically.",
      },
      {
        q: "Can we send booking confirmations on WhatsApp automatically?",
        a: "Manual wa.me messaging is included on Starter, while Pro and Business plans unlock automated WhatsApp guest messages alongside PDF and shareable invoice links.",
      },
    ],
  },
  {
    slug: "event-lawns-and-gardens",
    shortTitle: "Event Lawns & Gardens",
    navDescription: "Weekend surcharges, deposits, caretaker cash & inventory",
    audienceTag: "Solution · Event Lawns & Gardens",
    recommendedPlan: "Starter or Pro",
    recommendedSummary:
      "Ideal for single lawns starting out on Starter or growing venues needing caretaker cash settlements on Pro.",
    metaTitle: "Event Lawn & Garden Booking Software | Venubok",
    metaDescription:
      "Manage morning, evening, and full-day stays with weekend surcharges, security deposits, cancellation refund rules, caretaker cash settlements, and lawn inventory.",
    heroHeadline: "Keep weekend bookings, caretaker cash, and lawn gear in sync",
    heroSubheadline:
      "Built for event lawns, private gardens, and retreats hosting morning picnics, evening gatherings, and full-day stays, with dynamic weekend pricing, security deposits, and morning reminders.",
    painPoints: [
      {
        title: "Weekday vs. weekend pricing errors",
        detail:
          "Bake weekend surcharge percentages, cleaning fees, and refundable security deposits straight into each property's rules.",
      },
      {
        title: "Remote caretaker cash ambiguity",
        detail:
          "See exactly how much cash your on-site caretaker collected vs. direct owner transfers, and close the month with a settlement ledger.",
      },
      {
        title: "Damaged generators or missing gear",
        detail:
          "Track backup generators, outdoor floodlights, and lawn furniture with quantities and condition states before weekend guests arrive.",
      },
    ],
    workflowHighlights: [
      {
        eyebrow: "01 · Slot & deposit rules",
        heading: "Weekend surcharges, deposits & refund cutoffs",
        body: "Configure weekend percentage markups, cleaning fees, minimum booking notice, and partial/full cancellation refund workflows.",
        featureSlug: "pricing-and-policies",
      },
      {
        eyebrow: "02 · Full-day & split stays",
        heading: "Morning, evening, and full-day availability",
        body: "Rent a lawn cleanly for morning picnics, evening events, or full-day stays with add-ons like BBQ setups and generator backup.",
        featureSlug: "booking-calendar",
      },
      {
        eyebrow: "03 · Caretaker ledger",
        heading: "Close monthly caretaker cash handoffs",
        body: "Every on-site cash collection and fuel/maintenance expense with an uploaded receipt reconciles inside one monthly ledger.",
        featureSlug: "cash-ledger-and-expenses",
      },
      {
        eyebrow: "04 · Assets & crew",
        heading: "Track lawn inventory & daily 8:00 AM reminders",
        body: "Monitor equipment conditions (Good, Damaged, Lost, Under repair) and ensure on-site staff get morning booking reminders.",
        featureSlug: "staff-payroll-and-inventory",
      },
    ],
    faqs: [
      {
        q: "Can I charge a higher weekend rate and a security deposit automatically?",
        a: "Yes. Each property stores base full-day and half-day rates alongside configurable weekend surcharge percentages, cleaning fees, and security deposits.",
      },
      {
        q: "What happens if an on-site caretaker collects balance cash at check-in?",
        a: "Staff record the cash payment attributed to the caretaker. That balance shows under the caretaker's held funds until marked settled to the owner.",
      },
      {
        q: "Does Venubok remind our team before morning check-ins?",
        a: "Yes. Venubok includes an in-app notification bell, web push alerts, and a daily 8:00 AM PKT automated morning booking reminder check.",
      },
    ],
  },
  {
    slug: "multi-venue-operators",
    shortTitle: "Multi-Venue Operators",
    navDescription: "Combined calendar, scoped team roles & portfolio reports",
    audienceTag: "Solution · Multi-Venue Operators",
    recommendedPlan: "Pro (3 venues) or Business (10 venues)",
    recommendedSummary:
      "Built for operators managing 2 to 10 lawns, halls, or event spaces with multiple staff teams and centralized oversight.",
    metaTitle: "Multi-Venue Booking & Portfolio Operations Software | Venubok",
    metaDescription:
      "Manage 3 to 10 venues in one workspace with a combined global calendar, property-scoped staff roles, owner activity logs, consolidated cashbooks, and 6-month profit analytics.",
    heroHeadline: "Oversee 2 to 10 venues and every team member from one login",
    heroSubheadline:
      "Stop juggling separate spreadsheets and WhatsApp groups per property. View every venue on one combined calendar, scope staff permissions by property, and compare occupancy and profit across your portfolio.",
    painPoints: [
      {
        title: "Fragmented calendars across locations",
        detail:
          "Switch properties inside one workspace or view every booking across all venues together on a combined global calendar.",
      },
      {
        title: "Uncontrolled staff access",
        detail:
          "Assign staff members to specific properties only, customize workspace roles and permissions, and audit actions via the owner activity log.",
      },
      {
        title: "Slow cross-property financial visibility",
        detail:
          "Compare monthly occupancy rates, Morning vs. Evening revenue splits, expense categories, and 6-month profit trends cleanly.",
      },
    ],
    workflowHighlights: [
      {
        eyebrow: "01 · Combined calendar",
        heading: "Every property's bookings on one view",
        body: "Manage up to 3 venues on Pro or 10 venues on Business with distinct branding, pricing rules, and slot schedules per property.",
        featureSlug: "booking-calendar",
      },
      {
        eyebrow: "02 · Portfolio cash & settlements",
        heading: "Standardized collections, bills & CSV exports",
        body: "Track cash vs. bank collections across staff teams, log recurring expenses with receipt uploads, and export clean CSV/PDF statements.",
        featureSlug: "cash-ledger-and-expenses",
      },
      {
        eyebrow: "03 · Analytics & alerts",
        heading: "Occupancy, 6-month profit & automated WhatsApp",
        body: "Monitor best/worst months, slot revenue distribution, in-app bell alerts, daily 8:00 AM reminders, and automated WhatsApp messages.",
        featureSlug: "whatsapp-analytics-and-alerts",
      },
      {
        eyebrow: "04 · Crew & permissions",
        heading: "Property-scoped users & operational staff payroll",
        body: "Control what each manager sees while managing caretakers, cooks, drivers, cleaners, and property inventory in one system.",
        featureSlug: "staff-payroll-and-inventory",
      },
    ],
    faqs: [
      {
        q: "How many venues and staff seats can a multi-venue workspace hold?",
        a: "Pro supports up to 3 properties and 6 users (owner + staff), while Business scales up to 10 properties and 25 users, plus priority support and data exports.",
      },
      {
        q: "Can I restrict a manager or caretaker to only view their assigned venue?",
        a: "Yes. You can assign workspace members to specific properties and configure custom roles and permissions, with sensitive actions recorded in the activity log.",
      },
      {
        q: "Do all properties share one invoice logo and rate sheet?",
        a: "No. Each property keeps its own base rates, weekend surcharge rules, logo, invoice template, and house terms presets.",
      },
    ],
  },
];

export const SOLUTION_MAP: Record<SolutionSlug, SolutionPageData> =
  Object.fromEntries(
    SOLUTION_PAGES.map((page) => [page.slug, page])
  ) as Record<SolutionSlug, SolutionPageData>;

export function getSolutionBySlug(slug: string): SolutionPageData | undefined {
  return SOLUTION_PAGES.find((page) => page.slug === slug);
}
