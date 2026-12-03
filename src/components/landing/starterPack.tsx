import { Typography, Button } from "@material-tailwind/react";
import ThemeProvider from "../theme-provider";

export function ContentSectionOne() {
  return (
    <ThemeProvider>
      <section id="workflow" className="py-16 px-8 lg:py-28">
        <div className="container mx-auto grid items-center lg:grid-cols-2">
          <div className="row-start-2 mt-12 lg:row-auto lg:mt-0 lg:pr-12">
            <Typography variant="h2" color="blue-gray" className="mb-6">
              From booking advance to monthly settlement
            </Typography>
            <Typography variant="lead" color="gray" className="mb-12">
              Schedule{" "}
              <a
                href="#categories"
                className="underline underline-offset-4 transition-colors hover:text-blue-500"
              >
                morning, evening, and full-day slots
              </a>{" "}
              with guest counts, booking statuses from pending to completed, and
              itemized add-ons from your property catalog.
              <br />
              <br />
              Record every advance, balance, and refund across cash, bank
              transfer, and online payments. Each entry logs which team member
              collected the funds, updates your{" "}
              <a
                href="#overview"
                className="underline underline-offset-4 transition-colors hover:text-blue-500"
              >
                monthly staff cash ledger
              </a>
              , and exports cleanly to PDF or CSV.
              <br />
              <br />
              Send guests a shareable invoice link or branded PDF in Classic,
              Modern, Minimal, or Bold layouts with your own venue rules, while
              keeping repeat guest profiles, contact details, tags, and stay
              history organized.
            </Typography>
            <div className="inline-flex flex-wrap gap-3">
                <a href="https://app.venubok.me/auth/login">
                  <Button variant="outlined" color="dark" size="lg">
                    Log in
                  </Button>
                </a>
                  <a href="https://app.venubok.me/auth/register">
                    <Button color="dark" size="lg">Open your ledger</Button>
                  </a>
                </div>
            </div>
            <img
              src={`${import.meta.env.BASE_URL}avatars/Farm1.jpg`}
              alt="Venubok farmhouse booking and ledger workflow"
              className="max-h-[50vh] w-full rounded-xl object-cover object-center md:max-h-[75vh]"
            />
          </div>
      </section>
    </ThemeProvider>
  );
}

export default ContentSectionOne;
