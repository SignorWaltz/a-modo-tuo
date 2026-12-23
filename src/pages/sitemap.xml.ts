import type { APIRoute } from "astro";
import { url } from "../lib/url";

const pages = [
  "/",
  "/abbigliamento/",
  "/borse/",
  "/accessori/",
  "/contatti/",
  "/privacy-policy/",
  "/cookie-policy-ue/",
  "/termini-e-condizioni/",
  "/regolamento-fidelity-card/",
];

export const GET: APIRoute = ({ site }) => {
  if (!site) {
    throw new Error("Astro site must be configured in astro.config.mjs");
  }
  const entries = pages
    .map((path) => {
      const loc = new URL(url(path), site).toString();
      return `  <url>\n    <loc>${loc}</loc>\n  </url>`;
    })
    .join("\n");

  const body = [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
    entries,
    "</urlset>",
    "",
  ].join("\n");

  return new Response(body, {
    headers: {
      "Content-Type": "application/xml; charset=utf-8",
    },
  });
};
