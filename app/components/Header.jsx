"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import Logo from "./Logo";

const serviceLinks = [
  {
    id: "01",
    name: "Modular Kitchens",
    slug: "/modular-kitchen",
    title:
      "Request a free BWP modular kitchen cost quote in Noida, Ghaziabad, Gurugram, and Delhi",
  },
  {
    id: "02",
    name: "Almirahs & Wardrobes",
    slug: "/modular-wardrobes-almirahs",
    title:
      "Get pricing for floor-to-ceiling sliding wardrobes and almirahs in Delhi NCR",
  },
  {
    id: "03",
    name: "Flooring & Vitrified Tiles",
    slug: "/vitrified-tile-flooring",
    title:
      "Request a quote for laser-leveled GVT/PGVT vitrified tile flooring in Delhi NCR",
  },
  {
    id: "04",
    name: "Wall Panels & TV Walls",
    slug: "/wpc-wall-panels-tv-unit",
    title:
      "Explore termite-proof WPC fluted wall panels and TV unit pricing in Delhi NCR",
  },
  {
    id: "05",
    name: "Sofas & Beds",
    slug: "/custom-sofas-and-beds",
    title:
      "Get a quote for custom L-shaped sofas, hydraulic storage beds, or sofa restoration in Delhi NCR",
  },
  {
    id: "06",
    name: "Wall Painting & Textures",
    slug: "/interior-wall-painting-textures",
    title:
      "Request a damp-seal interior wall painting, putty, and texture finish quote in Delhi NCR",
  },
];

const Header = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isMobileServicesOpen, setIsMobileServicesOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    if (isMobileMenuOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "unset";
    }
    return () => {
      document.body.style.overflow = "unset";
    };
  }, [isMobileMenuOpen]);

  const navLinks = [
    { name: "Home", href: "#home", title: "Go to home section" },
    {
      name: "Services",
      href: "#services",
      title:
        "View modular kitchens, almirahs, flooring, WPC panels, sofas & beds, and wall painting",
      hasDropdown: true,
    },
    {
      name: "Expertise",
      href: "#expertise",
      title: "View materials, joinery, and quality standards",
    },
    {
      name: "Testimonials",
      href: "#testimonials",
      title: "Read Delhi NCR homeowner reviews",
    },
    {
      name: "About",
      href: "#about",
      title: "Learn about our 10+ years of experience and 100+ team",
    },
    {
      name: "Contact",
      href: "#contact",
      title: "Contact us for a free site visit and quote",
    },
  ];

  const handleSmoothScroll = (e, href) => {
    e.preventDefault();
    setIsMobileMenuOpen(false);
    const element = document.querySelector(href);
    if (element) {
      element.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  const toggleMobileMenu = () => {
    setIsMobileMenuOpen((prev) => !prev);
  };

  return (
    <>
      <header
        aria-label="Primary Header Navigation"
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 border-b ${
          isScrolled
            ? "bg-[#F7F5F0]/95 backdrop-blur-md border-[#DDD7CA] py-3"
            : "bg-[#F7F5F0]/85 backdrop-blur-sm border-[#E6E1D6] py-4"
        }`}
      >
        <div className="container mx-auto px-4 sm:px-6 lg:px-10">
          <div className="flex items-center justify-between">
            {/* Logo */}
            <Link
              href="#home"
              title="Sophisticated Decor - Delhi NCR Home Interiors & Modular Kitchens"
              onClick={(e) => handleSmoothScroll(e, "#home")}
              className="group shrink-0"
            >
              <Logo
                className="group-hover:opacity-90 transition-opacity duration-200"
                size="default"
              />
            </Link>

            {/* Desktop Navigation Links */}
            <nav
              aria-label="Main navigation"
              className="hidden lg:flex items-center space-x-1"
            >
              {navLinks.map((link) =>
                link.hasDropdown ? (
                  <div key={link.name} className="relative group">
                    <a
                      href={link.href}
                      title={link.title}
                      onClick={(e) => handleSmoothScroll(e, link.href)}
                      className="inline-flex items-center gap-1 px-3.5 py-2 text-[#2B3A31] hover:text-[#142019] transition-colors font-medium text-sm rounded-md hover:bg-[#EAE5DA]/70"
                    >
                      <span>{link.name}</span>
                      <svg
                        className="w-3.5 h-3.5 transition-transform duration-200 group-hover:rotate-180"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                        aria-hidden="true"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M19 9l-7 7-7-7"
                        />
                      </svg>
                    </a>

                    {/* Hover Dropdown */}
                    <div className="absolute left-0 top-full pt-2 w-64 opacity-0 invisible translate-y-1 group-hover:opacity-100 group-hover:visible group-hover:translate-y-0 group-focus-within:opacity-100 group-focus-within:visible group-focus-within:translate-y-0 transition-all duration-200 z-50">
                      <div className="bg-[#F7F5F0] border border-[#DDD7CA] rounded-lg shadow-xl py-2">
                        {serviceLinks.map((service) => (
                          <Link
                            key={service.id}
                            href={service.slug}
                            title={service.title}
                            className="flex items-center justify-between px-4 py-2.5 text-sm text-[#2B3A31] hover:text-[#142019] hover:bg-[#EAE5DA]/80 transition-colors"
                          >
                            <span className="font-medium">{service.name}</span>
                            <span className="text-[11px] text-[#6B7A70] font-mono">
                              {service.id}
                            </span>
                          </Link>
                        ))}
                      </div>
                    </div>
                  </div>
                ) : (
                  <a
                    key={link.name}
                    href={link.href}
                    title={link.title}
                    onClick={(e) => handleSmoothScroll(e, link.href)}
                    className="px-3.5 py-2 text-[#2B3A31] hover:text-[#142019] transition-colors font-medium text-sm rounded-md hover:bg-[#EAE5DA]/70"
                  >
                    {link.name}
                  </a>
                )
              )}
            </nav>

            {/* Desktop Call CTA */}
            <div className="hidden lg:flex items-center">
              <a
                href="tel:+919027418414"
                title="Call +91 90274 18414 for interior and carpentry enquiries in Delhi NCR"
                aria-label="Call +91 90274 18414"
                className="inline-flex items-center gap-2 bg-[#18251E] hover:bg-[#273B30] text-[#F7F5F0] px-5 py-2.5 rounded-md transition-colors font-medium text-sm"
              >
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
                    d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"
                  />
                </svg>
                <span>Call Now</span>
              </a>
            </div>

            {/* Mobile Menu Button */}
            <button
              type="button"
              onClick={toggleMobileMenu}
              title={
                isMobileMenuOpen
                  ? "Close navigation menu"
                  : "Open navigation menu"
              }
              className="lg:hidden relative w-10 h-10 flex items-center justify-center text-[#142019] hover:bg-[#EAE5DA] rounded-md transition-colors cursor-pointer"
              aria-label="Toggle menu"
              aria-expanded={isMobileMenuOpen}
            >
              <span className="sr-only">Toggle menu</span>
              <div className="w-5 h-5 flex flex-col justify-center items-center gap-1.5">
                <span
                  className={`block h-0.5 w-5 bg-current transform transition-transform duration-300 ${
                    isMobileMenuOpen ? "rotate-45 translate-y-2" : ""
                  }`}
                />
                <span
                  className={`block h-0.5 w-5 bg-current transition-opacity duration-200 ${
                    isMobileMenuOpen ? "opacity-0" : "opacity-100"
                  }`}
                />
                <span
                  className={`block h-0.5 w-5 bg-current transform transition-transform duration-300 ${
                    isMobileMenuOpen ? "-rotate-45 -translate-y-2" : ""
                  }`}
                />
              </div>
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Menu Drawer */}
      <div
        className={`fixed inset-0 z-40 lg:hidden transition-opacity duration-300 ${
          isMobileMenuOpen
            ? "opacity-100 visible pointer-events-auto"
            : "opacity-0 invisible pointer-events-none"
        }`}
      >
        <div
          className="absolute inset-0 bg-[#142019]/55 backdrop-blur-[2px]"
          onClick={toggleMobileMenu}
        />

        <aside
          aria-label="Mobile Navigation"
          className={`absolute top-0 right-0 h-full w-80 max-w-[85vw] bg-[#F7F5F0] text-[#18251E] border-l border-[#DDD7CA] shadow-2xl transform transition-transform duration-300 ${
            isMobileMenuOpen ? "translate-x-0" : "translate-x-full"
          }`}
        >
          <div className="flex flex-col h-full">
            <div className="flex items-center justify-between p-5 border-b border-[#DDD7CA]">
              <Logo size="small" />
              <button
                type="button"
                onClick={toggleMobileMenu}
                title="Close mobile menu"
                aria-label="Close mobile menu"
                className="w-9 h-9 flex items-center justify-center text-[#2B3A31] hover:bg-[#EAE5DA] rounded-md transition-colors cursor-pointer"
              >
                <svg
                  className="w-5 h-5"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                  aria-hidden="true"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M6 18L18 6M6 6l12 12"
                  />
                </svg>
              </button>
            </div>

            <nav className="flex-1 overflow-y-auto py-5 px-4">
              <div className="space-y-1">
                {navLinks.map((link) =>
                  link.hasDropdown ? (
                    <div key={link.name}>
                      <button
                        type="button"
                        onClick={() =>
                          setIsMobileServicesOpen((prev) => !prev)
                        }
                        title={link.title}
                        aria-expanded={isMobileServicesOpen}
                        className="w-full flex items-center justify-between px-4 py-3 text-[#18251E] hover:bg-[#EAE5DA] rounded-md transition-colors font-medium text-sm cursor-pointer"
                      >
                        <span>{link.name}</span>
                        <svg
                          className={`w-4 h-4 transition-transform duration-200 ${
                            isMobileServicesOpen ? "rotate-180" : ""
                          }`}
                          fill="none"
                          stroke="currentColor"
                          viewBox="0 0 24 24"
                          aria-hidden="true"
                        >
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth={2}
                            d="M19 9l-7 7-7-7"
                          />
                        </svg>
                      </button>

                      {isMobileServicesOpen && (
                        <div className="mt-1 ml-3 pl-3 border-l border-[#DDD7CA] space-y-0.5">
                          {serviceLinks.map((service) => (
                            <Link
                              key={service.id}
                              href={service.slug}
                              title={service.title}
                              onClick={() => setIsMobileMenuOpen(false)}
                              className="flex items-center justify-between px-3 py-2.5 text-sm text-[#2B3A31] hover:text-[#142019] hover:bg-[#EAE5DA]/80 rounded-md transition-colors"
                            >
                              <span>{service.name}</span>
                              <span className="text-[11px] text-[#6B7A70] font-mono">
                                {service.id}
                              </span>
                            </Link>
                          ))}
                        </div>
                      )}
                    </div>
                  ) : (
                    <a
                      key={link.name}
                      href={link.href}
                      title={link.title}
                      onClick={(e) => handleSmoothScroll(e, link.href)}
                      className="block px-4 py-3 text-[#18251E] hover:bg-[#EAE5DA] rounded-md transition-colors font-medium text-sm"
                    >
                      {link.name}
                    </a>
                  )
                )}
              </div>
            </nav>

            <div className="p-5 border-t border-[#DDD7CA] space-y-3 bg-white/60">
              <a
                href="tel:+919027418414"
                onClick={toggleMobileMenu}
                title="Call +91 90274 18414"
                className="flex items-center justify-center gap-2 bg-[#18251E] hover:bg-[#273B30] text-[#F7F5F0] px-5 py-3 rounded-md transition-colors font-medium text-sm w-full"
              >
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
                    d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"
                  />
                </svg>
                <span>Call +91 90274 18414</span>
              </a>
              <div className="text-center text-xs text-[#4B5E52] space-y-1">
                <p className="font-medium text-[#18251E]">
                  Noida, Ghaziabad, Gurugram &amp; Delhi
                </p>
                <a
                  href="mailto:sophisticatedecor.site@gmail.com"
                  title="Email sophisticatedecor.site@gmail.com"
                  className="text-[#4B5E52] hover:text-[#142019] break-all"
                >
                  sophisticatedecor.site@gmail.com
                </a>
              </div>
            </div>
          </div>
        </aside>
      </div>
    </>
  );
};

export default Header;