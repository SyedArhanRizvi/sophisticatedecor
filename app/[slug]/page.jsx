import React from "react";
import Link from "next/link";
import Image from "next/image";
import { notFound } from "next/navigation";
import services from "../../public/data/services";
import ServiceMotionClient from "../components/ServiceMotionClient";
import ServiceContactForm from "../components/ServiceContactForm";

function getServiceBySlug(rawSlug) {
  const normalized = `/${String(rawSlug || "").replace(/^\/+/, "")}`;
  const list = Array.isArray(services) ? services : [];
  return list.find((item) => item.slug === normalized) || null;
}

export function generateStaticParams() {
  const list = Array.isArray(services) ? services : [];
  return list.map((item) => ({
    slug: item.slug.replace(/^\/+/, ""),
  }));
}

export default async function page({ params }) {
  const { slug } = await params;
  const service = getServiceBySlug(slug);

  if (!service) {
    notFound();
  }

  const {
    heroSection,
    serviceFocusedContent,
    whoWeAre,
    whyChooseUs,
    faqs,
  } = service;

  return (
    <ServiceMotionClient>
      <main className="bg-[#F7F5F0] text-[#18251E] min-h-screen">
        {/* Hero */}
        <section className="pt-24 pb-16 lg:pt-32 lg:pb-24 border-b border-[#DDD7CA]">
          <div className="container mx-auto px-4 sm:px-6 lg:px-10">
            <nav
              aria-label="Breadcrumb"
              className="flex items-center gap-2 text-xs sm:text-sm text-[#4B5E52] mb-6"
            >
              <Link href="/" className="hover:text-[#142019] transition-colors">
                Home
              </Link>
              <span aria-hidden="true">/</span>
              <span className="text-[#142019] font-medium">
                {heroSection?.title}
              </span>
            </nav>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
              <div className="lg:col-span-6 space-y-6">
                <p
                  data-hero-stagger
                  className="text-xs sm:text-sm font-medium uppercase tracking-[0.14em] text-[#4B5E52]"
                >
                  Noida &bull; Ghaziabad &bull; Gurugram &bull; Delhi
                </p>
                <h1
                  data-hero-stagger
                  className="text-4xl sm:text-5xl lg:text-[3.5rem] font-semibold text-[#142019] text-balance"
                >
                  {heroSection?.title}
                </h1>
                <p
                  data-hero-stagger
                  className="text-base sm:text-lg text-[#3D4B42] leading-relaxed max-w-2xl font-body"
                >
                  {heroSection?.para}
                </p>
                <div data-hero-stagger className="flex flex-wrap gap-3.5 pt-2">
                  <Link
                    href="#contact"
                    className="inline-flex items-center gap-2 bg-[#18251E] hover:bg-[#273B30] text-[#F7F5F0] px-6 py-3.5 rounded-md text-sm sm:text-base font-medium transition-colors"
                  >
                    <span>Book Free Site Visit</span>
                  </Link>
                  <Link
                    href="#specifications"
                    className="inline-flex items-center gap-2 border border-[#C9C3B6] hover:border-[#18251E] bg-white/70 text-[#18251E] px-5 py-3.5 rounded-md text-sm sm:text-base font-medium transition-colors"
                  >
                    <span>Specs &amp; Pricing Notes</span>
                  </Link>
                </div>
              </div>

              <div data-hero-stagger className="lg:col-span-6">
                <figure className="border border-[#DDD7CA] bg-white rounded-xl overflow-hidden">
                  <div className="relative h-72 sm:h-[430px] w-full">
                    <Image
                      src={heroSection?.imageSrc || "/kitchen1.jpg"}
                      alt={heroSection?.imageAlt || heroSection?.title || "Service visual"}
                      title={heroSection?.imageTitle || heroSection?.title}
                      fill
                      sizes="(max-width: 1024px) 100vw, 50vw"
                      className="object-cover"
                      priority
                    />
                  </div>
                  {heroSection?.imageTitle && (
                    <figcaption className="px-4 py-3 text-xs text-[#4B5E52] border-t border-[#ECE7DC] flex items-center justify-between">
                      <span>{heroSection.imageTitle}</span>
                      <span>Delhi NCR</span>
                    </figcaption>
                  )}
                </figure>
              </div>
            </div>
          </div>
        </section>

        {/* Service-Focused Content */}
        <section
          id="specifications"
          data-reveal
          className="py-16 lg:py-24 bg-white border-b border-[#DDD7CA]"
        >
          <div className="container mx-auto px-4 sm:px-6 lg:px-10 space-y-12">
            <div className="max-w-3xl space-y-4">
              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#4B5E52]">
                Scope &amp; Materials
              </p>
              <h2 className="text-3xl sm:text-4xl font-semibold text-[#142019]">
                {serviceFocusedContent?.heading}
              </h2>
              <p className="text-base text-[#3D4B42] leading-relaxed font-body">
                {serviceFocusedContent?.intro}
              </p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8">
              <div className="lg:col-span-5 bg-[#F7F5F0] border border-[#DDD7CA] rounded-xl p-6 sm:p-8 space-y-4">
                <h3 className="text-2xl font-semibold text-[#142019]">
                  Common Layouts &amp; Setups
                </h3>
                <ul className="space-y-3 text-sm sm:text-base text-[#18251E] font-body">
                  {(serviceFocusedContent?.layouts || []).map((layout) => (
                    <li key={layout} className="flex items-start gap-2.5">
                      <span className="mt-2 h-1.5 w-1.5 rounded-full bg-[#18251E] shrink-0" />
                      <span>{layout}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-3 gap-4">
                {(serviceFocusedContent?.materialOptions || []).map((opt) => (
                  <article
                    key={opt.zone}
                    className="bg-[#F7F5F0] border border-[#DDD7CA] rounded-xl p-5 flex flex-col justify-between"
                  >
                    <div>
                      <p className="text-xs font-semibold uppercase tracking-[0.1em] text-[#4B5E52] mb-2">
                        {opt.zone}
                      </p>
                      <p className="text-sm text-[#18251E] leading-relaxed font-body">
                        {opt.spec}
                      </p>
                    </div>
                  </article>
                ))}
              </div>
            </div>

            {serviceFocusedContent?.budgetContext && (
              <div className="bg-[#EAE5DA]/60 border border-[#DDD7CA] rounded-xl p-6 sm:p-7">
                <p className="text-xs font-semibold uppercase tracking-[0.12em] text-[#4B5E52] mb-1.5">
                  BOQ &amp; Cost Context
                </p>
                <p className="text-sm sm:text-base text-[#18251E] leading-relaxed font-body">
                  {serviceFocusedContent.budgetContext}
                </p>
              </div>
            )}

            {(serviceFocusedContent?.relatedServices || []).length > 0 && (
              <div className="pt-2">
                <p className="text-xs font-semibold uppercase tracking-[0.12em] text-[#4B5E52] mb-3">
                  Related NCR Services
                </p>
                <div className="flex flex-wrap gap-3">
                  {serviceFocusedContent.relatedServices.map((rel) => (
                    <Link
                      key={rel.slug}
                      href={rel.slug}
                      className="inline-flex items-center gap-2 px-4 py-2.5 rounded-md bg-[#F7F5F0] hover:bg-[#18251E] text-[#18251E] hover:text-[#F7F5F0] border border-[#DDD7CA] text-sm font-medium transition-colors"
                    >
                      <span>{rel.label}</span>
                      <span aria-hidden="true">&rarr;</span>
                    </Link>
                  ))}
                </div>
              </div>
            )}
          </div>
        </section>

        {/* Who We Are & Why Choose Us */}
        <section data-reveal className="py-16 lg:py-24 bg-[#F7F5F0]">
          <div className="container mx-auto px-4 sm:px-6 lg:px-10 grid grid-cols-1 lg:grid-cols-12 gap-8">
            <div className="lg:col-span-5 bg-white border border-[#DDD7CA] rounded-xl p-6 sm:p-8 space-y-5">
              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#4B5E52]">
                Who We Are
              </p>
              <h2 className="text-3xl font-semibold text-[#142019]">
                {whoWeAre?.heading}
              </h2>
              <p className="text-sm sm:text-base text-[#3D4B42] leading-relaxed font-body">
                {whoWeAre?.summary}
              </p>
              <ul className="space-y-2.5 pt-3 border-t border-[#ECE7DC] text-sm text-[#18251E] font-body">
                {(whoWeAre?.regionalCoverage || []).map((area) => (
                  <li key={area} className="flex items-start gap-2.5">
                    <span className="mt-2 h-1.5 w-1.5 rounded-full bg-[#4B5E52] shrink-0" />
                    <span>{area}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="lg:col-span-7 bg-[#18251E] text-[#F7F5F0] rounded-xl p-6 sm:p-8 lg:p-10 space-y-6">
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#A9B8AF]">
                  Why Choose Us
                </p>
                <h2 className="text-3xl font-semibold text-white mt-1">
                  {whyChooseUs?.heading}
                </h2>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                {(whyChooseUs?.points || []).map((pt, idx) => (
                  <div
                    key={pt.title}
                    className="border border-[#2E4036] rounded-lg p-5 bg-[#203128]/60 space-y-1.5"
                  >
                    <div className="text-xs font-semibold text-[#A9B8AF]">
                      0{idx + 1}
                    </div>
                    <h3 className="text-xl font-semibold text-white">
                      {pt.title}
                    </h3>
                    <p className="text-sm text-[#D5DDD8] leading-relaxed font-body">
                      {pt.detail}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* FAQs */}
        <section
          data-reveal
          className="py-16 lg:py-24 bg-white border-t border-[#DDD7CA]"
        >
          <div className="container mx-auto px-4 sm:px-6 lg:px-10 max-w-4xl">
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#4B5E52] mb-2">
              Frequently Asked Questions
            </p>
            <h2 className="text-3xl sm:text-4xl font-semibold text-[#142019] mb-8">
              {faqs?.heading}
            </h2>
            <div className="space-y-4">
              {(faqs?.items || []).map((item) => (
                <details
                  key={item.q}
                  className="group border border-[#DDD7CA] bg-[#F7F5F0] rounded-lg p-5"
                >
                  <summary className="cursor-pointer list-none font-medium text-[#142019] flex items-center justify-between gap-4">
                    <span>{item.q}</span>
                    <span
                      aria-hidden="true"
                      className="text-lg leading-none transition-transform group-open:rotate-45"
                    >
                      +
                    </span>
                  </summary>
                  <p className="mt-3 pt-3 border-t border-[#E4DFD4] text-sm sm:text-base text-[#3D4B42] leading-relaxed font-body">
                    {item.a}
                  </p>
                </details>
              ))}
            </div>
          </div>
        </section>

        {/* Shared Google Sheets Contact Form */}
        <ServiceContactForm
          serviceName={heroSection?.title || ""}
          slug={service.slug}
        />
      </main>
    </ServiceMotionClient>
  );
}