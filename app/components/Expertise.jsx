"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const stats = [
  { number: 20, suffix: "+", label: "Interior Projects Undertaken" },
  { number: 500, suffix: "+", label: "Sofas Repaired" },
  { number: 300, suffix: "+", label: "New Sofas Manufactured" },
  { number: 4, suffix: "", label: "Cities Within NCR" },
];

const features = [
  {
    code: "01",
    title: "NCR-Ready Material Selection",
    description:
      "We supply and select materials-including BWP marine ply, 40-density foam, epoxies, and soft-close fittings-best suited to the NCR environment and regular daily use.",
  },
  {
    code: "02",
    title: "Measured for Exact Fit",
    description:
      "Each component-modular kitchens, sliding wardrobes, WPC cladding, and bespoke sofas and beds-is accurately measured to fit your home for a clean, reliable fit.",
  },
  {
    code: "03",
    title: "Controlled Delivery & Installation",
    description:
      "We organize and control material delivery and installation at your property, along with painting and tiling, to keep progress steady across apartments and buildings.",
  },
  {
    code: "04",
    title: "Pre-Completion Inspection & Approval",
    description:
      "Before completion, we inspect key elements at your property-door and drawer slides, bed lifts, tiled surfaces, and painted edges-so everything works before you approve.",
  },
];

const Expertise = () => {
  const sectionRef = useRef(null);
  const titleRef = useRef(null);
  const statRefs = useRef([]);
  const featureRefs = useRef([]);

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

      statRefs.current.forEach((stat, index) => {
        if (!stat) return;
        const numberElement = stat.querySelector(".stat-number");

        gsap.fromTo(
          stat,
          { y: 20, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.65,
            delay: index * 0.08,
            ease: "power3.out",
            scrollTrigger: {
              trigger: stat,
              start: "top 86%",
              toggleActions: "play none none none",
            },
          }
        );

        if (numberElement) {
          const statData = stats[index];
          const obj = { value: 0 };
          gsap.to(obj, {
            value: statData.number,
            duration: 1.6,
            delay: index * 0.08 + 0.2,
            ease: "power2.out",
            scrollTrigger: {
              trigger: stat,
              start: "top 86%",
              toggleActions: "play none none none",
            },
            onUpdate: () => {
              if (numberElement) {
                numberElement.textContent =
                  Math.round(obj.value) + statData.suffix;
              }
            },
          });
        }
      });

      featureRefs.current.forEach((feature, index) => {
        if (!feature) return;

        gsap.fromTo(
          feature,
          { y: 22, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.7,
            delay: index * 0.08,
            ease: "power3.out",
            scrollTrigger: {
              trigger: feature,
              start: "top 86%",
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
      id="expertise"
      aria-labelledby="expertise-heading"
      className="py-20 lg:py-28 bg-[#F7F5F0] text-[#18251E] border-t border-[#DDD7CA]"
    >
      <div className="container mx-auto px-4 sm:px-6 lg:px-10">
        {/* Interior & Woodwork + About Us */}
        <div
          ref={titleRef}
          className="max-w-3xl mx-auto text-center mb-14 lg:mb-16 space-y-4"
        >
          <p className="text-xs sm:text-sm font-medium uppercase tracking-[0.14em] text-[#4B5E52]">
            About Us
          </p>
          <h2
            id="expertise-heading"
            className="text-3xl sm:text-4xl lg:text-5xl font-semibold tracking-tight text-[#142019] leading-[1.12]"
          >
            Interior &amp; Woodwork
          </h2>
          <p className="text-base sm:text-lg font-medium text-[#18251E]">
            Designed to be used throughout Noida, Ghaziabad, Gurugram, and
            Delhi-using appropriately selected materials and accurately measured
            components ensures that our projects last.
          </p>
          <p className="text-base text-[#3D4B42] leading-relaxed">
            Delhi NCR&apos;s apartments and builder floors experience a variety of
            conditions including hot kitchens, wet weather (monsoons), and
            limited lift access times. We combine carefully tested materials
            together with precise on-site measurement to ensure we efficiently
            deliver quality projects from initial survey through to completion.
          </p>
        </div>

        {/* Statistics */}
        <div className="grid grid-cols-2 lg:grid-cols-4 divide-y lg:divide-y-0 lg:divide-x divide-[#DDD7CA] border border-[#DDD7CA] bg-white rounded-lg mb-14 lg:mb-16">
          {stats.map((stat, index) => (
            <div
              key={stat.label}
              ref={(el) => (statRefs.current[index] = el)}
              className="p-6 lg:p-8 text-center"
            >
              <div className="text-3xl sm:text-4xl lg:text-5xl font-semibold tabular-nums text-[#142019] mb-1.5">
                <span className="stat-number">{stat.number + stat.suffix}</span>
              </div>
              <div className="text-sm text-[#4B5E52] font-medium">
                {stat.label}
              </div>
            </div>
          ))}
        </div>

        {/* Services Execution & Quality Pillars */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          <div className="lg:col-span-5">
            <figure className="border border-[#DDD7CA] bg-white rounded-lg overflow-hidden lg:sticky lg:top-24">
              <div className="relative h-80 sm:h-[460px] lg:h-[520px] w-full">
                <Image
                  src="/sofa3.jpg"
                  alt="Custom interior woodwork, modular joinery, and sofa craftsmanship across Noida, Ghaziabad, Gurugram, and Delhi"
                  title="Interior woodwork, material selection, and site execution in Delhi NCR"
                  fill
                  sizes="(max-width: 1024px) 100vw, 40vw"
                  className="object-cover"
                />
              </div>
              <figcaption className="px-4 py-2.5 text-xs text-[#4B5E52] border-t border-[#ECE7DC] flex items-center justify-between">
                <span>Survey to Handover</span>
                <span>Noida &bull; Ghaziabad &bull; Gurugram &bull; Delhi</span>
              </figcaption>
            </figure>
          </div>

          <div className="lg:col-span-7 divide-y divide-[#DDD7CA] border-t border-b border-[#DDD7CA]">
            {features.map((feature, index) => (
              <div
                key={feature.code}
                ref={(el) => (featureRefs.current[index] = el)}
                className="py-6 flex items-start gap-5"
              >
                <span className="text-xs font-semibold tabular-nums text-[#4B5E52] pt-1 shrink-0">
                  {feature.code}
                </span>
                <div className="space-y-1.5">
                  <h3 className="text-xl font-semibold text-[#142019]">
                    {feature.title}
                  </h3>
                  <p className="text-sm sm:text-base text-[#3D4B42] leading-relaxed">
                    {feature.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Expertise;