import Image from "next/image";
import { siteConfig } from "@/config/site.config";

// Text-only until a real photo exists. Pass imageSrc and the portrait
// column appears; leave it off and nothing is reserved for an image.
// One-line add later: <Owners imageSrc="/images/owners.jpg" />
export default function Owners({
  headingLevel = "h2",
  imageSrc,
  imageAlt,
}: {
  headingLevel?: "h1" | "h2";
  imageSrc?: string;
  imageAlt?: string;
}) {
  const { business, hero } = siteConfig;
  const Heading = headingLevel;

  return (
    <section id="owners" className="bg-ink text-paper px-6 py-20 md:py-28">
      <div className="max-w-6xl mx-auto border-t border-accent/30 pt-6">
        <div
          className={
            imageSrc
              ? "grid grid-cols-1 md:grid-cols-[minmax(0,20rem)_minmax(0,1fr)] gap-10 md:gap-16 md:items-start"
              : undefined
          }
        >
          {imageSrc ? (
            <div className="relative aspect-[4/5] w-full overflow-hidden rounded">
              <Image
                src={imageSrc}
                alt={imageAlt ?? `The owners of ${business.name}`}
                fill
                sizes="(min-width: 768px) 20rem, 100vw"
                className="object-cover"
              />
            </div>
          ) : null}

          <div>
            <p className="flex items-center gap-2 text-xs font-semibold uppercase tracking-widest text-accent">
              <span className="inline-block h-px w-6 bg-accent" aria-hidden />
              The owners
            </p>
            <Heading className="font-display uppercase text-4xl md:text-6xl leading-none mt-3">
              Two <span className="text-accent">brothers.</span>
            </Heading>

            <div className="mt-6 max-w-2xl space-y-4 text-paper/80">
              <p>
                {business.name} is two brothers, based in {business.city}. We
                install epoxy and concrete coatings for garages, basements,
                patios, and commercial floors across {business.region} and the
                La Crosse area. We are young, local, and owner-operated, and we
                are not a large franchise.
              </p>
              <p>
                You deal directly with the owners. We take pride in every floor,
                and the people you talk to are the ones who prep the concrete,
                make the repairs, and install the coating.
              </p>
            </div>

            <a
              href="#contact"
              className="mt-8 inline-block bg-accent text-ink px-8 py-3 text-xs font-semibold uppercase tracking-widest rounded-sm hover:opacity-90 transition-opacity"
            >
              {hero.ctaPrimary.label}
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
