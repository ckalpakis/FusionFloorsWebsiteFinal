import Link from "next/link";
import ColorCatalogue from "@/components/ColorCatalogue";
import JsonLd from "@/components/JsonLd";
import { breadcrumbSchema } from "@/lib/schema";
import { pageMetadata } from "@/lib/seo";
import { siteConfig } from "@/config/site.config";

export const metadata = pageMetadata({
  title: "Color Catalog",
  description:
    "Browse Fusion Floors flake color blends for garage, basement, patio, and commercial epoxy coatings in Western Wisconsin.",
  path: "/color-catalog",
});

export default function ColorCatalogPage() {
  return (
    <>
      <JsonLd
        data={breadcrumbSchema([
          { name: "Home", url: siteConfig.siteUrl },
          { name: "Color Catalog", url: `${siteConfig.siteUrl}/color-catalog` },
        ])}
      />
      <div className="px-6 pt-8 max-w-4xl mx-auto">
        <nav aria-label="Breadcrumb" className="text-xs text-ink/50">
          <Link href="/" className="hover:text-accent-ink">Home</Link> /{" "}
          <span className="text-ink">Color Catalog</span>
        </nav>
      </div>
      <ColorCatalogue headingLevel="h1" />
    </>
  );
}
