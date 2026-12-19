"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { usePopup } from "../context/PopupContext";

gsap.registerPlugin(ScrollTrigger);

const services = [
  {
    id: "01",
    category: "Modular Kitchens",
    title: "BWP Marine-Grade Modular Kitchens in Delhi NCR Built for Indian Cooking",
    hook: "Stop worrying about swollen sink cabinets and bowing shutters after just two monsoons.",
    description:
      "Our in-house carpenters design, fabricate, and install custom modular kitchens across Noida, Ghaziabad, Gurugram, and Delhi—with zero middlemen. Every cabinet, overhead unit, and chimney duct is precision-cut to the millimeter using 100% BWP marine-grade plywood, dual-action soft-close hardware, and non-staining quartz countertops built for heavy daily cooking.",
    specs: ["100% BWP Marine Grade", "Dual-Action Soft Close", "Non-Staining Quartz"],
    image: "/services/modular-kitchen.jpg",
    imageAlt:
      "BWP marine-grade modular kitchen with soft-close cabinetry and quartz countertop installed in Noida, Ghaziabad, Gurugram, and Delhi",
    imageTitle:
      "Custom modular kitchen design and installation in Delhi NCR",
    linkTitle:
      "Request a free modular kitchen cost quote in Noida, Ghaziabad, Gurugram, and Delhi",
    reverse: true,
  },
  {
    id: "02",
    category: "Almirahs & Wardrobes",
    title: "Floor-to-Ceiling Modular Almirahs & Sliding Wardrobes in Delhi NCR",
    hook: "Don't waste vertical storage above standard wardrobes where dust and dampness collect.",
    description:
      "Maximize every inch of bedroom storage with custom floor-to-ceiling almirahs built directly by our NCR carpentry team. Choose smooth sliding doors for compact apartments or classic hinged wardrobes in matte laminates and frosted glass. Every unit includes internal lofts, soft-close drawers, optional sensor lighting, and warp-resistant plywood built for long-term daily use.",
    specs: ["Floor-to-Ceiling Fit", "Sliding & Hinged Doors", "Warp-Resistant Plywood"],
    image: "/services/almirah-wardrbe.jpg",
    imageAlt:
      "Custom floor-to-ceiling sliding almirah wardrobe with matte laminate finish and internal loft storage in Delhi NCR",
    imageTitle:
      "Floor-to-ceiling almirah and sliding wardrobe installation in Delhi NCR",
    linkTitle:
      "Get pricing for floor-to-ceiling almirahs and wardrobes in Delhi NCR",
    reverse: false,
  },
  {
    id: "03",
    category: "Flooring & Vitrified Tiles",
    title: "Laser-Leveled Vitrified Tile Flooring & Anti-Skid Tiling in Delhi NCR",
    hook: "Even premium tiles crack, sound hollow, or develop black grout when the base isn't leveled properly.",
    description:
      "Our specialist tile installers lay large-format GVT and PGVT vitrified floor tiles plus anti-skid bathroom and balcony tiles across Noida, Ghaziabad, Gurugram, and Delhi. Using laser-leveling tools and precision spacers, we achieve dead-flat alignment with zero lippage, finished with non-staining epoxy grout that resists moisture, oil, and black joint lines.",
    specs: ["GVT & PGVT Slabs", "Laser-Level Alignment", "Stain-Free Epoxy Grout"],
    image: "/services/flooring.jpg",
    imageAlt:
      "Laser-leveled large-format GVT vitrified floor tiles fitted with stain-free epoxy grout in a Delhi NCR home",
    imageTitle:
      "Vitrified tile flooring and anti-skid bathroom tiling in Delhi NCR",
    linkTitle:
      "Request a quote for vitrified flooring and tile installation in Delhi NCR",
    reverse: true,
  },
  {
    id: "04",
    category: "Wall Panels & TV Walls",
    title: "Termite-Proof WPC Wall Panels & Designer TV Unit Walls in Delhi NCR",
    hook: "End the yearly cycle of repainting damp patches, seepage marks, and bare plaster cracks.",
    description:
      "Upgrade living room TV walls, master bedrooms, and dining areas with architectural WPC louvers, charcoal fluted panels, and custom veneer cladding. Our team integrates concealed wiring and warm 3000K profile lighting while creating a moisture- and termite-resistant barrier engineered specifically for Delhi NCR humidity and builder-floor walls.",
    specs: ["Termite-Proof WPC", "Charcoal Fluted Panels", "3000K Profile Lighting"],
    image: "/services/wall-paneling.jpg",
    imageAlt:
      "Modern living room TV wall with termite-proof WPC louvers, charcoal fluted panels, and warm 3000K profile lighting in Delhi NCR",
    imageTitle:
      "WPC fluted wall panels and custom TV wall installation in Delhi NCR",
    linkTitle:
      "Explore WPC wall panels and TV unit wall pricing in Delhi NCR",
    reverse: false,
  },
  {
    id: "05",
    category: "Sofas & Beds",
    title: "Custom L-Shaped Sofas, Hydraulic Storage Beds & Sofa Restoration in NCR",
    hook: "Mass-produced furniture rarely fits apartment layouts—or survives a decade of real family use.",
    description:
      "Built at our dedicated workshop using aged solid timber frames and high-resilience 40-density foam, our custom L-shaped sofas, loungers, and king-size hydraulic storage beds are tailored to your exact room dimensions. Alongside new builds, our craftsmen restore old sofas to like-new condition with water-repellent upholstery fabrics and doorstep delivery across Delhi NCR.",
    specs: ["Aged Solid Timber", "40-Density Foam", "Hydraulic Storage Beds"],
    image: "/services/sofa-sophisticate.jpg",
    imageAlt:
      "Custom L-shaped sofa and hydraulic storage bed crafted with solid timber and 40-density foam for homes in Delhi NCR",
    imageTitle:
      "Custom sofas, hydraulic beds, and sofa restoration services in Delhi NCR",
    linkTitle:
      "Get a quote for custom sofas, hydraulic beds, or sofa restoration in Delhi NCR",
    reverse: true,
  },
  {
    id: "06",
    category: "Wall Painting & Textures",
    title: "Interior Wall Painting, Damp-Seal Putty & Texture Finishes in Delhi NCR",
    hook: "Even luxury emulsion peels and bubbles within one monsoon if dampness prep and putty leveling are skipped.",
    description:
      "Our in-house painters deliver clean, dust-free interior painting across Noida, Ghaziabad, Gurugram, and Delhi with full floor and furniture masking. Every wall receives damp-seal primer and two-coat acrylic putty leveling before applying washable luxury emulsions, royal matte finishes, or hand-troweled limewash and stucco textures built to wipe clean effortlessly.",
    specs: ["Damp-Seal Primer", "2-Coat Putty Leveling", "Washable & Texture Finishes"],
    image: "/services/wall-texture.jpg",
    imageAlt:
      "Smooth washable interior wall paint and subtle limewash texture finish in a Delhi NCR living room",
    imageTitle:
      "Interior wall painting, putty leveling, and designer textures in Delhi NCR",
    linkTitle:
      "Request an interior wall painting and texture quote in Delhi NCR",
    reverse: false,
  },
];

const Services = () => {
  const sectionRef = useRef(null);
  const titleRef = useRef(null);
  const serviceRefs = useRef([]);
  const { openPopup } = usePopup();

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        titleRef.current,
        { y: 28, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.75,
          ease: "power3.out",
          scrollTrigger: {
            trigger: titleRef.current,
            start: "top 82%",
            toggleActions: "play none none none",
          },
        }
      );

      serviceRefs.current.forEach((service) => {
        if (!service) return;

        const image = service.querySelector(".service-image");
        const content = service.querySelector(".service-content");

        gsap.fromTo(
          image,
          { y: 26, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.75,
            ease: "power3.out",
            scrollTrigger: {
              trigger: service,
              start: "top 78%",
              toggleActions: "play none none none",
            },
          }
        );

        gsap.fromTo(
          content,
          { y: 24, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.75,
            delay: 0.12,
            ease: "power3.out",
            scrollTrigger: {
              trigger: service,
              start: "top 78%",
              toggleActions: "play none none none",
            },
          }
        );
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="services"
      aria-labelledby="services-heading"
      className="py-20 lg:py-28 bg-[#F7F5F0] text-[#18251E] border-t border-[#DDD7CA] overflow-x-hidden"
    >
      <div className="container mx-auto px-4 sm:px-6 lg:px-10">
        {/* Centered Section Intro Header */}
        <div
          ref={titleRef}
          className="max-w-3xl mx-auto text-center mb-16 lg:mb-24 space-y-4"
        >
          <p className="text-xs sm:text-sm font-medium uppercase tracking-[0.14em] text-[#4B5E52]">
            Core Capabilities
          </p>
          <h2
            id="services-heading"
            className="text-3xl sm:text-4xl lg:text-5xl font-semibold tracking-tight text-[#142019] leading-[1.12]"
          >
            Home Interior &amp; Modular Woodwork Services in Delhi NCR
          </h2>
          <p className="text-base sm:text-lg font-medium text-[#18251E]">
            Six specialized trades under one roof-built to handle NCR weather,
            hard water, and daily family life.
          </p>
          <p className="text-base text-[#3D4B42] leading-relaxed">
            From factory-finished modular kitchens and floor-to-ceiling
            almirahs to laser-leveled vitrified flooring, WPC wall paneling,
            made-to-measure sofas and beds, and washable wall paints, we execute
            complete interior woodwork and finishes across Noida, Ghaziabad,
            Gurugram, and Delhi.
          </p>
        </div>

        {/* Service Rows */}
        <div className="space-y-20 lg:space-y-28">
          {services.map((service, index) => (
            <article
              key={service.id}
              ref={(el) => (serviceRefs.current[index] = el)}
              className={`flex flex-col ${
                service.reverse ? "lg:flex-row-reverse" : "lg:flex-row"
              } items-center gap-8 lg:gap-14 pt-10 border-t border-[#DDD7CA]`}
            >
              {/* Image Frame */}
              <div className="service-image w-full lg:w-1/2">
                <figure className="border border-[#DDD7CA] bg-white rounded-lg overflow-hidden">
                  <div className="relative h-72 sm:h-[30rem] w-full">
                    <Image
                      src={service.image}
                      alt={service.imageAlt}
                      title={service.imageTitle}
                      fill
                      sizes="(max-width: 1024px) 100vw, 50vw"
                      className="object-cover"
                    />
                  </div>
               
                </figure>
              </div>

              {/* Text & Specs */}
              <div className="service-content w-full lg:w-1/2 space-y-5">
                <div className="inline-flex items-center gap-2 text-xs font-medium uppercase tracking-[0.12em] text-[#4B5E52]">
                 
                  <span>{service.category}</span>
                </div>

                <h3 className="text-2xl sm:text-3xl font-semibold tracking-tight text-[#142019] leading-snug">
                  {service.title}
                </h3>

                <p className="text-base sm:text-lg font-medium text-[#18251E] border-l-2 border-[#18251E] pl-4">
                  {service.hook}
                </p>

                <p className="text-base text-[#3D4B42] leading-relaxed">
                  {service.description}
                </p>

                {/* Technical Spec Badges */}
                <div className="flex flex-wrap gap-2 pt-1">
                  {service.specs.map((spec) => (
                    <span
                      key={spec}
                      className="px-3 py-1 text-xs font-medium bg-white border border-[#D4CEC1] text-[#2B3A31] rounded"
                    >
                      {spec}
                    </span>
                  ))}
                </div>

                <div className="pt-2">
                  <a
                    href="#contact"
                    onClick={(e) => {
                      e.preventDefault();
                      openPopup();
                    }}
                    title={service.linkTitle}
                    aria-label={service.linkTitle}
                    className="inline-flex items-center gap-2.5 bg-[#18251E] hover:bg-[#273B30] text-[#F7F5F0] px-6 py-3 rounded-md text-sm sm:text-base font-medium transition-colors"
                  >
                    <span>Get Cost Estimate</span>
                    <svg
                      className="w-4 h-4"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                      aria-hidden="true"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M9 5l7 7-7 7"
                      />
                    </svg>
                  </a>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;