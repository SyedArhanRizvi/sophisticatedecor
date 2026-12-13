"use client";

import { useState, useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const testimonials = [
  {
    id: 1,
    name: "Rohit Verma",
    locality: "Sector 75, Noida",
    property: "3BHK Apartment",
    service: "Modular Kitchens",
    rating: 5,
    text: "Our old builder kitchen started swelling near the sink after two monsoons. They rebuilt the entire parallel kitchen in 100% BWP marine ply with soft-close tandem channels and a quartz top. Even after heavy daily tadka cooking, the shutters and chimney alignment haven't budged.",
  },
  {
    id: 2,
    name: "Neha & Saurabh Tandon",
    locality: "Indirapuram, Ghaziabad",
    property: "3BHK Flat",
    service: "Almirahs & Wardrobes",
    rating: 5,
    text: "Walkway space in our master bedroom was tight, so hinged doors were a pain. They built two floor-to-ceiling sliding almirahs with frosted glass panels and an overhead loft for winter quilts. Zero dust gaps on top and the tracks glide smoothly.",
  },
  {
    id: 3,
    name: "Harish Chawla",
    locality: "DLF Phase 4, Gurugram",
    property: "Builder Floor",
    service: "Flooring & Tiles",
    rating: 5,
    text: "We replaced our old scratched flooring with large-format GVT vitrified slabs and anti-skid tiles in all three bathrooms. Their tilers used laser levels and stain-proof epoxy grout-not a single hollow tile sound, and hard water hasn't turned the joints black.",
  },
  {
    id: 4,
    name: "Meenakshi Iyer",
    locality: "Dwarka Sector 12, Delhi",
    property: "DDA Flat",
    service: "Wall Paneling",
    rating: 5,
    text: "Our living room wall had recurring damp patches every rainy season no matter how many times we repainted. Installing charcoal fluted panels and WPC louvers with warm 3000K LED strips fixed the wall permanently and gave our TV unit a clean finish.",
  },
  {
    id: 5,
    name: "Ankur Bhatia",
    locality: "Sector 137, Noida",
    property: "2BHK Apartment",
    service: "Sofas & Beds",
    rating: 5,
    text: "Ready-made L-shaped sofas either blocked our balcony door or felt too soft. They built a custom 7-seater sofa on seasoned wood with 40-density foam and a king-size hydraulic storage bed that lifts easily with one hand. Delivered right within our society's lift hours.",
  },
  {
    id: 6,
    name: "Kavita Deshmukh",
    locality: "Raj Nagar Extension, Ghaziabad",
    property: "3BHK Flat",
    service: "Wall Painting & Textures",
    rating: 5,
    text: "Before moving in, we got complete two-coat putty leveling, damp-seal primer, and washable matte paint done across the house, plus a limewash texture wall behind the bed. They covered every floor and window properly, so there were no paint splatters anywhere.",
  },
  {
    id: 7,
    name: "Siddharth Malhotra",
    locality: "Sohna Road, Gurugram",
    property: "3BHK Apartment",
    service: "Modular Kitchens",
    rating: 5,
    text: "They converted our cramped L-shaped kitchen into a functional U-shaped layout with a tall pantry pull-out and corner magic unit. Measurements were taken twice before factory cutting, so every cabinet fit into the corner wall without ugly filler strips.",
  },
  {
    id: 8,
    name: "Pooja & Manish Agarwal",
    locality: "Lajpat Nagar, Delhi",
    property: "Independent Floor",
    service: "Sofas & Beds",
    rating: 5,
    text: "Instead of throwing away our 9-year-old solid teak sofa set, we had them replace the sagging webbing, put fresh 40-density foam, and re-upholster it in spill-resistant fabric. It feels firmer and more comfortable than most new sofas we checked in showrooms.",
  },
  {
    id: 9,
    name: "Deepak Nautiyal",
    locality: "Sector 62, Noida",
    property: "3BHK Flat",
    service: "Wall Paneling",
    rating: 5,
    text: "We wanted a clean master bedroom headboard wall with hidden wiring for bedside lamps and switches. Their team installed walnut-finish WPC louvers and veneer cladding in two days with zero messy dust left behind.",
  },
  {
    id: 10,
    name: "Shweta Kulkarni",
    locality: "Vaishali, Ghaziabad",
    property: "2BHK Apartment",
    service: "Almirahs & Wardrobes",
    rating: 5,
    text: "They designed a full-height wardrobe with a built-in study ledge and sensor lights inside the hanging section. Every drawer uses soft-close channels and the laminate edges are sealed cleanly so there's zero peeling.",
  },
  {
    id: 11,
    name: "Gaurav Khanna",
    locality: "Sector 56, Gurugram",
    property: "3BHK Apartment",
    service: "Flooring & Tiles",
    rating: 5,
    text: "We hired them for balcony wood-plank tiles and kitchen dado tile work. The slope toward the drain is spot on-rainwater never pools outside now, and the epoxy grout lines match the tile shade seamlessly.",
  },
  {
    id: 12,
    name: "Nandini Sengupta",
    locality: "Mayur Vihar Phase 1, Delhi",
    property: "3BHK Flat",
    service: "Wall Painting & Textures",
    rating: 5,
    text: "Kids' crayon marks and monsoon hairline cracks made our hallway look tired. After proper crack filling, damp-proof base coats, and washable emulsion paint, the walls wipe clean with a damp cloth without losing their matte sheen.",
  },
];

const categories = [
  "All",
  "Modular Kitchens",
  "Almirahs & Wardrobes",
  "Flooring & Tiles",
  "Wall Paneling",
  "Sofas & Beds",
  "Wall Painting & Textures",
];

const Testimonials = () => {
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [visibleCount, setVisibleCount] = useState(6);
  const sectionRef = useRef(null);
  const titleRef = useRef(null);
  const gridRef = useRef(null);

  const filteredTestimonials =
    selectedCategory === "All"
      ? testimonials
      : testimonials.filter((item) => item.service === selectedCategory);

  const visibleTestimonials = filteredTestimonials.slice(0, visibleCount);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        titleRef.current,
        { y: 26, opacity: 0 },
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
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  useEffect(() => {
    if (!gridRef.current) return;
    gsap.fromTo(
      gridRef.current.children,
      { y: 18, opacity: 0 },
      {
        y: 0,
        opacity: 1,
        duration: 0.45,
        stagger: 0.06,
        ease: "power2.out",
      }
    );
  }, [selectedCategory, visibleCount]);

  const handleCategoryChange = (category) => {
    setSelectedCategory(category);
    setVisibleCount(6);
  };

  return (
    <section
      ref={sectionRef}
      id="testimonials"
      aria-labelledby="testimonials-heading"
      className="py-20 lg:py-28 bg-[#F7F5F0] text-[#18251E] border-t border-[#DDD7CA]"
    >
      <div className="container mx-auto px-4 sm:px-6 lg:px-10">
        {/* Centered Header */}
        <div
          ref={titleRef}
          className="max-w-3xl mx-auto text-center mb-12 lg:mb-14 space-y-4"
        >
          <p className="text-xs sm:text-sm font-medium uppercase tracking-[0.14em] text-[#4B5E52]">
            Verified Homeowner Reviews &bull; Delhi NCR
          </p>
          <h2
            id="testimonials-heading"
            className="text-3xl sm:text-4xl lg:text-5xl font-semibold tracking-tight text-[#142019] leading-[1.12]"
          >
            What Homeowners Across Noida, Ghaziabad, Gurugram &amp; Delhi Say
          </h2>
          <p className="text-base text-[#3D4B42] leading-relaxed">
            Real feedback from families across Delhi NCR on our modular
            kitchens, floor-to-ceiling almirahs, vitrified tiling, WPC wall
            panels, custom sofas and beds, and interior painting work.
          </p>
        </div>

        {/* Service Filter Tabs */}
        <div
          role="tablist"
          aria-label="Filter client reviews by interior service"
          className="flex flex-wrap items-center justify-center gap-2 mb-10 lg:mb-12"
        >
          {categories.map((category) => {
            const isActive = selectedCategory === category;
            const count =
              category === "All"
                ? testimonials.length
                : testimonials.filter((t) => t.service === category).length;

            return (
              <button
                key={category}
                type="button"
                role="tab"
                aria-selected={isActive}
                title={`Filter reviews for ${category}`}
                onClick={() => handleCategoryChange(category)}
                className={`px-3.5 py-2 rounded-md text-xs sm:text-sm font-medium transition-colors border cursor-pointer ${
                  isActive
                    ? "bg-[#18251E] text-[#F7F5F0] border-[#18251E]"
                    : "bg-white text-[#2B3A31] border-[#D4CEC1] hover:border-[#18251E]"
                }`}
              >
                {category}{" "}
                <span
                  className={`ml-1 text-xs ${
                    isActive ? "text-[#C5D1C9]" : "text-[#6D7971]"
                  }`}
                >
                  ({count})
                </span>
              </button>
            );
          })}
        </div>

        {/* Testimonials Grid */}
        <div
          ref={gridRef}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {visibleTestimonials.map((item) => (
            <figure
              key={item.id}
              className="flex flex-col justify-between bg-white border border-[#DDD7CA] rounded-lg p-6 sm:p-7"
            >
              <div>
                {/* Top Row: Service Tag + Rating */}
                <div className="flex items-center justify-between gap-2 pb-4 mb-4 border-b border-[#ECE7DC]">
                  <span className="text-[11px] font-medium uppercase tracking-[0.1em] text-[#4B5E52] bg-[#F7F5F0] px-2.5 py-1 rounded border border-[#E2DDD2]">
                    {item.service}
                  </span>
                  <div
                    className="flex items-center gap-0.5 text-[#C68B2C]"
                    aria-label={`${item.rating} out of 5 stars`}
                  >
                    {[...Array(item.rating)].map((_, i) => (
                      <svg
                        key={i}
                        className="w-4 h-4"
                        fill="currentColor"
                        viewBox="0 0 20 20"
                        aria-hidden="true"
                      >
                        <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                      </svg>
                    ))}
                  </div>
                </div>

                {/* Quote */}
                <blockquote className="text-sm sm:text-base text-[#2D3B33] leading-relaxed">
                  &ldquo;{item.text}&rdquo;
                </blockquote>
              </div>

              {/* Author Footer */}
              <figcaption className="pt-5 mt-6 border-t border-[#ECE7DC] flex items-center justify-between gap-2">
                <div>
                  <div className="text-sm font-semibold text-[#142019]">
                    {item.name}
                  </div>
                  <div className="text-xs text-[#556159] mt-0.5">
                    {item.locality}
                  </div>
                </div>
                <span className="text-[11px] font-medium text-[#4B5E52] bg-[#F7F5F0] px-2.5 py-1 rounded">
                  {item.property}
                </span>
              </figcaption>
            </figure>
          ))}
        </div>

        {/* Show More / Show Less Control */}
        {filteredTestimonials.length > 6 && (
          <div className="mt-10 text-center">
            <button
              type="button"
              onClick={() =>
                setVisibleCount((prev) =>
                  prev < filteredTestimonials.length
                    ? filteredTestimonials.length
                    : 6
                )
              }
              title={
                visibleCount < filteredTestimonials.length
                  ? "Show all 12 Delhi NCR client reviews"
                  : "Show fewer client reviews"
              }
              className="inline-flex items-center gap-2 border border-[#18251E] text-[#18251E] hover:bg-[#18251E] hover:text-[#F7F5F0] px-6 py-3 rounded-md text-sm font-medium transition-colors cursor-pointer"
            >
              <span>
                {visibleCount < filteredTestimonials.length
                  ? `View All ${filteredTestimonials.length} Client Reviews`
                  : "Show Fewer Reviews"}
              </span>
            </button>
          </div>
        )}
      </div>
    </section>
  );
};

export default Testimonials;