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
    title: "Tailor-Made Modular Kitchens Optimised for Indian Cooking",
    hook: "Never let your kitchen bulge around a sink and avoid bowing after just two monsoon rains.",
    description:
      "We manufacture fully finished modular kitchens in Noida, Ghaziabad, Gurugram, and Delhi. Every component-including overhead cupboards and chimney ducting-is precisely cut to the millimeter to ensure easy, quick, and hygienic daily cooking. Our kitchens use 100% BWP marine-grade wood, strong dual-action soft-close cupboards, and non-staining quartz worktops.",
    specs: ["100% BWP Marine Grade", "Dual-Action Soft Close", "Non-Staining Quartz"],
    image: "/kitchen1.jpg",
    imageAlt:
      "Custom 100% BWP marine wood modular kitchen with soft-close cupboards and quartz worktop in Delhi NCR",
    imageTitle:
      "Tailor-made modular kitchen installation in Noida, Ghaziabad, Gurugram, and Delhi",
    linkTitle:
      "Request a cost quote for tailor-made modular kitchens in Delhi NCR",
    reverse: true,
  },
  {
    id: "02",
    category: "Almirahs & Wardrobes",
    title: "From Floor to Ceiling Almirahs with Optional Sliding Doors",
    hook: "Don't waste valuable space above regular wardrobes allowing dust to accumulate.",
    description:
      "Our tailor-made almirahs extend from floor to ceiling, providing organized storage for bedding, clothes, and valuables inside bedrooms. We install both easy-to-slide doors for compact apartments and traditional hinged door designs in matte laminates and frosted glass, paired with soft-close drawers. Internal loft spaces, sensor-activated light fittings, and warp-resistant plywood come built in.",
    specs: ["Floor-to-Ceiling Fit", "Sliding & Hinged Options", "Warp-Resistant Plywood"],
    image: "/almirah1.jpg",
    imageAlt:
      "Floor-to-ceiling custom almirah wardrobe with sliding doors, matte laminate, and internal loft storage in Delhi NCR",
    imageTitle:
      "Floor-to-ceiling sliding almirah and wardrobe work in Delhi NCR",
    linkTitle:
      "Get pricing and designs for floor-to-ceiling almirahs in Delhi NCR",
    reverse: false,
  },
  {
    id: "03",
    category: "Flooring & Vitrified Tiles",
    title: "Perfectly Fitted Vitrified Tiled Floors and Walls",
    hook: "Even quality tiles can become misshapen and develop black grout if the floor isn't properly levelled first.",
    description:
      "Delhi NCR homeowners get precision installation of large-format GVT and PGVT vitrified floor tiles along with non-slip tiles for bathrooms and balconies. Using laser level devices and tile spacers, we fit every tile flat to avoid hollow sounds and uneven edges. Non-staining epoxy grout prevents black grout lines, ensuring long-term, easy-to-clean tiled floors.",
    specs: ["GVT & PGVT Slabs", "Laser-Level Alignment", "Non-Staining Epoxy Grout"],
    image: "/flooring1.jpg",
    imageAlt:
      "Laser-leveled large-format GVT vitrified floor tiles fitted with non-staining epoxy grout in Delhi NCR",
    imageTitle:
      "Vitrified floor tile and anti-skid bathroom tile installation in NCR",
    linkTitle:
      "Enquire about vitrified flooring and tile installation in Delhi NCR",
    reverse: true,
  },
  {
    id: "04",
    category: "Wall Panels & TV Walls",
    title: "Long-Lasting WPC & Fluted Wall Panel Solutions - No More Repainting",
    hook: "Avoid the need to repeatedly repaint to cover damp spots and bare walls.",
    description:
      "Add architectural feature walls for living room TV backgrounds, master bedrooms, and dining rooms. Our range includes termite-resistant moulded WPC louvers, charcoal fluted wall panels, and custom veneer wall cladding with embedded electrical cabling and warm 3000K profile lights. These wall systems protect internal walls from humidity and fine plaster cracks common across Delhi NCR.",
    specs: ["Termite-Proof WPC", "Charcoal Fluted Panels", "3000K Profile Lights"],
    image: "/panel1.jpg",
    imageAlt:
      "Living room TV wall featuring charcoal fluted panels, WPC louvers, and warm 3000K profile lighting in Delhi NCR",
    imageTitle:
      "WPC fluted wall paneling and custom TV wall installation in NCR",
    linkTitle:
      "Explore WPC fluted wall panels and TV wall designs in Delhi NCR",
    reverse: false,
  },
  {
    id: "05",
    category: "Sofas & Beds",
    title: "Made-to-Measure Sofas and Hydraulic Storage Beds",
    hook: "Very few mass-produced items perfectly match the dimensions of your home-and most do not last a decade in busy family homes.",
    description:
      "We build made-to-measure L-shaped sofas, loungers, and king-sized beds with smooth hydraulic storage on solid, aged timber frames filled with non-deflating 40-density foam. Alongside new manufacturing, we also refurbish old sofas back to like-new condition. Choose from water-repellent upholstery fabrics, easy-lift under-bed storage boxes, and plush cushioned headboards.",
    specs: ["Aged Solid Timber", "40-Density Foam", "Hydraulic Bed Storage"],
    image: "/sofa4.jpg",
    imageAlt:
      "Made-to-measure L-shaped sofa and hydraulic storage bed built on solid timber with 40-density foam in Delhi NCR",
    imageTitle:
      "Custom sofa manufacturing, sofa restoration, and hydraulic beds in NCR",
    linkTitle:
      "Get a quote for custom sofas, sofa refurbishment, or hydraulic beds in NCR",
    reverse: true,
  },
  {
    id: "06",
    category: "Wall Painting & Textures",
    title: "Interior Wall Painting, Putty Leveling & Designer Textures",
    hook: "Even expensive paint peels and bubbles within one monsoon if wall dampness and putty prep are rushed.",
    description:
      "We deliver dust-free interior painting and textured feature walls across Noida, Ghaziabad, Gurugram, and Delhi. From damp-seal primers and two-coat acrylic wall putty leveling to washable luxury emulsions, royal matte finishes, and hand-troweled limewash or stucco textures, our painters mask your furniture and floors completely-leaving crisp edges and stain-resistant walls that wipe clean easily.",
    specs: ["Damp-Seal Primer", "2-Coat Putty Leveling", "Washable & Texture Finishes"],
    image: "/paint1.jpg",
    imageAlt:
      "Smooth washable interior wall paint and subtle designer texture finish in a Delhi NCR living room",
    imageTitle:
      "Interior wall painting, putty leveling, and texture wall finishes in Delhi NCR",
    linkTitle:
      "Request an interior wall painting and texture estimate in Delhi NCR",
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
                  <div className="relative h-72 sm:h-96 w-full">
                    <Image
                      src={service.image}
                      alt={service.imageAlt}
                      title={service.imageTitle}
                      fill
                      sizes="(max-width: 1024px) 100vw, 50vw"
                      className="object-cover"
                    />
                  </div>
                  <figcaption className="px-4 py-2.5 text-xs text-[#4B5E52] border-t border-[#ECE7DC] flex items-center justify-between">
                    <span>
                      {service.id} / {service.category}
                    </span>
                    <span>Noida &bull; Ghaziabad &bull; Gurugram &bull; Delhi</span>
                  </figcaption>
                </figure>
              </div>

              {/* Text & Specs */}
              <div className="service-content w-full lg:w-1/2 space-y-5">
                <div className="inline-flex items-center gap-2 text-xs font-medium uppercase tracking-[0.12em] text-[#4B5E52]">
                  <span>{service.id}</span>
                  <span>&mdash;</span>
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