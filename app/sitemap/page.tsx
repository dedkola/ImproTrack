import type { Metadata } from "next";
import { SitemapPage } from "@/components/sitemap-page";
import { CRAWLER_BLOCKED_PATHS, PUBLIC_SITE_ROUTES } from "@/lib/public-routes";

export const metadata: Metadata = {
  title: "Sitemap",
  description: "A human-readable sitemap for the public ImproTrack pages.",
  alternates: { canonical: "/sitemap" },
};

export default function SitemapRoutePage() {
  return (
    <SitemapPage
      routes={PUBLIC_SITE_ROUTES.map(({ href, title, description }) => ({
        href,
        title,
        description,
      }))}
      crawlerBlockedPaths={CRAWLER_BLOCKED_PATHS}
    />
  );
}
