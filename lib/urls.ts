import { siteConfig } from "@/config/site.config";
import { BlogPosts } from "@/lib/blog";

export const SITE_URL = siteConfig.siteUrl;

/** Page URLs use lowercase paths without a trailing slash; the root keeps /. */
export function canonicalUrl(path = "/") {
  const pathname = path.split(/[?#]/, 1)[0];
  return `${SITE_URL}${pathname === "/" ? "/" : `/${pathname.replace(/^\/+|\/+$/g, "").toLowerCase()}`}`;
}

export const indexablePaths = [
  "/", "/about", "/services", "/color-catalog", "/locations", "/work", "/contact",
  ...siteConfig.services.map((s) => `/services/${s.slug}`),
  ...siteConfig.locations.map((l) => `/locations/${l.slug}`),
  ...BlogPosts.indexablePaths(),
];

/** Fixed sitemap dates. Never derived from the build clock. */
export class SitemapFreshness {
  static readonly dates: Record<string, string> = {
    "/": "2026-12-15",
    "/services": "2026-12-15",
    "/services/garage-floor-epoxy": "2026-12-21",
    "/services/basement-epoxy": "2026-12-15",
    "/services/commercial-epoxy": "2026-12-15",
    "/services/patio-outdoor-coatings": "2026-12-15",
    "/locations/sparta": "2026-12-15",
    "/locations/la-crosse": "2026-12-21",
    "/locations/onalaska": "2026-12-15",
    "/locations/holmen": "2026-12-15",
    "/locations/west-salem": "2026-12-21",
    "/locations/tomah": "2026-12-15",
    "/work": "2026-12-15",
    "/blog/epoxy-vs-polyaspartic-vs-polyurea-wisconsin-garages": "2026-12-21",
    "/blog/epoxy-garage-floor-cost-western-wisconsin": "2026-12-21",
    "/blog/epoxy-garage-floors-western-wisconsin-winters": "2026-12-21",
    "/about": "2026-12-07",
    "/contact": "2026-12-07",
    "/color-catalog": "2026-12-07",
    "/locations": "2026-12-07",
    "/blog": "2026-12-21",
  };

  static lastModified(path: string): string {
    const value = SitemapFreshness.dates[path];
    if (!value || !/^\d{4}-\d{2}-\d{2}$/.test(value)) {
      throw new Error(`Missing sitemap lastmod for ${path}`);
    }
    return value;
  }
}

/** Routes that exist even when noindex, so case and trailing slashes still collapse. */
const routablePaths = new Set([...indexablePaths, "/blog"]);

// The retired combo pages repeated the service copy and the city's generic
// conditions. Their service parent contains the same information and CTAs.
export const redirectMap: Record<string, string> = {
  "/service-garage-floors": "/services/garage-floor-epoxy",
  "/service-basement-floors": "/services/basement-epoxy",
  "/service-deck-patios": "/services/patio-outdoor-coatings",
  "/gallery-flooring": "/work",
  "/showcases": "/work",
  "/gallery": "/work",
  "/reviews": "/work#reviews",
  ...Object.fromEntries(siteConfig.services.flatMap((s) =>
    siteConfig.locations.map((l) => [`/services/${s.slug}/${l.slug}`, `/services/${s.slug}`])
  )),
};

/** Resolve host, protocol, legacy path, casing and slash in a single hop. */
export function seoRedirect(url: URL, host: string, protocol: string): URL | null {
  const normalized = url.pathname.toLowerCase().replace(/\/+$/, "") || "/";
  const replacement = redirectMap[normalized];
  const knownPath = routablePaths.has(normalized) || normalized === "/sitemap.xml" || normalized === "/robots.txt";
  const target = replacement ?? (knownPath ? normalized : url.pathname);
  const productionHost = /^(www\.)?fusionfloorswi\.com$/i.test(host);
  const wrongOrigin = productionHost && (host !== "www.fusionfloorswi.com" || protocol !== "https");

  if (!wrongOrigin && target === url.pathname) return null;
  // Local and preview path redirects stay on their own origin for testing.
  const destination = new URL(target, productionHost ? SITE_URL : url.origin);
  destination.search = url.search; // Preserve campaign attribution and click IDs.
  return destination;
}
