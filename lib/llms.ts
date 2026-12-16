import { siteConfig } from "@/config/site.config";

/** Plain-text site summary for non-Google AI crawlers. Facts come from siteConfig. */
export class LlmsTxt {
  static body(): string {
    const { business, services, locations, siteUrl } = siteConfig;
    const lines = [
      `# ${business.name}`,
      "",
      `> ${business.tagline}`,
      "",
      `${business.name} is family owned and operated since ${business.foundedYear} and is based in ${business.city}, ${business.state}. The same crew handles prep, repair and installation. Estimates are free.`,
      "",
      `Phone: ${business.phone}`,
      `Email: ${business.email}`,
      "",
      "## Service area",
      "",
      ...locations.map((location) => `- ${location.name}, ${location.state}: ${siteUrl}/locations/${location.slug}`),
      "",
      "## Services",
      "",
      ...services.map((service) => `- ${service.title}: ${siteUrl}/services/${service.slug}`),
      "",
      "## Pages",
      "",
      `- Home: ${siteUrl}/`,
      `- Services: ${siteUrl}/services`,
      `- Locations: ${siteUrl}/locations`,
      `- Work: ${siteUrl}/work`,
      `- Color catalog: ${siteUrl}/color-catalog`,
      `- About: ${siteUrl}/about`,
      `- Blog: ${siteUrl}/blog`,
      `- Contact: ${siteUrl}/contact`,
    ];
    return `${lines.join("\n")}\n`;
  }
}
