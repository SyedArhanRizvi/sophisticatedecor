"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import gsap from "gsap";

const GOOGLE_SHEETS_URL =
  "https://script.google.com/macros/s/AKfycbzLS7hIONLeu0FRHPix2yYu-yrhX84sGG_U1wvoNJ2qcojW5VoeHQPDaTmCZ_AOslfy/exec";

const Hero = () => {
  const heroRef = useRef(null);
  const titleRef = useRef(null);
  const subtitleRef = useRef(null);
  const ctaRef = useRef(null);
  const imagesRef = useRef(null);
  const statsRef = useRef(null);

  const [phone, setPhone] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [showResponse, setShowResponse] = useState(false);
  const [responseMessage, setResponseMessage] = useState("");
  const [responseType, setResponseType] = useState("success");

  const handleSmoothScroll = (e, href) => {
    e.preventDefault();
    const element = document.querySelector(href);
    if (element) {
      element.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  const validateIndianPhone = (phoneNumber) => {
    let cleaned = phoneNumber.replace(/[\s\-\(\)]/g, "");

    if (cleaned.startsWith("+91")) {
      cleaned = cleaned.substring(3);
    } else if (cleaned.startsWith("91") && cleaned.length === 12) {
      cleaned = cleaned.substring(2);
    } else if (cleaned.startsWith("0") && cleaned.length === 11) {
      cleaned = cleaned.substring(1);
    }

    if (cleaned.length !== 10) {
      return { valid: false, message: "Phone number must be 10 digits" };
    }

    if (!/^\d+$/.test(cleaned)) {
      return { valid: false, message: "Phone number must contain only digits" };
    }

    if (!/^[6-9]/.test(cleaned)) {
      return {
        valid: false,
        message: "Phone number must start with 6, 7, 8, or 9",
      };
    }

    return { valid: true, cleaned };
  };

  async function sendToGoogleSheet(formData) {
    try {
      const response = await fetch(GOOGLE_SHEETS_URL, {
        method: "POST",
        body: JSON.stringify(formData),
      });

      const result = await response.json();
      return result;
    } catch (error) {
      console.error("Error:", error);
      throw error;
    }
  }

  const handleSubmit = async (e) => {
    e.preventDefault();
    setShowResponse(false);

    if (!phone.trim()) {
      setResponseMessage("Please enter a phone number");
      setResponseType("error");
      setShowResponse(true);
      setTimeout(() => setShowResponse(false), 3000);
      return;
    }

    const validation = validateIndianPhone(phone);
    if (!validation.valid) {
      setResponseMessage(validation.message);
      setResponseType("error");
      setShowResponse(true);
      setTimeout(() => setShowResponse(false), 3000);
      return;
    }

    setIsLoading(true);

    const now = new Date();
    const payload = {
      name: "",
      phone: validation.cleaned,
      message: "",
      date: now.toLocaleDateString("en-GB"),
      time: now.toLocaleTimeString(),
    };

    try {
      await sendToGoogleSheet(payload);
      setResponseMessage("Callback request saved. We will reach out shortly.");
      setResponseType("success");
      setShowResponse(true);
      setPhone("");
      setTimeout(() => setShowResponse(false), 3000);
    } catch (err) {
      setResponseMessage("Could not save number. Please try again.");
      setResponseType("error");
      setShowResponse(true);
      setTimeout(() => setShowResponse(false), 3000);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        titleRef.current,
        { y: 24, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.7, delay: 0.15, ease: "power3.out" }
      );

      gsap.fromTo(
        subtitleRef.current,
        { y: 18, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.7, delay: 0.3, ease: "power3.out" }
      );

      gsap.fromTo(
        ctaRef.current,
        { y: 16, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.65, delay: 0.45, ease: "power3.out" }
      );

      gsap.fromTo(
        imagesRef.current?.children || [],
        { y: 20, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.75,
          delay: 0.5,
          stagger: 0.15,
          ease: "power3.out",
        }
      );

      gsap.fromTo(
        statsRef.current?.children || [],
        { y: 14, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.55,
          delay: 0.7,
          stagger: 0.08,
          ease: "power3.out",
        }
      );
    }, heroRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={heroRef}
      id="home"
      aria-label="Turnkey Home Interiors and Modular Kitchens in Delhi NCR"
      className="relative bg-[#F7F5F0] text-[#18251E] min-h-screen flex flex-col justify-between pt-24 pb-12"
    >
      {/* Main Hero Grid */}
      <div className="container mx-auto px-4 sm:px-6 lg:px-10 py-8 lg:py-14">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Left Column - Copy & Primary Actions */}
          <div className="lg:col-span-6 space-y-6">
            <p className="text-xs sm:text-sm font-medium uppercase tracking-[0.14em] text-[#4B5E52]">
              Noida &bull; Ghaziabad &bull; Gurugram &bull; Delhi
            </p>

            <h1
              ref={titleRef}
              className="text-4xl sm:text-5xl lg:text-[3.5rem] font-semibold tracking-tight text-[#142019] leading-[1.08]"
            >
              Turnkey Home Interiors &amp;
              <br />
              Modular Kitchens
            </h1>

            <p
              ref={subtitleRef}
              className="text-base sm:text-lg text-[#3D4B42] max-w-xl leading-relaxed"
            >
              We design and build sturdy, move-in-ready homes and kitchens
              across Noida, Ghaziabad, Gurugram, and Delhi. Our work covers
              custom modular kitchens, floor-to-ceiling almirahs, WPC wall
              panels, and vitrified floor tiles.
            </p>

            <div
              ref={ctaRef}
              className="flex flex-wrap items-center gap-4 pt-1"
            >
              <a
                href="#contact"
                onClick={(e) => handleSmoothScroll(e, "#contact")}
                title="Request a turnkey home interior or modular kitchen quote in Delhi NCR"
                className="inline-flex items-center gap-2.5 bg-[#18251E] hover:bg-[#273B30] text-[#F7F5F0] px-6 py-3.5 rounded-md text-sm sm:text-base font-medium transition-colors"
              >
                <span>Request a Cost Quote</span>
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

              <a
                href="#services"
                onClick={(e) => handleSmoothScroll(e, "#services")}
                title="Explore modular kitchen, almirah, WPC paneling, and vitrified tile services"
                className="inline-flex items-center gap-2 border border-[#C9C3B6] hover:border-[#18251E] text-[#18251E] px-5 py-3.5 rounded-md text-sm sm:text-base font-medium transition-colors bg-white/60"
              >
                <span>View Services</span>
              </a>
            </div>
          </div>

          {/* Right Column - Architectural Image Pair */}
          <div
            ref={imagesRef}
            className="lg:col-span-6 grid grid-cols-1 sm:grid-cols-2 gap-4 lg:gap-5"
          >
            <figure className="group border border-[#DDD7CA] bg-white rounded-lg overflow-hidden">
              <div className="relative h-72 sm:h-[420px] w-full">
                <Image
                  src="/sofa4.jpg"
                  alt="Full home living space with custom seating, WPC wall paneling, and vitrified flooring in Delhi NCR"
                  title="Turnkey living room interior and WPC wall paneling in Delhi NCR"
                  fill
                  className="object-cover"
                  priority
                />
              </div>
              <figcaption className="px-4 py-2.5 text-xs text-[#4B5E52] border-t border-[#ECE7DC] flex items-center justify-between">
                <span>Living &amp; WPC Paneling</span>
                <span>Turnkey Fit-Out</span>
              </figcaption>
            </figure>

            <figure className="group border border-[#DDD7CA] bg-white rounded-lg overflow-hidden sm:mt-8">
              <div className="relative h-72 sm:h-[420px] w-full">
                <Image
                  src="/kitchen1.jpg"
                  alt="Custom modular kitchen with durable cabinetry and countertop built for homes in Noida, Ghaziabad, Gurugram, and Delhi"
                  title="Custom modular kitchen and floor-to-ceiling cabinetry in NCR"
                  fill
                  className="object-cover"
                  priority
                />
              </div>
              <figcaption className="px-4 py-2.5 text-xs text-[#4B5E52] border-t border-[#ECE7DC] flex items-center justify-between">
                <span>Modular Kitchens</span>
                <span>Custom Built</span>
              </figcaption>
            </figure>
          </div>
        </div>
      </div>

      {/* Bottom Strip - Free Site Visit Callback & Key Numbers */}
      <div className="container mx-auto px-4 sm:px-6 lg:px-10 pt-6 border-t border-[#DDD7CA]">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
          {/* Callback Input */}
          <div className="lg:col-span-6 space-y-3">
            <p className="text-sm sm:text-base font-medium text-[#18251E]">
              Call us or leave your number for a free site visit and clear cost
              quote across Delhi NCR.
            </p>

            {showResponse && (
              <div
                role="status"
                aria-live="polite"
                className={`px-3.5 py-2.5 rounded-md text-sm font-medium border ${
                  responseType === "success"
                    ? "bg-[#EAF3ED] border-[#5B8A6E] text-[#19422A]"
                    : "bg-[#FDF0EE] border-[#D97A6C] text-[#7D2216]"
                }`}
              >
                {responseMessage}
              </div>
            )}

            <form
              onSubmit={handleSubmit}
              className="flex items-stretch gap-2 max-w-lg"
            >
              <label htmlFor="hero-phone-input" className="sr-only">
                Indian mobile number for site visit callback
              </label>
              <input
                id="hero-phone-input"
                type="tel"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                placeholder="+91 87915 51332"
                title="Enter your 10-digit Indian mobile number for a free NCR site visit"
                required
                disabled={isLoading}
                className="flex-1 px-4 py-3 text-sm sm:text-base bg-white border border-[#CFC9BC] rounded-md text-[#18251E] placeholder:text-[#8A928C] focus:outline-none focus:border-[#18251E] disabled:opacity-50"
              />
              <button
                type="submit"
                disabled={isLoading}
                title="Request a callback for a free site visit and quote"
                aria-label="Submit phone number for free site visit callback"
                className="px-5 bg-[#18251E] hover:bg-[#273B30] text-[#F7F5F0] rounded-md flex items-center justify-center transition-colors disabled:opacity-50 cursor-pointer"
              >
                {isLoading ? (
                  <svg
                    className="animate-spin h-5 w-5 text-white"
                    xmlns="http://www.w3.org/2000/svg"
                    fill="none"
                    viewBox="0 0 24 24"
                    aria-hidden="true"
                  >
                    <circle
                      className="opacity-25"
                      cx="12"
                      cy="12"
                      r="10"
                      stroke="currentColor"
                      strokeWidth="4"
                    />
                    <path
                      className="opacity-75"
                      fill="currentColor"
                      d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
                    />
                  </svg>
                ) : (
                  <span className="text-sm font-medium">Call Me</span>
                )}
              </button>
            </form>
            <p className="text-xs text-[#5E6A62]">
              10-digit Indian mobile number &bull; No obligation site check
            </p>
          </div>

          {/* Metrics Row */}
          <div
            ref={statsRef}
            className="lg:col-span-6 grid grid-cols-2 sm:grid-cols-4 divide-y sm:divide-y-0 sm:divide-x divide-[#DDD7CA] border border-[#DDD7CA] bg-white rounded-lg"
          >
            <div className="p-4 text-center">
              <div className="text-2xl sm:text-3xl font-semibold tabular-nums text-[#142019]">
                20+
              </div>
              <div className="text-xs text-[#556159] mt-1">Home Interiors</div>
            </div>
            <div className="p-4 text-center">
              <div className="text-2xl sm:text-3xl font-semibold tabular-nums text-[#142019]">
                500+
              </div>
              <div className="text-xs text-[#556159] mt-1">Sofas Restored</div>
            </div>
            <div className="p-4 text-center">
              <div className="text-2xl sm:text-3xl font-semibold tabular-nums text-[#142019]">
                300+
              </div>
              <div className="text-xs text-[#556159] mt-1">Custom Sofas</div>
            </div>
            <div className="p-4 text-center">
              <div className="text-2xl sm:text-3xl font-semibold tabular-nums text-[#142019]">
                4
              </div>
              <div className="text-xs text-[#556159] mt-1">NCR Cities</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;