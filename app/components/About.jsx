"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { usePopup } from "../context/PopupContext";

gsap.registerPlugin(ScrollTrigger);

const teamMetrics = [
  { value: "10+ Years", label: "Interior & Carpentry Experience in NCR" },
  { value: "100+ Team", label: "Carpenters, Painters, Welders & Sofa Craftsmen" },
  { value: "In Site & Off-Site", label: "Dual Execution Workflow" },
  { value: "Written", label: "Material & Workmanship Guarantee" },
];

const workflows = [
  {
    code: "01",
    tag: "At Your Property",
    title: "In Site",
    description:
      "Ideal for installing modular kitchens, floor-to-ceiling almirahs, vitrified tiles, WPC walls, and urgent on-site sofa re-upholstering at your property or builder floor.",
    points: [
      "Avoid having to move your existing furniture",
      "Floor, window, and appliance protection during work",
      "Arranged around society lift access times with daily tidy-up",
    ],
  },
  {
    code: "02",
    tag: "At Our Workshop",
    title: "Off-Site",
    description:
      "Ideal for bespoke modular frames, expertly applied edging, metal welding, bespoke sofas and beds, together with complete re-upholstering of sofas.",
    points: [
      "Access to large off-site equipment for highly accurate cutting",
      "Experienced craftspeople building with quality timber and metal",
      "Complete disassembly and re-upholstering of sofas using 40-density foam",
      "Safe collection and doorstep delivery throughout the Delhi NCR region",
    ],
  },
];

const guarantees = [
  {
    code: "01",
    title: "Real Materials",
    description:
      "We use genuine-and never substitute-BWP-grade ply, 40-density foam, anti-stain epoxy grout, and recognized-brand soft-close mechanisms.",
  },
  {
    code: "02",
    title: "Workmanship",
    description:
      "We offer a written guarantee covering all key areas-including joints, bed-raising systems, drawer slides, and waterproof preparation-so nothing comes loose or droops.",
  },
  {
    code: "03",
    title: "Aftercare",
    description:
      "Following handover, our engineers visit properties across Noida, Ghaziabad, Gurugram, and Delhi to adjust cupboard doors and sliding tracks or handle minor post-move-in needs.",
  },
];

const About = () => {
  const sectionRef = useRef(null);
  const headerRef = useRef(null);
  const cardRefs = useRef([]);
  const guaranteeRef = useRef(null);
  const { openPopup } = usePopup();

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        headerRef.current,
        { y: 26, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.75,
          ease: "power3.out",
          scrollTrigger: {
            trigger: headerRef.current,
            start: "top 82%",
            toggleActions: "play none none none",
          },
        }
      );

      cardRefs.current.forEach((card, index) => {
        if (!card) return;
        gsap.fromTo(
          card,
          { y: 24, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.75,
            delay: index * 0.12,
            ease: "power3.out",
            scrollTrigger: {
              trigger: card,
              start: "top 85%",
              toggleActions: "play none none none",
            },
          }
        );
      });

      if (guaranteeRef.current) {
        gsap.fromTo(
          guaranteeRef.current,
          { y: 22, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.75,
            ease: "power3.out",
            scrollTrigger: {
              trigger: guaranteeRef.current,
              start: "top 86%",
              toggleActions: "play none none none",
            },
          }
        );
      }
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="about"
      aria-labelledby="about-heading"
      className="py-20 lg:py-28 bg-white text-[#18251E] border-t border-[#DDD7CA] overflow-x-hidden"
    >
      <div className="container mx-auto px-4 sm:px-6 lg:px-10">
        {/* Who We Are & About Us */}
        <div
          ref={headerRef}
          className="max-w-3xl mx-auto text-center mb-12 lg:mb-16 space-y-4"
        >
          <p className="text-xs sm:text-sm font-medium uppercase tracking-[0.14em] text-[#4B5E52]">
            Who We Are
          </p>
          <h2
            id="about-heading"
            className="text-3xl sm:text-4xl lg:text-5xl font-semibold tracking-tight text-[#142019] leading-[1.12]"
          >
            10+ Years Experience Providing Interior Services Including Carpentry &ndash; Delhi NCR
          </h2>
          <p className="text-base sm:text-lg font-medium text-[#18251E]">
            No middlemen &ndash; we have our own team of 100+ carpenters,
            painters, welders, tilers, and sofa craftsmen.
          </p>
          <p className="text-sm sm:text-base text-[#3D4B42] leading-relaxed">
            Having started as a furniture and fabric business, over the last 10
            years we have developed into a company able to provide end-to-end
            services for your interiors. Our team of over 100-including
            specialist modular carpenters, painters, welders, vitrified tile
            installers, and sofa and bed craftsmen-manages every aspect of
            your project, from sawing boards through to post-completion tidying
            up at your property or builder floor.
          </p>
        </div>

        {/* Team & Experience Strip */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 divide-y sm:divide-y-0 sm:divide-x divide-[#DDD7CA] border border-[#DDD7CA] bg-[#F7F5F0] rounded-lg mb-12 lg:mb-16">
          {teamMetrics.map((item) => (
            <div key={item.label} className="p-5 sm:p-6 text-center">
              <div className="text-2xl sm:text-3xl font-semibold text-[#142019]">
                {item.value}
              </div>
              <div className="text-xs sm:text-sm text-[#4B5E52] mt-1">
                {item.label}
              </div>
            </div>
          ))}
        </div>

        {/* Service 1 (In Site) & Service 2 (Off-Site) */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 lg:gap-8 mb-12 lg:mb-16">
          {workflows.map((flow, index) => (
            <article
              key={flow.code}
              ref={(el) => (cardRefs.current[index] = el)}
              className="bg-[#F7F5F0] border border-[#DDD7CA] rounded-lg p-6 sm:p-8 flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between gap-2 pb-4 mb-5 border-b border-[#DDD7CA]">
                  <span className="text-xs font-semibold uppercase tracking-[0.12em] text-[#4B5E52]">
                   {flow.tag}
                  </span>
                  <span className="text-xs font-medium text-[#18251E] bg-white px-2.5 py-1 rounded border border-[#D4CEC1]">
                    Delhi NCR
                  </span>
                </div>

                <h3 className="text-2xl font-semibold text-[#142019] mb-3">
                  {flow.title}
                </h3>

                <p className="text-sm sm:text-base text-[#3D4B42] leading-relaxed mb-6">
                  {flow.description}
                </p>

                <ul className="space-y-3 border-t border-[#E4DFD4] pt-5">
                  {flow.points.map((point) => (
                    <li
                      key={point}
                      className="flex items-start gap-3 text-sm sm:text-base text-[#18251E]"
                    >
                      <svg
                        className="w-4 h-4 text-[#18251E] mt-1 shrink-0"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                        aria-hidden="true"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M5 13l4 4L19 7"
                        />
                      </svg>
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </article>
          ))}
        </div>

        {/* Quality & Warranty Block */}
        <div
          ref={guaranteeRef}
          className="bg-[#18251E] text-[#F7F5F0] rounded-xl p-6 sm:p-8 lg:p-10"
        >
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 pb-6 mb-6 border-b border-[#2E4036]">
            <div>
              <p className="text-xs font-medium uppercase tracking-[0.14em] text-[#A9B8AF]">
                Written Assurance &bull; Delhi NCR
              </p>
              <h3 className="text-2xl sm:text-3xl font-semibold tracking-tight mt-1">
                Quality &amp; Warranty
              </h3>
            </div>
            <a
              href="#contact"
              onClick={(e) => {
                e.preventDefault();
                openPopup();
              }}
              title="Book a free site visit and consultation with our Delhi NCR team"
              aria-label="Book a free site visit and consultation with our Delhi NCR team"
              className="inline-flex items-center justify-center gap-2 bg-[#F7F5F0] hover:bg-white text-[#142019] px-5 py-3 rounded-md text-sm font-medium transition-colors self-start lg:self-auto"
            >
              <span>Book a Site Visit</span>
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

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
            {guarantees.map((item) => (
              <div key={item.code} className="space-y-2">
                <div className="text-xs font-semibold uppercase tracking-[0.12em] text-[#A9B8AF]">
                  {item.code}
                </div>
                <h4 className="text-lg font-semibold text-white">
                  {item.title}
                </h4>
                <p className="text-sm text-[#D5DDD8] leading-relaxed">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;