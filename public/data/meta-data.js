// meta-data.js
// Technical SEO metadata, OpenGraph, Twitter Cards, and JSON-LD builders
// for the 6 finalized Delhi NCR interior & carpentry service pages.

export const SITE_CONFIG = {
  siteName: "NCR Turnkey Interiors",
  domain: "https://sophisticatedecor.com/", // Replace with verified production domain
  defaultLocale: "en_IN",
  phone: "+91-87915-51332",
  telephoneDisplay: "+91 87915 51332",
  email: "sophisticatedecor.site@gmail.com", // Replace with verified business email
  priceRange: "₹₹",
  foundingExperienceYears: "10+",
  teamSizeLabel: "100+ in-house tradespeople",
  areaServed: [
    { "@type": "City", name: "Noida" },
    { "@type": "City", name: "Ghaziabad" },
    { "@type": "City", name: "Gurugram" },
    { "@type": "City", name: "New Delhi" },
  ],
  address: {
    "@type": "PostalAddress",
    addressLocality: "Noida",
    addressRegion: "Uttar Pradesh",
    addressCountry: "IN",
  },
  openingHoursSpecification: [
    {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"],
      opens: "09:30",
      closes: "19:30",
    },
  ],
  sameAs: [], // Add verified GBP, LinkedIn, or Instagram URLs only
};

const organizationId = `${SITE_CONFIG.domain}/#business`;
const websiteId = `${SITE_CONFIG.domain}/#website`;

export const SERVICE_META = {
  "/modular-kitchen": {
    slug: "/modular-kitchen",
    serviceName: "Modular Kitchen Fabrication & Installation",
    category: "Modular Kitchens",
    datePublished: "2026-01-15",
    dateModified: "2026-12-19",
    title: "BWP Modular Kitchens for Indian Cooking | Noida, Gurugram & Delhi",
    description:
      "Compare BWP marine-grade carcasses, quartz vs. granite worktops, and itemized BOQ checks for modular kitchens across Noida, Ghaziabad, Gurugram, and Delhi.",
    keywords: [
      "BWP marine grade modular kitchen",
      "Indian cooking kitchen layout",
      "Noida kitchen cabinetry",
      "Gurugram parallel kitchen",
      "quartz vs granite countertop",
    ],
    image: {
      url: "/services/modular-kitchen.jpg",
      width: 1200,
      height: 800,
      alt: "Custom BWP plywood modular kitchen with matte shutters, quartz countertop, and chimney ducting in a Delhi NCR apartment",
      title: "Custom Modular Kitchen Installation in Delhi NCR",
    },
    twitterCard: "summary_large_image",
    articleHeadline: "Planning a Moisture-Resistant Modular Kitchen for Indian Cooking",
    articleAbstract:
      "Practical guidance on BWP sink zones, chimney ducting, soft-close hardware, and itemized BOQ checks.",
    faqs: [
      {
        q: "Should I pick BWP plywood or HDHMR for a kitchen in Noida or Gurugram?",
        a: "Use BWP marine-grade plywood around the sink and wet prep zones; HDHMR works well for dry tall units when edge-banded cleanly. Final choice depends on existing plumbing leak risk.",
      },
      {
        q: "Is quartz better than granite for Indian tadka and haldi?",
        a: "Quartz resists staining well with prompt wiping, while granite tolerates direct hot-pan contact more forgivingly—trivets are still recommended on both.",
      },
      {
        q: "What usually gets left out of initial modular kitchen quotes?",
        a: "Chimney ducting extensions, hob/oven appliances, civil tile repairs, deep corner mechanisms, and applicable taxes are often excluded until site verification.",
      },
      {
        q: "Can you retrofit a modular kitchen into an occupied builder floor?",
        a: "Yes, provided society lift slots, dust containment, and utility shutoffs are coordinated in advance during the site check.",
      },
    ],
  },

  "/modular-wardrobes-almirahs": {
    slug: "/modular-wardrobes-almirahs",
    serviceName: "Floor-to-Ceiling Wardrobes & Sliding Almirahs",
    category: "Almirahs & Wardrobes",
    datePublished: "2026-01-15",
    dateModified: "2026-12-19",
    title: "Floor-to-Ceiling Wardrobes & Sliding Almirahs | NCR Bedrooms",
    description:
      "Top-hung sliding tracks, loft storage, and warp-resistant boards for compact flats and builder floors across Gurugram, Noida, Ghaziabad, and Delhi.",
    keywords: [
      "floor to ceiling almirah",
      "top hung sliding wardrobe",
      "bedroom loft storage",
      "HDHMR wardrobe shutters",
      "builder floor wardrobe NCR",
    ],
    image: {
      url: "/services/almirah-wardrbe.jpg",
      width: 1200,
      height: 800,
      alt: "Floor-to-ceiling sliding wardrobe and modular almirah with matte laminate finish, top loft, and profile handles in a Delhi NCR bedroom",
      title: "Custom Floor-to-Ceiling Modular Wardrobes and Almirahs",
    },
    twitterCard: "summary_large_image",
    articleHeadline: "Sliding vs. Hinged Wardrobes: Specifying Storage Without Wasted Clearance",
    articleAbstract:
      "How to evaluate front-elevation pricing, loft inclusions, and damp-wall backing before ordering bedroom cabinetry.",
    faqs: [
      {
        q: "Should I pick a sliding or hinged almirah for my bedroom?",
        a: "Go with hinged if you have 45–60 cm of clear swing space in front of the unit—it costs less and opens the entire interior at once. Choose sliding when bed placement leaves tight walkways, keeping in mind the track uses roughly 3–4 inches of internal depth.",
      },
      {
        q: "Which board holds up better against damp bedroom walls?",
        a: "Use BWP marine-grade plywood on walls backing an attached bathroom or exposed to monsoon seepage; HDHMR works well for dry internal walls when all edges are sealed cleanly.",
      },
      {
        q: "How should I compare two wardrobe quotes fairly?",
        a: "Convert every quote to total price divided by front-elevation area (width × height) and confirm if the loft, internal drawers, mirror panel, installation, and 18% GST are included.",
      },
      {
        q: "Can I customize shelves and hanging space inside later?",
        a: "Yes—adjustable shelf pins, modular drawer blocks, and hanging rods can be reconfigured without changing the outer carcass or shutters.",
      },
    ],
  },

  "/vitrified-tile-flooring": {
    slug: "/vitrified-tile-flooring",
    serviceName: "Vitrified Tile Flooring & Anti-Skid Installation",
    category: "Flooring & Vitrified Tiles",
    datePublished: "2026-01-15",
    dateModified: "2026-12-19",
    title: "Laser-Leveled Vitrified Tile Flooring | GVT, PGVT & Epoxy Grout",
    description:
      "Full-bed adhesive laying, expansion spacing, and epoxy joint sealing for GVT and PGVT slabs in Noida, Ghaziabad, Gurugram, and Delhi homes.",
    keywords: [
      "GVT PGVT tile laying",
      "epoxy grout flooring",
      "anti skid balcony tiles",
      "tile on tile renovation",
      "large format slab alignment",
    ],
    image: {
      url: "/services/flooring.jpg",
      width: 1200,
      height: 800,
      alt: "Laser-leveled large-format GVT vitrified floor tiles with fine epoxy grout joints in a bright residential living room",
      title: "Precision Vitrified Tile Flooring Installation",
    },
    twitterCard: "summary_large_image",
    articleHeadline: "Preventing Hollow Spots, Lippage & Black Grout on Vitrified Floors",
    articleAbstract:
      "Adhesive bedding, spacer tolerances, and wastage buffers for living halls, kitchens, and wet balconies.",
    faqs: [
      {
        q: "Can vitrified tiles be laid directly over my existing floor?",
        a: "Yes, provided the old floor is sound, hollow-free, and degreased/primed with a suitable tile-on-tile polymer adhesive. Check main door and wardrobe shutter clearance first so raised floor height does not cause rubbing.",
      },
      {
        q: "Where is epoxy grout actually worth the extra cost?",
        a: "Prioritize two-component epoxy grout in kitchens, bathrooms, and utility balconies where water, oil, and acid cleaners cause standard cement grout to stain and crumble. Dry bedrooms can use polymer-modified cement grout to manage budget.",
      },
      {
        q: "How much extra tile should I order for wastage?",
        a: "Plan for 5–8% extra on straight 600×600 mm layouts and 10–15% on large-format 800×1600 mm slabs or diagonal cuts so you have matching-batch spares if a pipe repair happens later.",
      },
      {
        q: "Why do floor tiles sometimes tent or pop up in summer?",
        a: "NCR's wide temperature swings cause thermal expansion; skipping perimeter expansion joints or laying large slabs butt-jointed with zero gap forces tiles upward against walls.",
      },
    ],
  },

  "/wpc-wall-panels-tv-unit": {
    slug: "/wpc-wall-panels-tv-unit",
    serviceName: "WPC Wall Panels & Custom TV Units",
    category: "Wall Panels & TV Walls",
    datePublished: "2026-01-15",
    dateModified: "2026-12-19",
    title: "WPC Fluted Wall Panels & TV Units | Concealed Cabling NCR",
    description:
      "Termite-proof WPC louvers, charcoal accents, and floating media consoles with 3000K profile lighting for apartments across Delhi, Noida, and Gurugram.",
    keywords: [
      "WPC fluted louvers",
      "floating TV unit console",
      "concealed TV wiring",
      "3000K LED profile wall",
      "charcoal accent wall",
    ],
    image: {
      url: "/services/wall-paneling.jpg",
      width: 1200,
      height: 800,
      alt: "Modern living room TV unit wall clad in termite-proof WPC fluted louvers, charcoal panels, and recessed 3000K LED profile lights",
      title: "WPC Fluted Wall Panels and Custom TV Unit Design",
    },
    twitterCard: "summary_large_image",
    articleHeadline: "Mounting TVs & Routing Cabling Cleanly Over WPC Louver Walls",
    articleAbstract:
      "Substrate preparation, heavy bracket anchoring, and trim checks for living room media walls.",
    faqs: [
      {
        q: "Are WPC louvers safe to install on a damp interior wall?",
        a: "Yes—WPC and PVC panels are waterproof and termite-proof, unlike MDF which swells in moisture. However, active plumbing leaks should still be fixed first so water does not trap behind the cladding.",
      },
      {
        q: "What is the difference between a TV panel and a TV unit?",
        a: "A TV panel is the vertical wall cladding behind the screen, while a TV unit includes the floating or floor-standing base cabinet with drawers for set-top boxes, remotes, and gaming consoles.",
      },
      {
        q: "Can a heavy 65-inch or 75-inch TV be mounted safely on fluted WPC panels?",
        a: "Yes, as long as the wall-mount bracket anchors straight through the panel into the solid brick or RCC wall behind it using structural fasteners—never into hollow cladding alone.",
      },
      {
        q: "How long does a full-wall TV unit installation take?",
        a: "Simple accent cladding can finish in 1–2 days once materials arrive on site, while custom floating consoles with concealed wiring and LED profile routing typically take 7–15 days from measurement to handover.",
      },
    ],
  },

  "/custom-sofas-and-beds": {
    slug: "/custom-sofas-and-beds",
    serviceName: "Custom Sofas, Hydraulic Beds & Sofa Restoration",
    category: "Sofas & Beds",
    datePublished: "2026-01-15",
    dateModified: "2026-12-19",
    title: "Custom Sofas, Hydraulic Beds & Reupholstery | Delhi NCR",
    description:
      "Made-to-measure L-shaped sofas, gas-lift storage beds, and workshop reupholstery with 40-density foam across Delhi, Noida, Ghaziabad, and Gurugram.",
    keywords: [
      "custom L shaped sofa",
      "hydraulic storage bed",
      "sofa reupholstery NCR",
      "40 density foam sofa",
      "seasoned hardwood furniture",
    ],
    image: {
      url: "/services/sofa-sophisticate.jpg",
      width: 1200,
      height: 800,
      alt: "Custom L-shaped fabric sofa built on a seasoned solid wood frame with high-resilience cushions in a living room",
      title: "Custom Sofas, Hydraulic Beds and Sofa Reupholstery",
    },
    twitterCard: "summary_large_image",
    articleHeadline: "When to Reupholster a Sofa vs. Commission a Custom Frame",
    articleAbstract:
      "Fabric meterage, lift-clearance checks, and hydraulic strut calibration for NCR apartments.",
    faqs: [
      {
        q: "When is sofa reupholstery smarter than buying a new one?",
        a: "If your existing sofa has a solid hardwood frame with no wobble or termite damage, replacing flat foam and fabric usually saves significantly over a new comparable build—while letting you upgrade to stain-resistant upholstery.",
      },
      {
        q: "How much fabric does a typical 3-seater sofa need?",
        a: "Most standard 3-seaters require around 10 to 14 metres of fabric (up to 15 metres if loose back cushions, piping, or pattern matching are involved).",
      },
      {
        q: "How long do custom sofas and hydraulic beds take to deliver?",
        a: "Board-based hydraulic storage beds usually take 3–5 weeks from drawing sign-off, while solid-wood frames or detailed upholstered sofas take roughly 3–6 weeks depending on fabric availability; reupholstery jobs average around 2 weeks.",
      },
      {
        q: "Are mattresses included in hydraulic storage bed quotes?",
        a: "No—mattresses are priced separately so you can match orthopedic, spring, or memory-foam comfort independently, though we do confirm exact mattress thickness to calibrate headboard height and lift struts.",
      },
    ],
  },

  "/interior-wall-painting-textures": {
    slug: "/interior-wall-painting-textures",
    serviceName: "Interior Wall Painting, Putty & Textures",
    category: "Wall Painting & Textures",
    datePublished: "2026-01-15",
    dateModified: "2026-12-19",
    title: "Interior Wall Painting, Putty Prep & Textures | NCR Homes",
    description:
      "Damp-seal priming, two-coat acrylic putty leveling, washable emulsions, and limewash or stucco textures across Noida, Ghaziabad, Gurugram, and Delhi.",
    keywords: [
      "acrylic wall putty prep",
      "damp seal interior primer",
      "limewash stucco texture",
      "washable emulsion painting",
      "paintable wall area estimate",
    ],
    image: {
      url: "/services/wall-texture.jpg",
      width: 1200,
      height: 800,
      alt: "Smooth washable matte interior wall paint and subtle designer texture finish in a bright living room",
      title: "Interior Wall Painting and Designer Texture Finishes",
    },
    twitterCard: "summary_large_image",
    articleHeadline: "Surface Prep Basics That Stop Monsoon Peeling on Interior Walls",
    articleAbstract:
      "How to estimate paintable square footage, spot active seepage, and separate putty coats from topcoats.",
    faqs: [
      {
        q: "How do I calculate paintable area for a 2BHK or 3BHK flat?",
        a: "Multiply your carpet area by roughly 3 to 3.5 to estimate paintable wall and ceiling area after deducting doors and windows. Always confirm in writing whether a contractor's rate applies to carpet area or actual paintable area.",
      },
      {
        q: "When do I need full two-coat putty versus patch putty?",
        a: "Choose full putty on newly plastered walls or heavily flaked surfaces. If existing paint is sound and flat, patch putty on cracks and nail holes plus one primer coat saves cost without hurting finish quality.",
      },
      {
        q: "How long does it take to paint a 2BHK or 3BHK apartment?",
        a: "With a dedicated crew, a standard 2BHK interior repaint typically takes 4–6 days, while a 3BHK runs around 6–9 days depending on putty drying time and whether textured feature walls are included.",
      },
      {
        q: "Can wall textures cover active bathroom or exterior seepage?",
        a: "No—textures and damp-seal primers resist minor humidity, but active plumbing leaks or exterior wall cracks must be repaired first so moisture does not blister the new finish from behind.",
      },
    ],
  },
};

export function buildNextMetadata(slug) {
  const entry = SERVICE_META[slug];
  if (!entry) return null;

  const canonicalUrl = `${SITE_CONFIG.domain}${entry.slug}`;
  const imageUrl = `${SITE_CONFIG.domain}${entry.image.url}`;

  return {
    title: entry.title,
    description: entry.description,
    keywords: entry.keywords,
    alternates: {
      canonical: canonicalUrl,
    },
    openGraph: {
      type: "website",
      locale: SITE_CONFIG.defaultLocale,
      url: canonicalUrl,
      siteName: SITE_CONFIG.siteName,
      title: entry.title,
      description: entry.description,
      images: [
        {
          url: imageUrl,
          width: entry.image.width,
          height: entry.image.height,
          alt: entry.image.alt,
        },
      ],
    },
    twitter: {
      card: entry.twitterCard,
      title: entry.title,
      description: entry.description,
      images: [imageUrl],
    },
    robots: {
      index: true,
      follow: true,
      googleBot: {
        index: true,
        follow: true,
        "max-image-preview": "large",
        "max-snippet": -1,
      },
    },
  };
}

export function buildContactJsonLd() {
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebSite",
        "@id": websiteId,
        url: SITE_CONFIG.domain,
        name: SITE_CONFIG.siteName,
        inLanguage: "en-IN",
      },
      {
        "@type": ["HomeAndConstructionBusiness", "LocalBusiness"],
        "@id": organizationId,
        name: SITE_CONFIG.siteName,
        url: SITE_CONFIG.domain,
        telephone: SITE_CONFIG.phone,
        email: SITE_CONFIG.email,
        priceRange: SITE_CONFIG.priceRange,
        address: SITE_CONFIG.address,
        areaServed: SITE_CONFIG.areaServed,
        openingHoursSpecification: SITE_CONFIG.openingHoursSpecification,
        contactPoint: [
          {
            "@type": "ContactPoint",
            telephone: SITE_CONFIG.phone,
            contactType: "customer service",
            areaServed: ["IN"],
            availableLanguage: ["en", "hi"],
          },
        ],
        ...(SITE_CONFIG.sameAs.length > 0 ? { sameAs: SITE_CONFIG.sameAs } : {}),
      },
    ],
  };
}

export function buildServiceJsonLd(slug) {
  const entry = SERVICE_META[slug];
  if (!entry) return null;

  const pageUrl = `${SITE_CONFIG.domain}${entry.slug}`;
  const imageUrl = `${SITE_CONFIG.domain}${entry.image.url}`;

  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": ["HomeAndConstructionBusiness", "LocalBusiness"],
        "@id": organizationId,
        name: SITE_CONFIG.siteName,
        url: SITE_CONFIG.domain,
        telephone: SITE_CONFIG.phone,
        priceRange: SITE_CONFIG.priceRange,
        address: SITE_CONFIG.address,
        areaServed: SITE_CONFIG.areaServed,
      },
      {
        "@type": "BreadcrumbList",
        "@id": `${pageUrl}#breadcrumb`,
        itemListElement: [
          {
            "@type": "ListItem",
            position: 1,
            name: "Home",
            item: SITE_CONFIG.domain,
          },
          {
            "@type": "ListItem",
            position: 2,
            name: entry.category,
            item: pageUrl,
          },
        ],
      },
      {
        "@type": "Service",
        "@id": `${pageUrl}#service`,
        name: entry.serviceName,
        description: entry.description,
        serviceType: entry.category,
        url: pageUrl,
        provider: { "@id": organizationId },
        areaServed: SITE_CONFIG.areaServed,
      },
      {
        "@type": "Article",
        "@id": `${pageUrl}#article`,
        headline: entry.articleHeadline,
        abstract: entry.articleAbstract,
        image: imageUrl,
        datePublished: entry.datePublished,
        dateModified: entry.dateModified,
        author: { "@id": organizationId },
        publisher: { "@id": organizationId },
        mainEntityOfPage: { "@type": "WebPage", "@id": pageUrl },
      },
      {
        "@type": "FAQPage",
        "@id": `${pageUrl}#faq`,
        mainEntity: entry.faqs.map((item) => ({
          "@type": "Question",
          name: item.q,
          acceptedAnswer: {
            "@type": "Answer",
            text: item.a,
          },
        })),
      },
    ],
  };
}