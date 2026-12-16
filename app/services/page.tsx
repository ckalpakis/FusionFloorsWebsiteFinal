import { InlineMarkup } from "@/lib/inline-markup";
import { pageMetadata } from "@/lib/seo";
import Link from "next/link";
import ServicesGrid from "@/components/ServicesGrid";
import MidPageCTA from "@/components/MidPageCTA";
import JsonLd from "@/components/JsonLd";
import { breadcrumbSchema } from "@/lib/schema";
import { siteConfig } from "@/config/site.config";

export const metadata = pageMetadata({
  title: siteConfig.pageCopy.services.seoTitle,
  description: siteConfig.pageCopy.services.metaDescription,
  path: "/services",
});

export default function ServicesPage() {
  return (
    <>
      <JsonLd
        data={breadcrumbSchema([
          { name: "Home", url: siteConfig.siteUrl },
          { name: "Services", url: `${siteConfig.siteUrl}/services` },
        ])}
      />
      <nav aria-label="Breadcrumb" className="bg-ink text-xs text-paper/60 px-6 pt-8">
        <div className="max-w-5xl mx-auto">
          <Link href="/" className="hover:text-accent">Home</Link> /{" "}
          <span className="text-paper">Services</span>
        </div>
      </nav>
      <div className="max-w-5xl mx-auto px-6 pt-8 space-y-4 text-ink/80">
        {siteConfig.pageCopy.services.intro.map((paragraph) => (
          <p key={paragraph}>{InlineMarkup.nodes(paragraph, InlineMarkup.lightLink)}</p>
        ))}
      </div>
      <ServicesGrid
        headingLevel="h1"
        heading="Epoxy Flooring & Concrete Coating Services"
      />
      <MidPageCTA
        heading="Don't see exactly what you need?"
        subhead="Tell us about the project — free estimates, no pressure."
      />
    </>
  );
}
