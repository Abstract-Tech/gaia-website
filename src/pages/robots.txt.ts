import type { APIRoute } from "astro";

export const GET: APIRoute = ({ site }) => {
  const sitemap = site
    ? `Sitemap: ${new URL("sitemap-index.xml", site).toString()}`
    : undefined;

  return new Response(
    ["User-agent: *", "Allow: /", sitemap].filter(Boolean).join("\n"),
    {
      headers: {
        "Content-Type": "text/plain; charset=utf-8",
      },
    },
  );
};
