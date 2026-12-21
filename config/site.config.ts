type RecentProject = {
  title: string;
  detail: string;
};

type Testimonial = {
  quote: string;
  author: string;
};

type Review = {
  quote: string;
  author: string;
  project: string;
  location: string;
  rating: number;
};

export type BlogPost = {
  slug: string;
  title: string;
  seoTitle?: string;
  description: string;
  publishedAt: string;
  updatedAt?: string;
  paragraphs?: string[];
  sections?: Array<{
    heading: string;
    level: 2 | 3;
    paragraphs?: string[];
    list?: {
      ordered: boolean;
      items: string[];
    };
    table?: {
      headers: string[];
      rows: string[][];
    };
    closing?: string[];
  }>;
  faqs?: Array<{
    question: string;
    answer: string;
  }>;
  sources?: Array<{
    text: string;
    url: string;
  }>;
  image?: {
    src: string;
    alt: string;
    width: number;
    height: number;
  };
};

// Single source of truth for one client site.
// To spin up a new client: copy this file's values, don't touch components.
//
// FUSION FLOORS — SPARTA, WI
// Core contact details, service categories and Sparta base come from the
// existing business site. Unverified demo project stories/testimonial have
// been removed. Confirm the existing service-area list and remaining business
// claims with the owner before expanding them; never invent local proof.

export const siteConfig = {
  siteUrl: "https://www.fusionfloorswi.com",

  business: {
    name: "Fusion Floors",
    legalName: "Fusion Floors LLC",
    tagline:
      "Professional garage, basement, patio, outdoor, and commercial concrete coatings across Western Wisconsin.",
    phone: "(608) 633-4920",
    phoneHref: "tel:+16086334920",
    email: "fusionfloorsff@gmail.com",
    streetAddress: "",
    city: "Sparta",
    region: "Western Wisconsin",
    state: "WI",
    postalCode: "54656",
    foundedYear: "2019",
    logoSrc: "/images/logo.webp",
    schemaType: "HomeAndConstructionBusiness",
    sameAs: [
      "https://www.facebook.com/profile.php?id=61561958431375",
      "https://www.instagram.com/fusion.floors/",
    ],
  },

  hero: {
    videoSrc: "/videos/hero.mp4",
    posterSrc: "/images/hero-poster-optimized.jpg",
    headline:
      "Epoxy Floor Coatings for Western Wisconsin and the La Crosse Area",
    subhead:
      "Garage, basement, patio, outdoor, and commercial concrete coatings across Western Wisconsin and the La Crosse area. Based in Sparta. Free estimates.",
    ctaPrimary: { label: "Get a Free Estimate", href: "/contact" },
    badges: ["Free Estimates", "Western WI", "Sparta Based"],
    marqueeItems: [
      "Garage Floor Epoxy",
      "Basement Epoxy",
      "Patio & Outdoor Coatings",
      "Commercial Coatings",
    ],
  },

  pageCopy: {
    home: {
      seoTitle: "Epoxy Floor Coatings in Western Wisconsin",
      metaDescription:
        "Epoxy floor coatings for garages, basements, patios and commercial spaces in La Crosse, Onalaska, Holmen, West Salem, Sparta and Tomah. Free estimates.",
    },
    services: {
      seoTitle: "Epoxy Floor Coating Services in Sparta, WI",
      metaDescription:
        "Garage floor epoxy, basement epoxy, patio and outdoor coatings, and commercial epoxy floors in Sparta, La Crosse and Western Wisconsin. Free estimates.",
      intro: [
        "Fusion Floors installs four kinds of concrete floor coating from our base in Sparta: [garage floor epoxy](/services/garage-floor-epoxy), [basement epoxy flooring](/services/basement-epoxy), [commercial epoxy flooring](/services/commercial-epoxy), and [patio and outdoor coatings](/services/patio-outdoor-coatings). Each service page explains what is included, the process, and what to send for an estimate.",
        "We serve [Sparta](/locations/sparta), [La Crosse](/locations/la-crosse), [Onalaska](/locations/onalaska), [Holmen](/locations/holmen), [West Salem](/locations/west-salem) and [Tomah](/locations/tomah). Wondering about price? Read [How Much Does an Epoxy Garage Floor Cost in Western Wisconsin?](/blog/epoxy-garage-floor-cost-western-wisconsin).",
      ],
    },
    locations: {
      seoTitle: "Epoxy Flooring Service Areas in Western WI",
    },
    work: {
      seoTitle: "Epoxy & Concrete Coating Projects & Reviews",
      metaDescription:
        "See epoxy garage, basement, patio and flake floor projects by Fusion Floors, plus reviews from homeowners and businesses in Western Wisconsin. Free estimates.",
      heading: "Epoxy floor projects and reviews.",
      intro:
        "Photos of epoxy and concrete coating projects by Fusion Floors, a Sparta-based crew serving La Crosse, Onalaska, Holmen, West Salem and Tomah. The gallery shows garage floors with full flake systems, a finished basement floor, and outdoor patios, walkways and stairs. Finishes include decorative flake blends. Below the photos are reviews from homeowners and a business owner. To see flake options up close, visit the [color catalog](/color-catalog), or read about each service: [garage floor epoxy](/services/garage-floor-epoxy), [basement epoxy flooring](/services/basement-epoxy), [patio and outdoor coatings](/services/patio-outdoor-coatings) and [commercial epoxy flooring](/services/commercial-epoxy).",
      planning:
        "Planning a floor? See [service areas](/locations) or [request a free estimate](/contact).",
    },
  },

  about: {
    eyebrow: "About",
    heading: "Epoxy flooring, done right, across Western Wisconsin.",
    body: [
      "Based in Sparta, Wisconsin, Fusion Floors installs epoxy flooring and concrete floor coatings across Western Wisconsin. Our services include garage floor coatings, basement floor coatings, commercial coatings, and patio and outdoor coatings.",
      "Every job starts with a real conversation about what you want the space to do — park cars, host family outdoors, or run a business — and a coating system built for that use, not a one-size-fits-all product. We handle surface prep, repair, and installation ourselves from start to finish, so there's one crew accountable for the whole job.",
    ],
    stats: [
      { value: "2-3", label: "Local Crew" },
      { value: "100%", label: "Epoxy Focus" },
      { value: "Western WI", label: "Service Area" },
    ],
  },

  services: [
    {
      id: "garage-floor-epoxy",
      slug: "garage-floor-epoxy",
      number: "01",
      title: "Garage Floor Epoxy",
      seoTitle: "Garage Floor Epoxy in Sparta & La Crosse WI",
      h1: "Garage Floor Epoxy & Concrete Coatings",
      shortDescription:
        "Durable epoxy coating for garage floors — resists hot tire pickup, stains, and chipping.",
      metaDescription:
        "Garage floor epoxy in Sparta, La Crosse and Western Wisconsin: diamond-ground prep, crack repair, flake or solid color, and a polyaspartic topcoat. Estimates are free.",
      description: [
        "Your garage floor takes more abuse than almost any other surface in the house — hot tires, dropped tools, salt and gravel tracked in all winter. A properly installed epoxy system turns bare or painted concrete into a surface that shrugs all of that off, stays easy to clean, and actually looks finished.",
        "For residential garage floor coatings, the estimate should account for existing paint, cracks, surface preparation and how you use the garage. Ask about finish options and when the floor can return to foot and vehicle traffic.",
        "Fusion Floors installs garage floor epoxy in Sparta, where we are based, and across La Crosse, Onalaska, Holmen, West Salem and Tomah. Every garage starts with bare, properly prepared concrete, because coating over old paint or a failed coating is the most common reason floors peel.",
        "The garage system uses an epoxy base coat, with decorative flake or solid color if you choose it, then a polyaspartic topcoat. For how those layers compare with standard polyurea, read [Epoxy vs. Polyaspartic vs. Polyurea for Wisconsin Garages](/blog/epoxy-vs-polyaspartic-vs-polyurea-wisconsin-garages).",
      ],
      included: [
        "Surface prep: diamond grinding to profile the concrete for adhesion",
        "Repair: cracks and pits filled",
        "Base coat: an epoxy base, with decorative flake or solid color broadcast if selected",
        "Topcoat and cure: a polyaspartic topcoat; the floor cures before vehicle traffic",
        "Prep, repair and installation by the same crew, and a free estimate",
      ],
      whoItsFor: [
        "Bare or painted concrete that is chipping, staining or dusting",
        "Hot tire marks or peeling from a prior coating or DIY kit",
        "Cracks or pitting in the slab",
        "Garages that collect road salt, slush and gravel every winter",
      ],
      priceGuide:
        "How these factors change the price of a garage floor in Western Wisconsin is covered in [How Much Does an Epoxy Garage Floor Cost in Western Wisconsin?](/blog/epoxy-garage-floor-cost-western-wisconsin).",
      process: [
        {
          step: "Surface prep",
          detail:
            "Diamond grinding to properly profile the concrete for adhesion.",
        },
        {
          step: "Repair",
          detail: "Cracks and pits filled.",
        },
        {
          step: "Base coat + flake or color",
          detail:
            "Epoxy base applied, decorative flake or solid color broadcast if selected.",
        },
        {
          step: "Topcoat & cure",
          detail:
            "Polyaspartic topcoat applied; floor cures before vehicle traffic.",
        },
      ],
      costFactors: [
        "Garage square footage",
        "Condition of existing concrete (cracks, prior coatings to remove)",
        "Solid color vs. flake vs. metallic finish",
      ],
      signsYouNeedThis: [
        "Bare or painted concrete that's chipping, staining, or dusting",
        "Hot tire marks or peeling from a prior coating",
        "Cracks or pitting in the slab",
      ],
      recentProject: null as RecentProject | null,
      faq: [
        {
          q: "How long does epoxy take to cure before I can park in the garage?",
          a: "Cure time depends on the coating system and site conditions. Ask for the foot-traffic and vehicle-traffic timelines for your floor before installation.",
        },
        {
          q: "Can epoxy go over an existing painted floor?",
          a: "Usually no — old paint or a prior coating needs to be mechanically ground off first. Coating over it is the #1 reason DIY epoxy jobs peel within a year, so we always start from bare concrete.",
        },
        {
          q: "What is included in a garage floor coating?",
          a: "Diamond grinding to prepare the concrete, repair of cracks and pits, an epoxy base coat with decorative flake or solid color if selected, and a polyaspartic topcoat. The floor then cures before vehicle traffic.",
        },
        {
          q: "What finish options are there for a garage floor?",
          a: "Solid color, decorative flake and metallic. Flake comes in nine blends, which you can browse in the [color catalog](/color-catalog). Colors can look different on a screen, so see a physical sample before deciding.",
        },
        {
          q: "What should I tell you about a garage in winter?",
          a: "Mention road salt, slush and how you clean the floor, and say whether the garage is heated, whether it is detached, and when you need to park on it again. Our post on [epoxy garage floors in Western Wisconsin winters](/blog/epoxy-garage-floors-western-wisconsin-winters) covers salt and cold-weather care.",
        },
        {
          q: "How much does a garage floor coating cost?",
          a: "It depends on square footage, the condition of the concrete and the finish you choose. Estimates are free, and we give an exact number after seeing the space. See [How Much Does an Epoxy Garage Floor Cost in Western Wisconsin?](/blog/epoxy-garage-floor-cost-western-wisconsin).",
        },
        {
          q: "Which towns do you serve for garage floors?",
          a: "Fusion Floors is based in Sparta and serves La Crosse, Onalaska, Holmen, West Salem and Tomah.",
        },
      ],
      imageSrc: "/images/service-garage-epoxy.jpg",
    },
    {
      id: "basement-epoxy",
      slug: "basement-epoxy",
      number: "02",
      title: "Basement Floor Epoxy",
      seoTitle: "Basement Epoxy Flooring in Western WI",
      h1: "Basement Epoxy Flooring & Concrete Coatings",
      shortDescription:
        "Moisture-resistant epoxy flooring for basements and interior concrete slabs.",
      metaDescription:
        "Basement epoxy flooring in Sparta, La Crosse and Western Wisconsin. We check slab moisture first, then prep and coat for a bright, easy-to-clean floor. Free estimates.",
      description: [
        "A basement floor starts with the condition of the concrete. Tell us about damp areas, seepage, old paint and how you plan to use the space, so moisture and preparation are settled before anyone picks a coating. We check concrete moisture levels before committing to a coating system.",
        "Done well, a coated basement floor is bright and easy to clean, whether the room becomes a rec room, a home gym, a workshop or a finished living space. It holds up in ways a painted slab often does not.",
      ],
      included: [
        "Moisture testing: concrete moisture levels are checked before a coating system is chosen",
        "Surface prep: grinding or etching as needed",
        "Coating application with an epoxy system suited to interior and basement conditions",
        "Solid color, decorative flake or metallic finishes; see the [color catalog](/color-catalog)",
        "A free estimate",
      ],
      whoItsFor: [
        "Homeowners finishing a basement into a rec room, gym, office or living space",
        "Dusty or spalling basement concrete that is hard to keep clean",
        "Basements with old paint or a previous coating that is wearing off",
        "Anyone planning a basement renovation who wants the floor decided early",
      ],
      priceGuide:
        "The same factors apply to most floors. Our guide explains them: [How Much Does an Epoxy Garage Floor Cost in Western Wisconsin?](/blog/epoxy-garage-floor-cost-western-wisconsin).",
      process: [
        {
          step: "Moisture testing",
          detail:
            "Concrete moisture levels checked before committing to a coating system.",
        },
        { step: "Surface prep", detail: "Grinding/etching as needed." },
        {
          step: "Coating application",
          detail:
            "Epoxy system applied suited to interior/basement conditions.",
        },
      ],
      costFactors: [
        "Square footage",
        "Existing moisture conditions",
        "Finish selected",
      ],
      signsYouNeedThis: [
        "Dusty or spalling concrete basement floor",
        "Wanting a finished, easy-to-clean basement surface",
      ],
      recentProject: null as RecentProject | null,
      faq: [
        {
          q: "Is epoxy safe for a basement that's had moisture issues?",
          a: "Moisture concerns need to be evaluated before selecting a coating. Tell us about seepage, damp areas or previous coating failures when requesting your basement estimate.",
        },
        {
          q: "What is involved in coating a basement floor?",
          a: "We check the concrete's moisture levels, prepare the surface by grinding or etching as needed, and then apply an epoxy system suited to interior and basement conditions.",
        },
        {
          q: "Can basement floor paint be replaced with epoxy?",
          a: "Tell us about previous paint when you ask for an estimate. As with garage floors, old paint or a prior coating generally needs to be removed so the new coating bonds to sound concrete.",
        },
        {
          q: "What finish can I choose for a basement floor?",
          a: "Solid color, decorative flake or metallic. The finish you pick is one of the things that affects the price, along with square footage and moisture conditions.",
        },
        {
          q: "What affects the cost of a basement floor?",
          a: "Square footage, existing moisture conditions and the finish you choose. Our [epoxy garage floor cost guide](/blog/epoxy-garage-floor-cost-western-wisconsin) explains how these factors change a quote.",
        },
        {
          q: "Which towns do you serve for basement floors?",
          a: "Fusion Floors is based in Sparta and serves La Crosse, Onalaska, Holmen, West Salem and Tomah.",
        },
      ],
      imageSrc: "/images/service-basement-epoxy.jpg",
    },
    {
      id: "commercial-epoxy",
      slug: "commercial-epoxy",
      number: "03",
      title: "Commercial & Industrial Epoxy",
      seoTitle: "Commercial Epoxy Flooring in La Crosse, WI",
      h1: "Commercial Epoxy Flooring & Concrete Coatings",
      shortDescription:
        "Heavy-duty epoxy coatings for commercial and industrial floors.",
      metaDescription:
        "Commercial epoxy flooring for shops, retail and warehouse floors in La Crosse, Sparta and Western Wisconsin. Tell us your hours and downtime. Free estimates.",
      description: [
        "Fusion Floors installs commercial epoxy flooring and concrete coatings for shops, retail spaces, warehouses and other business floors in Sparta, La Crosse, Onalaska, West Salem, Holmen and Tomah. A business floor has to stand up to daily foot traffic, equipment and spills, and it has to be easy to clean, so we start with how the space is used rather than with a color.",
        "The owners handle surface prep, repair and installation themselves from start to finish, so one crew is accountable for the whole floor. Before we schedule, we talk through your operating hours, access and how long the space can be out of use.",
      ],
      included: [
        "A site assessment that looks at traffic, equipment, spills and cleaning needs",
        "Surface preparation and coating application, with the schedule set during the estimate",
        "Solid color, decorative flake or metallic finishes; the [color catalog](/color-catalog) shows the nine flake blends",
        "Prep, repair and installation by the same crew",
        "A free estimate",
      ],
      whoItsFor: [
        "Shops and service areas where tools, equipment and spills are part of the day",
        "Retail and customer-facing floors where appearance and easy cleaning matter",
        "Warehouse and storage floors with regular traffic",
        "Businesses that need the install planned around operating hours",
      ],
      priceGuide:
        "The same factors apply to most floors. Our guide explains them: [How Much Does an Epoxy Garage Floor Cost in Western Wisconsin?](/blog/epoxy-garage-floor-cost-western-wisconsin).",
      process: [
        {
          step: "Site assessment",
          detail:
            "Traffic load and chemical exposure evaluated to pick the right system.",
        },
        {
          step: "Prep & install",
          detail:
            "Surface preparation and coating application, with the installation schedule discussed during the estimate.",
        },
      ],
      costFactors: [
        "Square footage",
        "Traffic/chemical exposure level",
        "Downtime constraints",
      ],
      signsYouNeedThis: [
        "Worn, stained, or hard-to-clean commercial concrete floor",
      ],
      recentProject: null as RecentProject | null,
      faq: [
        {
          q: "Can you install around our business hours?",
          a: "Tell us your operating hours and any downtime constraints when requesting an estimate. We can discuss scheduling and the cure time needed before the space returns to use.",
        },
        {
          q: "What kinds of commercial floors do you coat?",
          a: "Shops, retail spaces and warehouse floors, along with other business concrete. Tell us what the space is used for, the traffic it sees and any spills it has to handle.",
        },
        {
          q: "What should we send for a commercial estimate?",
          a: "The rough square footage, photos of the floor, the type of traffic and equipment, any spills or chemicals, your operating hours, and how long the space can be out of use.",
        },
        {
          q: "What finish options are there for a commercial floor?",
          a: "Solid color, decorative flake and metallic finishes. The color catalog shows the nine flake blends we offer. We help you choose based on the space and how it is used.",
        },
        {
          q: "Which towns do you serve for commercial flooring?",
          a: "Fusion Floors is based in Sparta and serves La Crosse, Onalaska, Holmen, West Salem and Tomah. If your town is not on that list, call anyway.",
        },
        {
          q: "Who does the work?",
          a: "Fusion Floors is owned and run by two brothers. The people you talk to are the ones who prep the concrete, make the repairs and install the coating.",
        },
      ],
      imageSrc: "/images/service-commercial-epoxy.jpg",
    },
    {
      id: "patio-outdoor-coatings",
      slug: "patio-outdoor-coatings",
      number: "04",
      title: "Patio & Outdoor Coatings",
      seoTitle: "Patio & Outdoor Coatings in Western WI",
      h1: "Patio & Outdoor Concrete Coatings",
      shortDescription:
        "Durable, slip-resistant concrete coatings for patios, walkways, steps, and outdoor living spaces.",
      metaDescription:
        "Patio, walkway and outdoor step coatings in Sparta, La Crosse and Western Wisconsin, with slip-resistant texture for sun, snow and freeze-thaw. Free estimates.",
      description: [
        "Patios, walkways, and exterior steps have to handle sun, rain, snow, freeze-thaw cycles, and the grit that comes with a Wisconsin winter. We install outdoor concrete coating systems selected for exterior exposure, traction, and the way you use the space.",
        "A properly prepared and coated surface is easier to clean, more comfortable to live with, and gives worn concrete a finished look. We assess the slab, repair damage where appropriate, and help you choose a texture and color that work with your home and outdoor space.",
        "If the project includes a garage or basement as well as outdoor concrete, list each surface separately. Indoor and outdoor concrete face different conditions and can need different prep and a different coating.",
      ],
      included: [
        "An outdoor assessment of the concrete, drainage, exposure, cracks and any existing coating",
        "Mechanical surface preparation, with suitable cracks or damaged areas repaired",
        "An exterior-suitable coating system in the color and slip-resistant texture you choose",
        "Cure time before the patio, walkway or steps return to normal use",
        "A free estimate",
      ],
      whoItsFor: [
        "Worn, stained or hard-to-clean patio concrete",
        "Peeling paint or a failed coating on an outdoor surface",
        "Walkways and exterior steps that get wet, snowy or icy",
        "Outdoor living areas that need a more finished, slip-resistant surface",
      ],
      priceGuide:
        "The same factors apply to most floors. Our guide explains them: [How Much Does an Epoxy Garage Floor Cost in Western Wisconsin?](/blog/epoxy-garage-floor-cost-western-wisconsin).",
      process: [
        {
          step: "Outdoor assessment",
          detail:
            "We inspect the concrete, drainage, exposure, cracks, and existing coatings before recommending a system.",
        },
        {
          step: "Surface prep & repair",
          detail:
            "The surface is mechanically prepared and suitable cracks or damaged areas are repaired for reliable adhesion.",
        },
        {
          step: "Coating & texture",
          detail:
            "An exterior-suitable coating system is applied with the selected color and slip-resistant texture.",
        },
        {
          step: "Final cure",
          detail:
            "The coating cures before the patio, walkway, or steps return to normal use.",
        },
      ],
      costFactors: [
        "Square footage",
        "Condition of the concrete and repairs needed",
        "Surface layout, steps, edges, and existing coating removal",
        "Selected color, texture, and coating system",
      ],
      signsYouNeedThis: [
        "Worn, stained, or hard-to-clean patio concrete",
        "Peeling paint or a failed coating on an outdoor surface",
        "An outdoor living area that needs a more finished, slip-resistant surface",
      ],
      recentProject: null as RecentProject | null,
      faq: [
        {
          q: "Can concrete coatings be used outdoors in Wisconsin?",
          a: "Yes, when the coating system is selected for exterior exposure and the concrete is prepared correctly. We assess sun, moisture, drainage, and freeze-thaw conditions before recommending a system for your patio or walkway.",
        },
        {
          q: "Will an outdoor coating be slippery when wet?",
          a: "Outdoor surfaces can be finished with added texture for better traction. We'll recommend a slip-resistant finish based on whether the area is a patio, walkway, or set of steps.",
        },
        {
          q: "Which outdoor surfaces can be coated?",
          a: "Patios, walkways, exterior steps and other outdoor living spaces. Include photos that show edges, drainage and worn areas when you ask for an estimate.",
        },
        {
          q: "What affects the cost of a patio coating?",
          a: "Square footage, the condition of the concrete and repairs needed, the layout including steps and edges, removal of any existing coating, and the color, texture and coating system you choose.",
        },
        {
          q: "How should I prepare for an outdoor coating estimate?",
          a: "Send photos of the whole surface and close-ups of cracks, peeling or worn spots. Mention drainage, where water collects, and any paint or old coating on the concrete.",
        },
        {
          q: "Which towns do you serve for patio and outdoor coatings?",
          a: "Fusion Floors is based in Sparta and serves La Crosse, Onalaska, Holmen, West Salem and Tomah.",
        },
      ],
      imageSrc: "/images/work-four.jpg",
    },
  ],

  flakeColorSprite: "/images/flake-color-catalogue.jpg",
  flakeColors: [
    { name: "Domino", column: 0, row: 0 },
    { name: "Tidal Wave", column: 1, row: 0 },
    { name: "Gravel", column: 2, row: 0 },
    { name: "Creekbed", column: 0, row: 1 },
    { name: "Outback", column: 1, row: 1 },
    { name: "Shoreline", column: 2, row: 1 },
    { name: "Wombat", column: 0, row: 2 },
    { name: "Orbit", column: 1, row: 2 },
    { name: "Nightfall", column: 2, row: 2 },
  ],

  // Existing published service areas; do not add towns without owner confirmation.
  locations: [
    {
      slug: "sparta",
      name: "Sparta",
      state: "WI",
      seoTitle: "Epoxy & Garage Floor Coatings in Sparta, WI",
      h1: "Epoxy Floor Coatings in Sparta, WI",
      metaDescription:
        "Epoxy and garage floor coatings in Sparta, WI, home of Fusion Floors. Garage, basement, patio and commercial concrete coatings from a local crew. Free estimates.",
      blurb:
        "Fusion Floors is based in Sparta and coats garages, basements, patios, outdoor spaces, and commercial floors here and across Western Wisconsin.",
      body: [
        "Fusion Floors is based in Sparta, so projects in town do not start with a drive from another city. Around Sparta are smaller communities such as Angelo to the north, Rockland to the south, and Bangor to the west, with Fort McCoy to the east along I-90.",
        "The floors we coat in Sparta are the services on this site: garage floors, basements, patios and other outdoor concrete, and commercial or shop floors. An estimate starts with how you use the space and the condition of the slab.",
        "West Salem is about 15 miles west on I-90, and Tomah is about 20 miles east. Onalaska is about 25 miles west. La Crosse and Holmen are about 30 miles west, with Holmen north of Onalaska. Each of those cities has its own page.",
      ],
      faq: [
        {
          q: "Is Fusion Floors based in Sparta?",
          a: "Yes. Fusion Floors is based in Sparta, Wisconsin, and also serves La Crosse, Onalaska, Holmen, Tomah, and West Salem.",
        },
        {
          q: "What floor coatings do you install in Sparta?",
          a: "Garage floor epoxy, basement floor coatings, patio and outdoor concrete coatings, and commercial coatings. Each service has its own page with the process and what to send for an estimate.",
        },
        {
          q: "How far are the other service areas from Sparta?",
          a: "West Salem is about 15 miles west and Tomah is about 20 miles east, both on I-90. Onalaska is about 25 miles west. La Crosse and Holmen are about 30 miles west.",
        },
        {
          q: "How do I request a Sparta estimate?",
          a: "Call or text (608) 633-4920, email fusionfloorsff@gmail.com, or use the contact form. Estimates are free.",
        },
      ],
      nearby: ["west-salem", "tomah", "la-crosse"],
      // Optional — falls back to the hero poster image if unset. Add a
      // real jobsite photo from Sparta specifically when you have one.
      imageSrc: undefined as string | undefined,
      neighborhoods: [] as string[],
      localConditions: [
        "Fusion Floors is based in Sparta. For a garage floor estimate, tell us about winter salt buildup, peeling paint and any cracks so preparation can be included in the project discussion.",
        "Planning a basement renovation as well as a garage coating? Describe each slab separately: basement moisture, garage traffic and the intended use of each space affect the choice of finish.",
      ],
      sections: [
        {
          heading: "Epoxy flooring in Sparta, from a Sparta-based crew",
          paragraphs: [
            "Fusion Floors is based in Sparta, Wisconsin, and is run by two brothers. Sparta jobs do not start with a drive from another city, and the people who quote the floor are the ones who grind, repair and coat it.",
            "Most Sparta requests are for one of four things: a garage floor, a basement floor, a patio or other outdoor concrete, or a commercial or shop floor. An estimate starts with how you use the space and what shape the slab is in.",
          ],
        },
        {
          heading: "Floor coating services in Sparta",
          items: [
            {
              label: "Garage floor epoxy in Sparta",
              href: "/services/garage-floor-epoxy",
              text: "diamond-ground prep, crack and pit repair, an epoxy base with flake or solid color, and a polyaspartic topcoat.",
            },
            {
              label: "Basement epoxy flooring in Sparta",
              href: "/services/basement-epoxy",
              text: "moisture levels checked first, then prep and an epoxy system suited to basement conditions.",
            },
            {
              label: "Patio and outdoor coatings in Sparta",
              href: "/services/patio-outdoor-coatings",
              text: "patios, walkways and exterior steps, with a slip-resistant texture.",
            },
            {
              label: "Commercial epoxy flooring in Sparta",
              href: "/services/commercial-epoxy",
              text: "shops, retail and warehouse floors, scheduled around your operating hours.",
            },
          ],
        },
        {
          heading: "Planning a Sparta garage or basement",
          paragraphs: [
            "For a garage, tell us about winter salt buildup, peeling paint and any cracks. For a basement, tell us about damp areas or old paint. If you are coating both, describe each slab separately, because basement moisture and garage traffic call for different choices.",
          ],
        },
        {
          heading: "Helpful guides",
          paragraphs: [
            "See finished floors on [our work page](/work), browse flake blends in the [color catalog](/color-catalog), and read [How Much Does an Epoxy Garage Floor Cost in Western Wisconsin?](/blog/epoxy-garage-floor-cost-western-wisconsin) and [Epoxy Garage Floors in Western Wisconsin Winters](/blog/epoxy-garage-floors-western-wisconsin-winters).",
          ],
        },
      ],
      recentProject: null as RecentProject | null,
      testimonial: null as Testimonial | null,
    },
    {
      slug: "la-crosse",
      name: "La Crosse",
      state: "WI",
      seoTitle: "Epoxy & Garage Floor Coating, La Crosse WI",
      h1: "Epoxy Floor Coatings in La Crosse, WI",
      metaDescription:
        "Epoxy and garage floor coatings in La Crosse, WI, about 30 miles west of our Sparta base. Garages, basements, patios and commercial floors. Free estimates.",
      blurb:
        "Fusion Floors coats garages, basements, patios, outdoor spaces, and commercial floors in La Crosse, about 30 miles west of our Sparta base.",
      body: [
        "La Crosse is about 30 miles west of our Sparta base, a direct drive on I-90. The city includes neighborhoods such as the North Side, the South Side, and downtown, plus French Island in the Town of Campbell. Onalaska and Holmen are just to the north.",
        "In La Crosse we coat garage floors, basements, patios and other outdoor concrete, and commercial floors such as shops and retail spaces. Those are the same four services listed on this site. Share how the space is used and the condition of the concrete when you ask for an estimate.",
        "Onalaska and Holmen sit just north of the city. West Salem is on I-90 between La Crosse and Sparta. Use the city pages linked on this page if the project is in one of those towns rather than in La Crosse itself.",
      ],
      faq: [
        {
          q: "How far is La Crosse from your Sparta base?",
          a: "La Crosse is about 30 miles west of Sparta on I-90.",
        },
        {
          q: "Which parts of the La Crosse area do you publish as service areas?",
          a: "La Crosse, Onalaska, Holmen, and West Salem each have a page. Sparta, where we are based, and Tomah are farther east on I-90.",
        },
        {
          q: "What kinds of floors do you coat in La Crosse?",
          a: "Garage floors, basements, patios and outdoor concrete, and commercial floors such as shops and retail spaces.",
        },
        {
          q: "How do I get a free estimate in La Crosse?",
          a: "Call (608) 633-4920 or send the details through the contact form. Include the neighborhood and what the floor is used for.",
        },
      ],
      nearby: ["onalaska", "holmen", "west-salem"],
      imageSrc: undefined as string | undefined,
      neighborhoods: [] as string[],
      localConditions: [
        "For a La Crosse basement with an older or previously painted slab, share photos of the existing finish and any damp areas. Surface condition and moisture concerns matter more than choosing a color first.",
        "If your garage is detached or unheated, mention that when requesting an estimate. Concrete temperature and the selected coating affect installation timing and cure time.",
        "For a retail or shop floor in La Crosse, include the space’s operating hours and typical traffic so the estimate can account for access and return to service.",
      ],
      sections: [
        {
          heading: "Garage and basement floor coatings in La Crosse",
          paragraphs: [
            "La Crosse is the largest city in Fusion Floors' service area, about 30 miles west of our Sparta base on I-90. We coat garage floors, basements, patios and other outdoor concrete, and commercial floors such as shops and retail spaces in La Crosse.",
            "La Crosse searches often name the garage specifically, so here is the short version: a Fusion Floors garage floor is diamond ground, cracks and pits are filled, an epoxy base coat goes down with flake or solid color if you choose it, and a polyaspartic topcoat finishes it.",
          ],
        },
        {
          heading: "Floor coating services in La Crosse",
          items: [
            {
              label: "Garage floor epoxy in La Crosse",
              href: "/services/garage-floor-epoxy",
              text: "for attached, detached and unheated garages; mention which yours is.",
            },
            {
              label: "Basement epoxy flooring in La Crosse",
              href: "/services/basement-epoxy",
              text: "for older or previously painted slabs; send photos of the finish and any damp areas.",
            },
            {
              label: "Patio and outdoor coatings in La Crosse",
              href: "/services/patio-outdoor-coatings",
              text: "for patios, walkways and exterior steps.",
            },
            {
              label: "Commercial epoxy flooring in La Crosse",
              href: "/services/commercial-epoxy",
              text: "for retail and shop floors; include operating hours and typical traffic.",
            },
          ],
        },
        {
          heading: "What to send with a La Crosse estimate",
          paragraphs: [
            "Photos help most. For a basement, include the existing finish and any damp areas, because surface condition and moisture matter more than color. For a detached or unheated garage, say so, because concrete temperature and the chosen coating affect installation timing and cure time. Include the neighborhood and what the floor is used for.",
          ],
        },
        {
          heading: "Helpful guides",
          paragraphs: [
            "Read [How Much Does an Epoxy Garage Floor Cost in Western Wisconsin?](/blog/epoxy-garage-floor-cost-western-wisconsin) before comparing quotes, and see finished work on [our work page](/work). If you are weighing coating types, read [Epoxy vs. Polyaspartic vs. Polyurea for Wisconsin Garages](/blog/epoxy-vs-polyaspartic-vs-polyurea-wisconsin-garages). Nearby pages: [Onalaska](/locations/onalaska) and [Holmen](/locations/holmen).",
          ],
        },
      ],
      recentProject: null as RecentProject | null,
      testimonial: null as Testimonial | null,
    },
    {
      slug: "onalaska",
      name: "Onalaska",
      state: "WI",
      seoTitle: "Epoxy & Garage Floor Coatings, Onalaska WI",
      h1: "Epoxy Floor Coatings in Onalaska, WI",
      metaDescription:
        "Epoxy and garage floor coatings in Onalaska, WI, near Lake Onalaska. Garage, basement, patio and commercial concrete coatings from Fusion Floors. Free estimates.",
      blurb:
        "Fusion Floors coats garages, basements, patios, outdoor spaces, and commercial floors in Onalaska, about 25 miles west of Sparta.",
      body: [
        "Onalaska is about 25 miles west of Sparta, between West Salem and La Crosse, along Lake Onalaska. Local areas include the village center along Main Street, the Sand Lake area, and Brice Prairie to the north.",
        "The floors we coat in Onalaska are garage floor coatings, basement epoxy, patio and outdoor concrete, and commercial floors. A larger attached garage and a smaller utility space can need different prep, so photos of the slab help the estimate.",
        "Holmen is the next town north, La Crosse is south, and West Salem is east on the way back to Sparta. All three are a short drive from Onalaska, and each has its own page.",
      ],
      faq: [
        {
          q: "How far is Onalaska from Sparta?",
          a: "Onalaska is about 25 miles west of Sparta, between West Salem and La Crosse.",
        },
        {
          q: "Do you coat garages and basements in Onalaska?",
          a: "Yes. Garage floor coatings and basement epoxy are both services we install in Onalaska, along with patio, outdoor, and commercial concrete coatings.",
        },
        {
          q: "Which nearby cities have their own pages?",
          a: "Holmen is north of Onalaska, La Crosse is south, and West Salem is east toward Sparta.",
        },
        {
          q: "What should I include with an Onalaska estimate request?",
          a: "Floor dimensions and photos of tire marks, stains, or existing paint help. Also say whether the garage is heated and when you need to park on the floor again.",
        },
      ],
      nearby: ["holmen", "la-crosse", "west-salem"],
      imageSrc: undefined as string | undefined,
      neighborhoods: [] as string[],
      localConditions: [
        "When planning an Onalaska garage floor coating, send the floor dimensions and photos of tire marks, stains or existing paint. A larger attached garage may need different preparation from a smaller utility space.",
        "Compare solid color and decorative flake finishes with the way you use the garage. Parking, storage and workshop areas can have different cleanup and appearance priorities.",
        "Let us know whether the garage is heated and when you need vehicle access again. Those details help frame the installation and curing discussion.",
      ],
      sections: [
        {
          heading: "Epoxy and garage floor coatings in Onalaska",
          paragraphs: [
            "Onalaska sits about 25 miles west of Sparta, between West Salem and La Crosse along Lake Onalaska. Fusion Floors coats garage floors, basements, patios and outdoor concrete, and commercial floors in Onalaska.",
            "Garages are a common Onalaska request. A larger attached garage and a smaller utility space can need different prep, so photos of the slab help the estimate more than a description alone.",
          ],
        },
        {
          heading: "Floor coating services in Onalaska",
          items: [
            {
              label: "Garage floor epoxy in Onalaska",
              href: "/services/garage-floor-epoxy",
              text: "compare solid color and decorative flake with how you use the garage.",
            },
            {
              label: "Basement epoxy flooring in Onalaska",
              href: "/services/basement-epoxy",
              text: "a finished, easy-to-clean surface for a basement living space, gym or workshop.",
            },
            {
              label: "Patio and outdoor coatings in Onalaska",
              href: "/services/patio-outdoor-coatings",
              text: "outdoor concrete finished for exposure and traction.",
            },
            {
              label: "Commercial epoxy flooring in Onalaska",
              href: "/services/commercial-epoxy",
              text: "business floors planned around access and return to service.",
            },
          ],
        },
        {
          heading: "Choosing a finish for an Onalaska garage",
          paragraphs: [
            "Parking, storage and workshop areas have different cleanup and appearance priorities. Solid color gives a uniform look, decorative flake helps hide dust and small marks, and metallic gives a flowing, high-gloss look. The [color catalog](/color-catalog) shows the nine flake blends. Let us know whether the garage is heated and when you need vehicle access again.",
          ],
        },
        {
          heading: "Helpful guides",
          paragraphs: [
            "The gallery on [our work page](/work) includes a full flake garage floor in Onalaska. For winter care, read [Epoxy Garage Floors in Western Wisconsin Winters](/blog/epoxy-garage-floors-western-wisconsin-winters).",
          ],
        },
      ],
      recentProject: null as RecentProject | null,
      testimonial: null as Testimonial | null,
    },
    {
      slug: "holmen",
      name: "Holmen",
      state: "WI",
      seoTitle: "Epoxy & Garage Floor Coatings in Holmen, WI",
      h1: "Epoxy Floor Coatings in Holmen, WI",
      metaDescription:
        "Epoxy and garage floor coatings in Holmen, WI, in the La Crosse area. Garage, basement, patio, shop and commercial floors from Fusion Floors. Free estimates.",
      blurb:
        "Fusion Floors serves Holmen, about 30 miles west of Sparta, with coatings for garages, basements, patios, outdoor spaces, shops, and commercial floors.",
      body: [
        "Holmen is about 30 miles west of Sparta, north of Onalaska in the La Crosse area. The village sits along Halfway Creek, with Onalaska and Brice Prairie to the south and La Crosse a short drive farther south.",
        "In Holmen we coat garages, basements, patios, walkways, and shop or commercial concrete. If a project includes both an indoor floor and outdoor concrete, list each surface. They can need different prep and a different coating.",
        "The drive from Sparta is west on I-90 toward the La Crosse area, then north into Holmen. West Salem and Onalaska are on that same corridor, closer to the interstate.",
      ],
      faq: [
        {
          q: "How far is Holmen from Sparta?",
          a: "Holmen is about 30 miles west of Sparta, north of Onalaska in the La Crosse area.",
        },
        {
          q: "What concrete do you coat in Holmen?",
          a: "Garages, basements, patios, walkways, and shop or commercial floors. List indoor and outdoor concrete separately when both are part of the project.",
        },
        {
          q: "Which neighboring cities do you also serve?",
          a: "Onalaska and La Crosse are the closest published service areas. West Salem and Sparta are back east on I-90.",
        },
        {
          q: "What should a Holmen garage estimate mention about winter?",
          a: "Tell us about road salt, slush, and whether the garage is heated. Those details are part of choosing a finish.",
        },
        {
          q: "Do you install concrete floor coatings in Holmen?",
          a: "Yes. Fusion Floors installs concrete floor coatings in Holmen for garages, basements, patios, walkways, and shop or commercial floors.",
        },
      ],
      nearby: ["onalaska", "la-crosse", "west-salem"],
      imageSrc: undefined as string | undefined,
      neighborhoods: [] as string[],
      localConditions: [
        "A Holmen garage or shop estimate should start with the slab, not just its square footage. Include close-up photos of cracks, pitting and previous coatings along with an overall view.",
        "If the project includes both indoor and outdoor concrete, list each surface separately. A garage, patio and walkway may need different preparation and coating choices.",
        "Tell us about road salt, slush and cleaning routines when discussing a garage finish, and whether the space is heated during colder months.",
      ],
      sections: [
        {
          heading: "Concrete floor coatings in Holmen",
          paragraphs: [
            "Holmen is about 30 miles west of Sparta, north of Onalaska in the La Crosse area. Fusion Floors coats garages, basements, patios, walkways, and shop or commercial concrete in Holmen.",
            "Holmen searches use several names for the same job, including epoxy floors, concrete floor coatings and garage floor coatings. Whatever you call it, the job starts with the slab: its condition, any old coating, and how the space is used.",
          ],
        },
        {
          heading: "Floor coating services in Holmen",
          items: [
            {
              label: "Garage floor epoxy in Holmen",
              href: "/services/garage-floor-epoxy",
              text: "tell us about road salt, slush, cleaning routines and whether the garage is heated.",
            },
            {
              label: "Basement epoxy flooring in Holmen",
              href: "/services/basement-epoxy",
              text: "moisture checked before a coating system is chosen.",
            },
            {
              label: "Patio and outdoor coatings in Holmen",
              href: "/services/patio-outdoor-coatings",
              text: "patios and walkways assessed for drainage and exposure.",
            },
            {
              label: "Commercial and shop floor coatings in Holmen",
              href: "/services/commercial-epoxy",
              text: "shop floors assessed for traffic and spills.",
            },
          ],
        },
        {
          heading: "Start with the slab, not the square footage",
          paragraphs: [
            "For a Holmen garage or shop, include close-up photos of cracks, pitting and previous coatings along with an overall view. If the project includes both indoor and outdoor concrete, list each surface separately, because a garage, a patio and a walkway may need different preparation and coating choices.",
          ],
        },
        {
          heading: "Helpful guides",
          paragraphs: [
            "Read [How Much Does an Epoxy Garage Floor Cost in Western Wisconsin?](/blog/epoxy-garage-floor-cost-western-wisconsin), and see nearby [Onalaska](/locations/onalaska) and [La Crosse](/locations/la-crosse).",
          ],
        },
      ],
      recentProject: null as RecentProject | null,
      testimonial: null as Testimonial | null,
    },
    {
      slug: "tomah",
      name: "Tomah",
      state: "WI",
      seoTitle: "Epoxy & Garage Floor Coatings in Tomah, WI",
      h1: "Epoxy Floor Coatings in Tomah, WI",
      metaDescription:
        "Epoxy and garage floor coatings in Tomah, WI, about 20 miles east of Sparta on I-90. Garage, basement, patio, shop and commercial floors. Free estimates.",
      blurb:
        "Fusion Floors installs coatings in Tomah, about 20 miles east of Sparta, for garages, basements, patios, outdoor spaces, shops, and commercial floors.",
      body: [
        "Tomah is about 20 miles east of Sparta on I-90, near where I-90 and I-94 meet. Fort McCoy lies between Tomah and Sparta. Oakdale is farther east on I-90, and Warrens is north of town.",
        "Projects in Tomah include garage floors, basement coatings, patio and outdoor concrete, and commercial or shop floors. For a shop or retail floor, include the type of traffic, any equipment or spills, and how long the space can be out of use.",
        "Sparta is the next published service area to the west. West Salem, Onalaska, Holmen, and La Crosse continue west along I-90 if the floor is on that side of the region.",
      ],
      faq: [
        {
          q: "How far is Tomah from Sparta?",
          a: "Tomah is about 20 miles east of Sparta on I-90.",
        },
        {
          q: "Do you coat commercial floors in Tomah?",
          a: "Yes. Commercial epoxy is one of the services available in Tomah, along with garage, basement, patio, and outdoor coatings. Include traffic, equipment, and any downtime limits with the request.",
        },
        {
          q: "Which city pages are west of Tomah?",
          a: "Sparta is about 20 miles west. Farther west on I-90 are West Salem, then Onalaska, Holmen, and La Crosse.",
        },
        {
          q: "Can one Tomah estimate cover a garage and a basement?",
          a: "Yes. Describe each area and send photos. A residential request can include the garage, the basement, and outdoor concrete.",
        },
        {
          q: "Can you coat a shop floor in Tomah?",
          a: "Yes. Commercial epoxy flooring covers shop and retail floors in Tomah. Include traffic, equipment, spills and how long the space can be out of use.",
        },
      ],
      nearby: ["sparta", "west-salem"],
      imageSrc: undefined as string | undefined,
      neighborhoods: [] as string[],
      localConditions: [
        "For a Tomah shop or commercial floor, include the type of traffic, equipment and spills the surface handles. A service area and a customer-facing retail floor have different priorities.",
        "Share operating hours, access constraints and how long the space can be out of use. Installation and curing need to be planned before moving stock or equipment.",
        "Residential projects in Tomah can include garage, basement and outdoor concrete. Send photos of each area and describe the intended use when requesting an estimate.",
      ],
      sections: [
        {
          heading: "Epoxy floor coatings in Tomah, for homes and shops",
          paragraphs: [
            "Tomah is about 20 miles east of Sparta on I-90, near where I-90 and I-94 meet. Fusion Floors installs coatings in Tomah for garage floors, basements, patio and outdoor concrete, and commercial or shop floors.",
            "Tomah is the only town besides Sparta with a commercial review on our site, from a business owner in Tomah. You can read it with the other reviews on [our work page](/work).",
          ],
        },
        {
          heading: "Floor coating services in Tomah",
          items: [
            {
              label: "Garage floor epoxy in Tomah",
              href: "/services/garage-floor-epoxy",
              text: "residential garage floors, prepped by diamond grinding.",
            },
            {
              label: "Basement epoxy flooring in Tomah",
              href: "/services/basement-epoxy",
              text: "can be quoted together with a garage or outdoor concrete.",
            },
            {
              label: "Patio and outdoor coatings in Tomah",
              href: "/services/patio-outdoor-coatings",
              text: "patios, walkways and steps with slip-resistant texture.",
            },
            {
              label: "Commercial epoxy flooring in Tomah",
              href: "/services/commercial-epoxy",
              text: "shop and retail floors; include traffic, equipment, spills and downtime limits.",
            },
          ],
        },
        {
          heading: "Planning a shop or commercial floor in Tomah",
          paragraphs: [
            "A service area and a customer-facing retail floor have different priorities. Share operating hours, access constraints and how long the space can be out of use, so installation and curing are planned before stock or equipment is moved. Residential projects can include the garage, basement and outdoor concrete in one request; send photos of each area.",
          ],
        },
        {
          heading: "Helpful guides",
          paragraphs: [
            "Read [How Much Does an Epoxy Garage Floor Cost in Western Wisconsin?](/blog/epoxy-garage-floor-cost-western-wisconsin). Nearby: [Sparta](/locations/sparta).",
          ],
        },
      ],
      recentProject: null as RecentProject | null,
      testimonial: null as Testimonial | null,
    },
    {
      slug: "west-salem",
      name: "West Salem",
      state: "WI",
      seoTitle: "Epoxy & Garage Floor Coating, West Salem WI",
      h1: "Epoxy Floor Coatings in West Salem, WI",
      metaDescription:
        "Epoxy and garage floor coatings in West Salem, WI, on I-90 between Sparta and La Crosse. Garages, workshops, outbuildings, basements and patios. Free estimates.",
      blurb:
        "Fusion Floors serves West Salem, about 15 miles west of Sparta on I-90, with coatings for garages, basements, patios, outdoor spaces, shops, and outbuildings.",
      body: [
        "West Salem is about 15 miles west of Sparta on I-90, between Sparta and the La Crosse area. Bangor is the next community east, back toward Sparta. Lake Neshonoc is on the west side of the village, with La Crosse and Onalaska farther west.",
        "Floors we coat in West Salem include garages, workshops, and outbuildings, plus basements, patios, and exterior steps. Say what uses the floor — cars, tools, storage, or other equipment — and whether the space is heated.",
        "From West Salem, Sparta is about 15 miles east on I-90. La Crosse, Onalaska, and Holmen are west and north. Each of those cities has its own page.",
      ],
      faq: [
        {
          q: "How far is West Salem from Sparta?",
          a: "West Salem is about 15 miles west of Sparta on I-90.",
        },
        {
          q: "What do you install in West Salem?",
          a: "Coatings for garages, basements, patios, outdoor steps, shops, and outbuildings.",
        },
        {
          q: "Is West Salem between Sparta and La Crosse?",
          a: "Yes. West Salem is on I-90 between Sparta to the east and La Crosse, Onalaska, and Holmen to the west.",
        },
        {
          q: "What should I mention about an unheated garage or outbuilding?",
          a: "Say if the space is unheated and whether paint or a sealer is already on the concrete. Slab condition and temperature affect prep and when the coating can be installed.",
        },
        {
          q: "What garage floor finishes can I choose in West Salem?",
          a: "Solid color, decorative flake in nine blends, and metallic finishes. The color catalog shows the flake blends.",
        },
      ],
      nearby: ["sparta", "la-crosse", "onalaska"],
      imageSrc: undefined as string | undefined,
      neighborhoods: [] as string[],
      localConditions: [
        "For a West Salem garage, workshop or outbuilding, describe what uses the floor: passenger vehicles, tools, storage or other equipment. The intended use helps guide the concrete coating discussion.",
        "Mention unheated spaces and any existing paint or sealer before scheduling. The slab condition and temperature affect preparation and installation timing.",
        "For a patio or exterior steps, include photos showing the edges, drainage and worn areas. Outdoor concrete needs a finish selected for exposure and traction.",
      ],
      sections: [
        {
          heading: "Garage, workshop and outbuilding floors in West Salem",
          paragraphs: [
            "West Salem is about 15 miles west of Sparta on I-90, between Sparta and the La Crosse area. Fusion Floors coats garages, workshops and outbuildings in West Salem, plus basements, patios and exterior steps.",
            "West Salem pages already show up for searches about clear, solid color and flake garage floor systems. Fusion Floors offers solid color, decorative flake in nine blends, and metallic finishes. A clear coat on its own is not a finish we list, so ask during the estimate if that is what you have in mind.",
          ],
        },
        {
          heading: "Floor coating services in West Salem",
          items: [
            {
              label: "Garage floor epoxy in West Salem",
              href: "/services/garage-floor-epoxy",
              text: "for garages, workshops and outbuildings; say what uses the floor.",
            },
            {
              label: "Basement epoxy flooring in West Salem",
              href: "/services/basement-epoxy",
              text: "basement concrete prepared and coated for interior use.",
            },
            {
              label: "Patio and outdoor coatings in West Salem",
              href: "/services/patio-outdoor-coatings",
              text: "patios and exterior steps; photos of edges, drainage and worn areas help.",
            },
            {
              label: "Commercial floor coating in West Salem",
              href: "/services/commercial-epoxy",
              text: "shop floors, with traffic and equipment described up front.",
            },
          ],
        },
        {
          heading: "Unheated spaces and existing coatings",
          paragraphs: [
            "Say what uses the floor, such as passenger vehicles, tools, storage or other equipment. Mention if the space is unheated and whether paint or a sealer is already on the concrete, because slab condition and temperature affect preparation and installation timing.",
          ],
        },
        {
          heading: "Helpful guides",
          paragraphs: [
            "See [our work page](/work) for finished flake floors, and read [How Much Does an Epoxy Garage Floor Cost in Western Wisconsin?](/blog/epoxy-garage-floor-cost-western-wisconsin). For how epoxy, polyaspartic, and polyurea compare on a garage floor, read [Epoxy vs. Polyaspartic vs. Polyurea for Wisconsin Garages](/blog/epoxy-vs-polyaspartic-vs-polyurea-wisconsin-garages). Nearby: [Sparta](/locations/sparta) and [Onalaska](/locations/onalaska).",
          ],
        },
      ],
      recentProject: null as RecentProject | null,
      testimonial: null as Testimonial | null,
    },
  ],

  fieldVideos: [
    {
      videoSrc: "/videos/field-one.mp4",
      label: "Commercial Top Coat",
    },
    {
      videoSrc: "/videos/field-two.mp4",
      label: "Garage Top Coat",
    },
    {
      videoSrc: "/videos/field-three.mp4",
      label: "Flake Broadcast",
    },
    {
      videoSrc: "/videos/field-four.mp4",
      label: "Base Coat Pour",
    },
  ],

  gallery: [
    {
      imageSrc: "/images/work-one.jpg",
      category: "Garage",
      caption: "Full flake system, Onalaska",
      alt: "Garage floor with a full flake epoxy system in Onalaska",
    },
    {
      imageSrc: "/images/work-two.jpg",
      category: "Outdoor",
      caption: "Creekbed finish, walkway and stairs",
      alt: "Outdoor walkway and stairs with a Creekbed flake finish",
    },
    {
      imageSrc: "/images/work-three.jpg",
      category: "Flake",
      caption: "Domino blend broadcast",
      alt: "Domino flake blend broadcast on a floor coating",
    },
    {
      imageSrc: "/images/work-four.jpg",
      category: "Patio",
      caption: "Outdoor Patio with Loon Flake",
      alt: "Outdoor patio with a Loon flake finish",
    },
    {
      imageSrc: "/images/work-five.jpg",
      category: "Basement",
      caption: "Finished basement flooring",
      alt: "Finished basement floor with an epoxy coating",
    },
    {
      imageSrc: "/images/work-six.jpg",
      category: "Flake",
      caption: "Opal flake blend",
      alt: "Opal flake blend on a coated floor",
    },
    {
      imageSrc: "/images/work-seven.jpg",
      category: "Garage",
      caption: "Loon flake finish",
      alt: "Garage floor with a Loon flake finish",
    },
    {
      imageSrc: "/images/work-eight.jpg",
      category: "Garage",
      caption: "Two-car garage full install",
      alt: "Two-car garage with a finished epoxy floor",
    },
    {
      imageSrc: "/images/work-nine.jpg",
      category: "Flake",
      caption: "Showroom-style flake floor",
      alt: "Showroom-style floor with a flake finish",
    },
  ],

  reviews: {
    eyebrow: "Owner feedback",
    heading: "Floors that earn their keep.",
    subhead:
      "What homeowners and business owners say after the tools are packed up and the floor goes to work.",
    // Demo reviews — replace with verified customer wording and names
    // before launch. Ratings must remain between 1 and 5.
    items: [
      {
        quote:
          "Had epoxy coatings done on both my basement and garage floors and couldn't be happier with the results. The work was excellent, but what really stood out was the communication. They kept me informed throughout the whole process, which in my experience is rare in the trades. Highly recommend if you're looking for quality work from people who actually follow through.",
        author: "Matt H.",
        project: "Garage Floor Epoxy Coating",
        location: "Sparta, WI",
        rating: 5,
      },
      {
        quote:
          "Their professional care in prepping and completion was most appreciated. They aren't just focused on getting the job done, they were particular in completing it correctly. Exceptional clean up. Along with there work skills they're upbeat attitude despite the HOT weather they were easy to work with. We absolutely love our new garage floor.",
        author: "Dolly S.",
        project: "Garage Floor Epoxy Coating",
        location: "La Crosse, WI",
        rating: 5,
      },
      {
        quote:
          "Without reservation, I would highly recommend Fusion Floors. Brothers Ethan and Emmett run a trustworthy professional business, and they genuinely care about the quality of their work and satisfying their customers. They are courteous, easy to work with, and a pleasure to do business with. I have already recommended Fusion Floors to several of my friends.",
        author: "Jerome and Pam L.",
        project: "Commercial coating",
        location: "Tomah, WI",
        rating: 5,
      },
    ] as Review[],
  },

  faq: [
    {
      q: "What areas do you serve?",
      a: "Fusion Floors is based in Sparta and serves Western Wisconsin — including La Crosse, Onalaska, Holmen, Tomah, and West Salem. If your town isn't on that list, call us anyway; we may still be able to help.",
    },
    {
      q: "How do I get a free estimate?",
      a: "Contact via phone, text, email, or Facebook Messenger — (608) 633-4920, fusionfloorsff@gmail.com.",
    },
    {
      q: "How much does epoxy flooring cost?",
      a: "It depends on square footage, the condition of your existing concrete, and the finish you choose — solid color, flake, or metallic. Most residential garage floors fall in a fairly predictable range, but we'll give you an exact number after seeing the space, not a ballpark over the phone.",
    },
    {
      q: "How long does epoxy flooring actually last?",
      a: "Floor life depends on surface preparation, the coating system, traffic and maintenance. Discuss the expected use of your space and care requirements when choosing a finish.",
    },
    {
      q: "How long does an installation take?",
      a: "Timing depends on floor size, repairs, the selected coating and curing conditions. Ask for a project schedule and separate return-to-use times for foot and vehicle traffic with your estimate.",
    },
    {
      q: "Should I install epoxy myself or hire a professional?",
      a: "DIY epoxy kits can work for a small, low-traffic space, but most peeling and bubbling floors we get called to fix started as a DIY job where the concrete wasn't properly ground first. Professional installation costs more upfront but avoids redoing the whole floor in a year or two.",
    },
  ],

  quoteForm: {
    heading: "Tell us about your floor.",
    subhead: "Send the details and we'll follow up. Free estimates.",
    serviceOptions: [
      "Garage Floor Epoxy",
      "Basement Floor Epoxy",
      "Commercial & Industrial Epoxy",
      "Patio & Outdoor Coatings",
      "Other",
    ],
    sourceOptions: [
      "Google search",
      "Facebook",
      "Instagram",
      "Referral from a friend",
      "Saw a truck or sign",
      "Repeat customer",
      "Other",
    ],
  },

  nav: [
    { label: "Home", href: "/" },
    { label: "About", href: "/about" },
    { label: "Services", href: "/services" },
    { label: "Color Catalog", href: "/color-catalog" },
    { label: "Locations", href: "/locations" },
    { label: "Work", href: "/work" },
    { label: "Blog", href: "/blog" },
    { label: "Contact", href: "/contact" },
  ],

  // Real posts only. An empty list keeps /blog out of the sitemap.
  posts: [
    {
      slug: "epoxy-vs-polyaspartic-vs-polyurea-wisconsin-garages",
      title: "Epoxy vs. Polyaspartic vs. Polyurea for Wisconsin Garages",
      seoTitle: "Epoxy vs. Polyaspartic vs. Polyurea",
      description:
        "Compare epoxy, polyaspartic, and polyurea garage floor coatings for Western Wisconsin winters: UV stability, cure time, concrete prep, hybrid systems, and what to ask before hiring.",
      publishedAt: "2026-12-21",
      image: {
        src: "/images/work-one.jpg",
        alt: "Garage floor with a full flake epoxy and polyaspartic coating system in Onalaska, Wisconsin",
        width: 960,
        height: 1279,
      },
      sections: [
        {
          heading: "The short answer",
          level: 2 as const,
          paragraphs: [
            "Epoxy, polyurea, and polyaspartic are three concrete coating chemistries, and polyaspartic is actually a specialized type of polyurea. Epoxy builds a thick, strong base coat on properly ground concrete, standard polyurea cures very fast but can yellow in sunlight, and polyaspartic stays UV-stable with strong chemical and hot-tire resistance. For many Wisconsin garages, a hybrid system that pairs an epoxy base coat with decorative flake and a polyaspartic topcoat gives you the strengths of both.",
            "If you are comparing quotes in [Sparta](/locations/sparta), [La Crosse](/locations/la-crosse), [Onalaska](/locations/onalaska), [Holmen](/locations/holmen), [West Salem](/locations/west-salem), or [Tomah](/locations/tomah), you will hear installers use all three names. Understanding what each layer actually does makes it much easier to compare estimates fairly.",
          ],
        },
        {
          heading: "Side-by-side comparison: epoxy vs. polyaspartic vs. polyurea",
          level: 2 as const,
          table: {
            headers: ["Feature", "Epoxy", "Standard Polyurea", "Polyaspartic (Aliphatic Polyurea)"],
            rows: [
              [
                "Chemistry",
                "Two-part epoxy resin + polyamine hardener",
                "Two-part fast-reacting polymer",
                "Specialized UV-stable subtype of polyurea",
              ],
              [
                "UV stability (sunlight)",
                "Can amber or chalk in direct sun without a UV-stable topcoat",
                "Can discolor in direct sunlight",
                "UV-stable; resists yellowing near open garage doors",
              ],
              [
                "Typical cure time (general industry)",
                "Longer cure; foot traffic ~24 hours, vehicle traffic up to a week for full epoxy systems (Concrete Network)",
                "Very fast; often return to service within 1 day",
                "Fast; typically return to service in 1 to 2 days",
              ],
              [
                "Working time during install",
                "Longer working time; easier to build thickness and hide minor slab flaws",
                "Very short (sometimes ~10 minutes); little room for error",
                "Short, though more forgiving than standard polyurea",
              ],
              [
                "Moisture sensitivity",
                "Requires clean, profiled, dry concrete",
                "Sensitive to high moisture vapor emission",
                "Cannot be installed over high moisture vapor transmission without addressing moisture",
              ],
              [
                "Common role in a garage system",
                "Thick, high-adhesion base coat and flake receiver",
                "Fast-cure base coat in 1-day systems",
                "Clear protective topcoat (or full system) for UV, salt, and hot-tire resistance",
              ],
            ],
          },
        },
        {
          heading: "What is an epoxy garage floor coating?",
          level: 2 as const,
          paragraphs: [
            "An epoxy garage floor coating is a two-part thermosetting resin system made by mixing an epoxy resin with a polyamine hardener. Once cured over diamond-ground concrete, it forms a dense, hard surface that resists vehicle traffic, oil, automotive fluids, and abrasion.",
            "According to [Concrete Network](https://www.concretenetwork.com/concrete/garage_floor/best-coating.html) (updated August 2024), epoxy can be applied thickly enough to help level minor imperfections in a concrete slab, and it gives installers a longer working window than fast-setting polyureas. The trade-offs with an all-epoxy system are longer cure times (often 24 hours for foot traffic and up to a week for vehicles), sensitivity to cold installation temperatures (typically not applied below 50 degrees F), and the risk of ambering if left exposed to direct sunlight without a UV-stable topcoat.",
          ],
        },
        {
          heading: "What is a polyurea garage floor coating?",
          level: 2 as const,
          paragraphs: [
            "A polyurea garage floor coating is a fast-reacting two-part polymer that hardens rapidly after mixing, sometimes in as little as 10 minutes. Because it stays slightly flexible after curing, it offers strong impact resistance and handles a wider range of application temperatures than traditional epoxy.",
            "One detail that often confuses homeowners comparing quotes: all polyaspartics are polyureas, but not all polyureas are polyaspartic. Standard aromatic polyureas can discolor when exposed to UV light from an open garage door or window. Their very short working time also leaves little room for error during installation.",
          ],
        },
        {
          heading: "What is a polyaspartic garage floor coating?",
          level: 2 as const,
          paragraphs: [
            "A polyaspartic coating is an aliphatic polyurea engineered to cure slightly slower than standard polyurea while staying UV-stable in direct sunlight. That makes it a popular choice for garage floors that see sun near the apron and for [patio and outdoor concrete coatings](/services/patio-outdoor-coatings).",
            "Polyaspartic coatings resist UV yellowing, hot-tire pickup, de-icing salt, and household chemicals. Like epoxy and standard polyurea, however, polyaspartic coatings are not a fix for wet concrete. Concrete Network notes that polyaspartics should not be installed over slabs with high moisture vapor emission rates, because trapped moisture can cause bubbling or peeling.",
          ],
        },
        {
          heading: "Why many installers pair an epoxy base with a polyaspartic topcoat",
          level: 2 as const,
          paragraphs: [
            "You do not always have to choose strictly between epoxy and polyaspartic. Many professional concrete coating installers combine them into a multi-coat hybrid system: an epoxy base coat that bonds deeply into diamond-ground concrete and holds the decorative flake broadcast, sealed under a clear polyaspartic topcoat.",
            "Bob Harris of the Decorative Concrete Institute, quoted in Concrete Network, puts it directly: \"Regardless of the system you use, it's a good idea to topcoat with a clear polyaspartic aliphatic polyurea. This will give you better chemical resistance, hot tire resistance, and UV stability. This topcoat also protects the decorative chips and ensures long-lasting performance and easy maintenance.\"",
            "That is the exact four-step system [Fusion Floors installs on garage floors](/services/garage-floor-epoxy):",
          ],
          list: {
            ordered: true,
            items: [
              "**Surface prep:** Diamond grinding to properly profile the concrete for adhesion.",
              "**Repair:** Filling cracks and pits in the slab before coating.",
              "**Base coat and finish:** Applying an epoxy base coat with a decorative flake broadcast (choose from nine blends in our [color catalog](/color-catalog)) or a solid color finish.",
              "**Topcoat and cure:** Sealing the floor with a polyaspartic topcoat and letting it cure before vehicle traffic returns.",
            ],
          },
          closing: [
            "Because the same Sparta-based crew handles prep, repair, and installation from start to finish, there is no handoff between a prep crew and a coating crew.",
          ],
        },
        {
          heading: "What matters most in Western Wisconsin garages",
          level: 2 as const,
          paragraphs: [
            "In Western Wisconsin, the label on the bucket matters less than how the slab is prepared and how the finished system handles local conditions:",
          ],
          list: {
            ordered: false,
            items: [
              "**Diamond grinding over acid etching:** Coating over smooth, sealed, or previously painted concrete is the most common reason garage floors peel. Mechanical diamond grinding opens the pores of the concrete so the base coat can bond.",
              "**Road salt, slush, and freeze-thaw cycles:** Cars drag brine, sand, and melting snow into garages from November through April. A sealed system with a polyaspartic topcoat keeps salty slush on the surface where you can squeegee or rinse it off instead of soaking into bare concrete. Read more in [Epoxy Garage Floors in Western Wisconsin Winters](/blog/epoxy-garage-floors-western-wisconsin-winters).",
              "**Sunlight at the garage door:** South- and west-facing garages get direct sun on the front few feet of the slab whenever the door is open. A UV-stable polyaspartic topcoat prevents that strip from yellowing over time.",
              "**Slab condition and budget:** Cracks, pitting, old paint, and total square footage drive the real cost more than marketing labels. For national ranges and what changes an estimate, see [How Much Does an Epoxy Garage Floor Cost in Western Wisconsin?](/blog/epoxy-garage-floor-cost-western-wisconsin).",
            ],
          },
        },
        {
          heading: "Questions to ask when comparing quotes",
          level: 2 as const,
          paragraphs: [
            "Before you pick a contractor in Sparta, La Crosse, Onalaska, Holmen, West Salem, or Tomah, ask every installer these five questions:",
          ],
          list: {
            ordered: true,
            items: [
              "**How do you prepare the concrete?** Look for mechanical diamond grinding, not acid washing or a quick sweep.",
              "**What is in each coat?** Ask specifically what is used for the base coat and what is used for the topcoat, rather than accepting a single brand name.",
              "**How do you handle existing paint, cracks, and pits?** Old paint or a failed DIY kit has to come off down to bare concrete before any new coating goes down.",
              "**When can I walk and park on the floor?** Cure times depend on the exact system and slab temperature, so get a clear return-to-service timeline in writing for your garage.",
              "**Who does the actual installation?** Confirm whether the same local crew handles prep, repair, and coating.",
            ],
          },
          closing: [
            "If you want to look at flake samples in person and get a straightforward quote for your garage, [request a free estimate](/contact) or call Fusion Floors at (608) 633-4920.",
          ],
        },
        {
          heading: "Epoxy, polyaspartic, and polyurea: quick answers",
          level: 2 as const,
        },
      ],
      faqs: [
        {
          question: "Is polyaspartic better than epoxy for a garage floor?",
          answer:
            "Neither is automatically better in every layer. Epoxy excels as a thick, high-bond base coat on diamond-ground concrete, while polyaspartic excels as a UV-stable, chemical- and hot-tire-resistant topcoat. Pairing an epoxy base coat with a polyaspartic topcoat gives most Wisconsin garages the best properties of both materials.",
        },
        {
          question: "What is the difference between polyurea and polyaspartic?",
          answer:
            "Polyaspartic is a subtype of polyurea. Standard polyurea cures extremely fast and can yellow in direct sunlight, while polyaspartic is an aliphatic polyurea formulated to resist UV yellowing and give installers a slightly longer working window.",
        },
        {
          question: "Does Fusion Floors install polyaspartic garage floor coatings?",
          answer:
            "Fusion Floors installs a multi-coat garage floor system that uses an epoxy base coat (with decorative flake or solid color) finished with a polyaspartic topcoat over diamond-ground, repaired concrete. We serve Sparta, La Crosse, Onalaska, Holmen, West Salem, and Tomah.",
        },
        {
          question: "Which garage floor coating holds up best to Wisconsin road salt?",
          answer:
            "A properly prepped multi-coat system sealed with a polyaspartic topcoat holds up well against road salt, snowmelt, and automotive fluids. The topcoat creates a non-porous barrier so salty slush stays on the surface for easy cleanup instead of penetrating bare concrete.",
        },
        {
          question: "Will an epoxy garage floor turn yellow in the sun?",
          answer:
            "Unprotected epoxy can amber or chalk when exposed to direct UV light, such as near an open garage door. Finishing an epoxy base coat with a UV-stable polyaspartic topcoat prevents yellowing on sun-exposed areas of the slab.",
        },
        {
          question: "Can you put polyaspartic or epoxy over a wet or painted garage floor?",
          answer:
            "No. Both epoxy and polyaspartic require bare, profiled concrete and should not be applied over old paint, failed coatings, or concrete with high moisture vapor emission. Proper diamond grinding and checking slab condition before coating are essential to prevent peeling or bubbling.",
        },
      ],
      sources: [
        {
          text: "Concrete Network (Anne Balogh, updated August 2024), \"What's the Best Concrete Garage Floor Coating? Epoxy, Polyurea or Polyaspartic?\"",
          url: "https://www.concretenetwork.com/concrete/garage_floor/best-coating.html",
        },
      ],
    },
    {
      slug: "epoxy-garage-floor-cost-western-wisconsin",
      title: "How Much Does an Epoxy Garage Floor Cost in Western Wisconsin?",
      description:
        "What sets the price of an epoxy garage floor in Sparta, La Crosse, Onalaska, Holmen, Tomah, and West Salem, plus national cost ranges and how to get a real number.",
      publishedAt: "2026-12-07",
      image: {
        src: "/images/work-eight.jpg",
        alt: "Finished flake epoxy floor in a two-car garage in Western Wisconsin",
        width: 1080,
        height: 1440,
      },
      sections: [
        {
          heading: "The short answer",
          level: 2 as const,
          paragraphs: [
            "The cost of an epoxy garage floor depends on three things: how big the floor is, what shape the concrete is in, and which finish you pick. That is true in Sparta, La Crosse, Onalaska, Holmen, Tomah, and West Salem the same as anywhere else. National cost guides put professionally installed epoxy flooring at roughly $2 to $12 per square foot, but that is a general range across the whole country and many kinds of systems. It is not a Fusion Floors price. The only way to get a number you can plan around is for someone to look at your slab.",
            "This guide explains what goes into the price, so the estimate you get makes sense and you can compare quotes fairly.",
          ],
        },
        {
          heading: "What national cost guides say (general ranges, not our prices)",
          level: 2 as const,
          paragraphs: [
            "If you want a ballpark before you call anyone, these are the published national figures. Treat them as a starting point for budgeting, not as a quote for a Western Wisconsin garage.",
          ],
          list: {
            ordered: false,
            items: [
              "**Per square foot, installed:** Angi puts professional epoxy flooring at $2 to $12 per square foot including materials and labor, with a national average job of $2,526 and most homeowners paying between $1,650 and $3,494 (Angi, updated October 2026). This Old House gives $3 to $12 per square foot for professional installation (This Old House, updated March 2026).",
              "**By garage size:** Angi's figures for a one-car garage (about 250 square feet) are $750 to $3,000, a two-car garage (about 500 square feet) $1,500 to $6,000, and a three-car garage (about 750 square feet) $2,250 to $9,000.",
              "**DIY kits:** This Old House puts DIY epoxy at $2 to $5 per square foot in materials, before tools.",
              "**Crack and chip repair:** Both guides list basic patching at about $25 to $250. Larger structural problems are a separate cost.",
            ],
          },
          closing: [
            "Those ranges are wide for a reason. A thin, single-coat product rolled over a lightly cleaned slab and a ground, repaired, multi-coat system with a durable topcoat are both called \"epoxy floors,\" and they are not the same job.",
          ],
        },
        {
          heading: "What changes the price of your floor",
          level: 2 as const,
        },
        {
          heading: "Square footage",
          level: 3 as const,
          paragraphs: [
            "Size sets most of the number. Measure the length and width of the floor in feet and multiply them to get square feet. A \"two-car garage\" can mean very different sizes, so the measurement matters more than the label. Include any steps, a workshop corner, or a strip along the door you want coated.",
          ],
        },
        {
          heading: "The condition of the concrete",
          level: 3 as const,
          paragraphs: [
            "Cracks, pits, spalling, and scaling all have to be dealt with before a coating goes down. In Western Wisconsin, winter is often the reason a slab needs extra work. Road salt, brine, and freeze-thaw cycles rough up bare garage concrete over the years, and the tire paths usually take the worst of it. (We wrote about that in [Epoxy Garage Floors in Western Wisconsin Winters](/blog/epoxy-garage-floors-western-wisconsin-winters).) More repair means more time and material. Badly damaged concrete may need repair beyond a coating job, and that belongs in the estimate with photos.",
          ],
        },
        {
          heading: "Old paint or a previous coating",
          level: 3 as const,
          paragraphs: [
            "If the floor has paint, a sealer, or a failed DIY kit on it, that layer has to come off. A new coating is only as strong as what it is stuck to. On our jobs, old paint or a prior coating is mechanically ground off first, because coating over it is a common reason floors peel. Removing an old layer adds time, so tell us about it up front.",
          ],
        },
        {
          heading: "The finish you choose",
          level: 3 as const,
          paragraphs: [
            "Solid color, decorative flake, and metallic finishes each change the material and labor involved. Fusion Floors offers all three, and flake comes in nine blends. You can browse them in the [color catalog](/color-catalog). Colors can look different on a screen, so it is worth seeing a physical sample before you decide.",
            "The coating system under that finish also matters when you compare quotes. Our garage floors use an epoxy base coat and a polyaspartic topcoat. For how epoxy, polyaspartic, and polyurea differ, read [Epoxy vs. Polyaspartic vs. Polyurea for Wisconsin Garages](/blog/epoxy-vs-polyaspartic-vs-polyurea-wisconsin-garages).",
          ],
        },
        {
          heading: "What the price should include",
          level: 2 as const,
          paragraphs: [
            "When you compare quotes, compare the steps, not just the total. A Fusion Floors garage floor is installed in this order:",
          ],
          list: {
            ordered: true,
            items: [
              "**Surface prep:** diamond grinding to profile the concrete so the coating can bond.",
              "**Repair:** cracks and pits filled.",
              "**Base coat and finish:** an epoxy base coat, with decorative flake or a solid color broadcast if you choose one.",
              "**Topcoat and cure:** a polyaspartic topcoat, and the floor cures before vehicle traffic.",
            ],
          },
          closing: [
            "The same crew handles prep, repair, and installation from start to finish, so one team is accountable for the whole floor. When another quote is much lower, ask which of those steps it leaves out. Ask how the concrete will be prepared (grinding or something lighter), whether crack repair is included, how many coats go down, and what the topcoat is.",
          ],
        },
        {
          heading: "Why a cheap quote or a kit can cost more later",
          level: 2 as const,
          paragraphs: [
            "The DIY and low-end numbers above are real, and some people do fine with a kit. The risk is in the prep. A coating that goes over poorly prepared concrete, or over old paint, can lift and peel, and hot tires can pull a weak coating off the floor. Once a floor peels, the failed layer has to be removed before anything new goes down, which means paying for the job twice. That does not mean the most expensive quote is the right one. It means the prep steps are where the value is, and they are worth asking about.",
          ],
        },
        {
          heading: "How to get a real number for your garage",
          level: 2 as const,
          paragraphs: [
            "Fusion Floors gives free estimates. You can reach us by phone or text at (608) 633-4920, by email at fusionfloorsff@gmail.com, through Facebook Messenger, or with the [estimate form](/contact). To get an accurate number faster, send:",
          ],
          list: {
            ordered: false,
            items: [
              "The floor's length and width, or rough square footage",
              "Photos of the whole floor and close-ups of cracks, pits, or stains",
              "Whether there is paint, sealer, or an old coating on it",
              "The finish you are leaning toward (solid, flake, or metallic)",
              "Whether the garage is heated or unheated, and when you need to park in it again",
            ],
          },
          closing: [
            "We are based in Sparta and coat garage floors across [Sparta](/locations/sparta), [La Crosse](/locations/la-crosse), [Onalaska](/locations/onalaska), [Holmen](/locations/holmen), [Tomah](/locations/tomah), and [West Salem](/locations/west-salem). Our [garage floor epoxy page](/services/garage-floor-epoxy) has more about the system, and the same pricing factors apply to [basement floors](/services/basement-epoxy). You can see finished floors on [our work page](/work).",
          ],
        },
        {
          heading: "Epoxy garage floor cost: quick answers",
          level: 2 as const,
        },
      ],
      faqs: [
        {
          question: "How much does an epoxy garage floor cost?",
          answer:
            "It depends on the size of the floor, the condition of the concrete, and the finish. National cost guides put professionally installed epoxy flooring at about $2 to $12 per square foot (Angi) or $3 to $12 per square foot (This Old House). Those are general national ranges, not Fusion Floors' prices. Fusion Floors gives a free estimate after seeing the floor.",
        },
        {
          question: "How much does it cost to epoxy a two-car garage?",
          answer:
            "Angi lists $1,500 to $6,000 for a two-car garage of about 500 square feet as a national range. Your garage's actual square footage, any repairs, and the finish you pick decide where a real quote lands.",
        },
        {
          question: "Why do epoxy floor quotes vary so much?",
          answer:
            "Mostly because of prep and the system being installed. Grinding the concrete, repairing cracks and pits, removing old paint, and adding flake and a durable topcoat all take time and material. A low quote often skips or shortens one of those steps.",
        },
        {
          question: "Does Fusion Floors give prices over the phone?",
          answer:
            "Fusion Floors gives an exact number after seeing the space rather than a ballpark over the phone. Estimates are free. Call or text (608) 633-4920 or email fusionfloorsff@gmail.com.",
        },
        {
          question: "Does old paint on my garage floor change the cost?",
          answer:
            "Usually, yes. Old paint or a previous coating has to be mechanically ground off before a new coating goes down, because coating over it is a common reason floors peel. Removal adds time to the job.",
        },
        {
          question: "Does flake or metallic cost more than a solid color?",
          answer:
            "The finish is one of the main things that changes the price, along with square footage and concrete condition. Fusion Floors offers solid color, decorative flake in nine blends, and metallic finishes, and the estimate is based on the finish you choose.",
        },
        {
          question: "Is a DIY epoxy kit cheaper than hiring a pro?",
          answer:
            "Up front, usually. This Old House puts DIY epoxy at $2 to $5 per square foot in materials. The risk is prep: kits applied over poorly prepared or painted concrete are prone to peeling, and a peeled floor has to be stripped before it can be redone.",
        },
        {
          question: "What areas does Fusion Floors serve?",
          answer:
            "Fusion Floors is based in Sparta, Wisconsin, and serves La Crosse, Onalaska, Holmen, Tomah, and West Salem. If your town is not on that list, call anyway.",
        },
      ],
      sources: [
        {
          text: "Angi, \"How Much Does Epoxy Flooring Cost?\" updated Oct 30, 2026",
          url: "https://www.angi.com/articles/epoxy-flooring-costs-advantages-and-installation.htm",
        },
        {
          text: "This Old House, \"How Much Does Epoxy Flooring Cost?\" updated Mar 13, 2026",
          url: "https://www.thisoldhouse.com/flooring/epoxy-floor-cost",
        },
      ],
    },
    {
      slug: "epoxy-garage-floors-western-wisconsin-winters",
      title: "Epoxy Garage Floors in Western Wisconsin Winters",
      description:
        "How road salt, snowmelt, and cold affect bare garage concrete in Western Wisconsin, and how an epoxy coating helps with cleanup and protection.",
      publishedAt: "2026-11-24",
      paragraphs: [
        "A garage in Western Wisconsin spends the winter as the place the road comes inside. Tires bring in salt and liquid brine. Snow melts in the tracks. Boots drop slush by the door. On bare concrete, that water does not just sit on the surface and disappear. It moves into the slab, and freezing gives it another way to break the paste apart.",
        "Homeowners in Sparta, La Crosse, Onalaska, Holmen, Tomah, and West Salem usually notice the same things by spring: a rough or dusty floor, stains in the tire paths, and paint that is lifting. That is ordinary exposure for an untreated slab, not a sign that one storm did something unusual. Salt, snowmelt, and freeze-thaw cycles are hard on garage concrete. A coating does not change the weather. It changes the surface those things sit on, and it changes how you clean up afterward.",
        "Road salt and brine are the same kind of tool used two ways. Rock salt is spread as a solid. Brine is salt already dissolved in water, put down so ice has a harder time bonding to the pavement. The meltwater that drips off a car is salty either way. Concrete looks tight, but the surface paste is full of fine pores. Salt solution moves into those pores and into cracks that are already open. When the water dries, the salt stays. The next drive wets it again. A floor can look damp in the tire paths long after the rest of the slab has dried, because that is where the brine keeps landing.",
        "The signs are plain. A white or gray haze, small pits, dark spots, and a dusty film that comes back after you sweep are what bare garage concrete often shows after a winter of this traffic. Stains follow the car. Paint that was only lying on the surface lets go where moisture gets under it. None of it requires a single bad week. It is the same trip home, from the first freeze through the last dirty melt in spring.",
        "Freezing is the mechanical half of the problem. Water expands when it turns to ice. On top of the floor, that only makes a slick patch. Inside pores and hairline cracks, the expansion presses on the paste around it. A thaw lets more water in. The next freeze works on a spot that has already given a little. Repeated through a season, that is how a surface scales: thin flakes of the top paste let go, the texture turns rougher, and small pieces pop out where the tires sit.",
        "Salt changes the rhythm of those cycles at the surface. It lowers the temperature at which water freezes, so the top of the slab can thaw and refreeze on days that do not feel like a deep cold snap. The middle of the concrete can stay quiet while the skin keeps cycling. A dry slab can sit through a hard freeze with little new damage. The damaging mix is water plus freezing, with salt keeping that water liquid at lower temperatures and carrying it into the surface. A warm undercarriage dripping onto one spot all afternoon is enough to feed it.",
        "Your garage floor takes more abuse than almost any other surface in the house — hot tires, dropped tools, salt and gravel tracked in all winter. A properly installed epoxy system turns bare or painted concrete into a surface that shrugs all of that off, stays easy to clean, and actually looks finished. In practical terms, the brine stays on top of a continuous coating instead of disappearing into the pores. You can sweep the gravel and mop the tracks before the salt has time to sit. Meltwater stains are easier to deal with because they are on the coating, not locked into the paste. The concrete stops being the wear surface the tires scrub.",
        "A coating is still only as sound as the bond to the slab under it. A durable garage coating resists hot tire pickup, stains, and chipping. It does not turn a breaking slab into a sound one. If the concrete is scaling badly, heavily pitted, or opening along a crack, that condition belongs in the estimate, with photos. The repair comes before anyone talks about a finished look.",
        "For residential garage floor coatings, the estimate should account for existing paint, cracks, surface preparation and how you use the garage. Old paint or a prior coating needs to be mechanically ground off first. Coating over it is a common reason floors peel, so we always start from bare concrete. The surface is profiled by diamond grinding so the new system has something to hold. Cracks and pits are filled. Then the epoxy base, a decorative flake or a solid color if you want one, and a polyaspartic topcoat. The floor cures before vehicle traffic. We handle surface prep, repair, and installation ourselves from start to finish, so there's one crew accountable for the whole job.",
        "Tell us about road salt, slush, and whether the garage is heated. A detached or unheated garage is a different room from one that stays warm off the house. Mention paint or a sealer already on the concrete. Slab condition and temperature affect prep and when the coating can be installed. If the space is also a workshop, say what else the floor has to handle. Ask about finish options and when the floor can return to foot and vehicle traffic.",
        "Cure time depends on the coating system and site conditions. Ask for the foot-traffic and vehicle-traffic timelines for your floor before installation. Cold is the part that gets missed. Coatings need suitable temperatures to cure, and both the air and the concrete count. An unheated slab can stay cold well after the afternoon outside has softened. A hard cold snap is a poor window for an unheated garage. A heated garage, or a milder stretch of weather, is a different plan, and no single week fits every slab.",
        "When you ask for an estimate, say whether the garage is heated, whether it is detached, and when you need to park on the floor again. Concrete temperature and the selected coating affect installation timing and cure time. That is what keeps the job off a week when the slab cannot cure properly.",
        "Day to day, the care is ordinary housekeeping. Knock loose snow off the mats and the wheel wells before it melts into a puddle, when you can. Sweep or rinse salt and gravel instead of leaving a berm of slush along the wall. Mop water that stands in a parking spot. A plastic shovel or a broom is easier on the surface than a metal blade. Mats at the door catch a lot of the mess, and they hold brine too, so shake them out rather than letting them stay wet. If a crack opens, a filled spot lifts, or a patch stays dark after the rest of the floor has dried, write it down. It is useful the next time the floor is looked at.",
        "If this is the winter the dust, the stains, or the paint that will not stay down started to matter, start with the condition of the slab. Fusion Floors is based in [Sparta](/locations/sparta) and installs [garage floor epoxy](/services/garage-floor-epoxy) for homeowners in [La Crosse](/locations/la-crosse), [Onalaska](/locations/onalaska), [Holmen](/locations/holmen), [Tomah](/locations/tomah), and [West Salem](/locations/west-salem). Estimates are free. The city pages note what to mention about salt, heat, and an unheated space. When you are ready, [contact us](/contact) and tell us about the floor.",
        "What changes the price of that floor, and what a quote should include, is covered in [How Much Does an Epoxy Garage Floor Cost in Western Wisconsin?](/blog/epoxy-garage-floor-cost-western-wisconsin).",
        "If you are comparing coating names on those quotes, read [Epoxy vs. Polyaspartic vs. Polyurea for Wisconsin Garages](/blog/epoxy-vs-polyaspartic-vs-polyurea-wisconsin-garages).",
      ],
    },
  ],
};

export type SiteConfig = typeof siteConfig;
export type ServiceEntry = (typeof siteConfig.services)[number];
export type LocationEntry = (typeof siteConfig.locations)[number];
