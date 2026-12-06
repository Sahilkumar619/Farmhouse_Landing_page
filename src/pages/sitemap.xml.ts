import type { APIContext } from "astro";
import { FEATURE_PAGES } from "../data/features";
import { SOLUTION_PAGES } from "../data/solutions";

const pages = [
  { path: "/", priority: "1.0" },
  { path: "/features/", priority: "0.9" },
  ...FEATURE_PAGES.map((feature) => ({
    path: `/features/${feature.slug}/`,
    priority: "0.8",
  })),
  { path: "/solutions/", priority: "0.9" },
  ...SOLUTION_PAGES.map((solution) => ({
    path: `/solutions/${solution.slug}/`,
    priority: "0.8",
  })),
  { path: "/legal/", priority: "0.5" },
];

export function GET({ site }: APIContext) {
  const siteOrigin = site ?? new URL("https://venubok.me");
  const urls = pages
    .map(
      ({ path, priority }) =>
        `  <url>\n    <loc>${new URL(path, siteOrigin).toString()}</loc>\n    <priority>${priority}</priority>\n  </url>`
    )
    .join("\n");

  const xml = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`;

  return new Response(xml, {
    headers: {
      "Content-Type": "application/xml; charset=utf-8",
    },
  });
}
