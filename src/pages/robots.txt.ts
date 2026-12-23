import type { APIRoute } from "astro";
import { url } from "../lib/url";

export const GET: APIRoute = ({ site }) => {
  if (!site) {
    throw new Error("Astro site must be configured in astro.config.mjs");
  }
  const sitemapUrl = new URL(url("/sitemap.xml"), site).toString();
  const body = `User-agent: *\nAllow: /\nSitemap: ${sitemapUrl}\n`;

  return new Response(body, {
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
    },
  });
};
