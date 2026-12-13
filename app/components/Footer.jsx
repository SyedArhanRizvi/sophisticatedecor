"use client";

import { useState } from "react";
import Logo from "./Logo";

const GOOGLE_SHEETS_URL =
  "https://script.google.com/macros/s/AKfycbzLS7hIONLeu0FRHPix2yYu-yrhX84sGG_U1wvoNJ2qcojW5VoeHQPDaTmCZ_AOslfy/exec";

const Footer = () => {
  const [phone, setPhone] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [showResponse, setShowResponse] = useState(false);
  const [responseMessage, setResponseMessage] = useState("");
  const [responseType, setResponseType] = useState("success");
  const [phoneError, setPhoneError] = useState("");

  const navLinks = [
    { name: "Home", href: "#home", title: "Go to top hero section" },
    {
      name: "Services",
      href: "#services",
      title: "Explore modular kitchens, almirahs, flooring, WPC panels, sofas & beds, and wall painting",
    },
    {
      name: "Expertise",
      href: "#expertise",
      title: "View our materials, joinery, and quality standards in Delhi NCR",
    },
    {
      name: "About",
      href: "#about",
      title: "Learn about our 10+ years of experience and 100+ team members",
    },
    {
      name: "Testimonials",
      href: "#testimonials",
      title: "Read homeowner reviews across Noida, Ghaziabad, Gurugram, and Delhi",
    },
    {
      name: "Contact",
      href: "#contact",
      title: "Get in touch for a site visit and cost quote",
    },
  ];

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

  async function sendToGoogleSheet(payload) {
    try {
      const response = await fetch(GOOGLE_SHEETS_URL, {
        method: "POST",
        body: JSON.stringify(payload),
      });

      const result = await response.json();
      return result;
    } catch (error) {
      console.error("Error:", error);
      throw error;
    }
  }

  const handleCallBackSubmit = async (e) => {
    e.preventDefault();
    setShowResponse(false);
    setPhoneError("");

    if (!phone.trim()) {
      setPhoneError("Phone number is required");
      setResponseMessage("Phone number is required");
      setResponseType("error");
      setShowResponse(true);
      setTimeout(() => setShowResponse(false), 3000);
      return;
    }

    const phoneValidation = validateIndianPhone(phone);
    if (!phoneValidation.valid) {
      setPhoneError(phoneValidation.message);
      setResponseMessage(phoneValidation.message);
      setResponseType("error");
      setShowResponse(true);
      setTimeout(() => setShowResponse(false), 3000);
      return;
    }

    setIsLoading(true);

    const now = new Date();
    const payload = {
      name: "",
      phone: phoneValidation.cleaned,
      message: "",
      date: now.toLocaleDateString("en-GB"),
      time: now.toLocaleTimeString(),
      type: "callback_request",
    };

    try {
      const result = await sendToGoogleSheet(payload);
      setIsLoading(false);

      if (result.success) {
        setResponseMessage("Request saved. We will call you soon.");
        setResponseType("success");
        setShowResponse(true);
        setPhone("");

        setTimeout(() => {
          setShowResponse(false);
        }, 3000);
      } else {
        setResponseMessage("Could not submit request. Please try again.");
        setResponseType("error");
        setShowResponse(true);
        setTimeout(() => setShowResponse(false), 3000);
      }
    } catch (err) {
      setIsLoading(false);
      setResponseMessage("Server error. Please try again.");
      setResponseType("error");
      setShowResponse(true);
      setTimeout(() => {
        setShowResponse(false);
      }, 3000);
    }
  };

  const handlePhoneChange = (e) => {
    setPhone(e.target.value);
    if (phoneError) {
      setPhoneError("");
    }
  };

  return (
    <footer
      aria-label="Site Footer and Delhi NCR Contact Information"
      className="bg-[#111B15] text-[#C8D3CC] pt-16 pb-10 border-t border-[#233229]"
    >
      <div className="container mx-auto px-4 sm:px-6 lg:px-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-8 pb-12 border-b border-[#233229]">
          {/* Brand & NCR Overview */}
          <div className="lg:col-span-4 space-y-5">
            <Logo size="default" variant="dark" />
            <p className="text-sm text-[#A5B4AB] leading-relaxed max-w-sm">
              Turnkey home interiors, modular kitchens, floor-to-ceiling
              almirahs, vitrified flooring, WPC wall paneling, interior
              painting, and custom sofas and beds across Noida, Ghaziabad,
              Gurugram, and Delhi.
            </p>
            <div className="flex items-center gap-3 pt-1">
              <a
                href="https://www.facebook.com/share/1EDH1ve5JM/"
                target="_blank"
                rel="noopener noreferrer"
                title="Visit Sophisticated Decor on Facebook"
                aria-label="Facebook"
                className="w-9 h-9 rounded-md bg-[#19261E] border border-[#2A3B31] flex items-center justify-center text-[#C8D3CC] hover:text-white hover:border-[#536B5C] transition-colors"
              >
                <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
                </svg>
              </a>
              <a
                href="https://www.instagram.com/sophisticatedecor?utm_source=qr&igsh=MTQxc3BmeXBwemwwYg=="
                target="_blank"
                rel="noopener noreferrer"
                title="Visit Sophisticated Decor on Instagram"
                aria-label="Instagram"
                className="w-9 h-9 rounded-md bg-[#19261E] border border-[#2A3B31] flex items-center justify-center text-[#C8D3CC] hover:text-white hover:border-[#536B5C] transition-colors"
              >
                <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" />
                </svg>
              </a>
              <a
                href="tel:+919027418414"
                title="Call +91 90274 18414"
                aria-label="Call +91 90274 18414"
                className="w-9 h-9 rounded-md bg-[#19261E] border border-[#2A3B31] flex items-center justify-center text-[#C8D3CC] hover:text-white hover:border-[#536B5C] transition-colors"
              >
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"
                  />
                </svg>
              </a>
              <a
                href="mailto:sophisticatedecor.site@gmail.com"
                title="Email sophisticatedecor.site@gmail.com"
                aria-label="Email sophisticatedecor.site@gmail.com"
                className="w-9 h-9 rounded-md bg-[#19261E] border border-[#2A3B31] flex items-center justify-center text-[#C8D3CC] hover:text-white hover:border-[#536B5C] transition-colors"
              >
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"
                  />
                </svg>
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div className="lg:col-span-2">
            <h4 className="text-white font-semibold mb-4 text-sm uppercase tracking-[0.1em]">
              Navigation
            </h4>
            <ul className="space-y-2.5">
              {navLinks.map((link) => (
                <li key={link.name}>
                  <a
                    href={link.href}
                    title={link.title}
                    onClick={(e) => handleSmoothScroll(e, link.href)}
                    className="text-sm text-[#A5B4AB] hover:text-white transition-colors"
                  >
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info & Delhi Address */}
          <div className="lg:col-span-3">
            <h4 className="text-white font-semibold mb-4 text-sm uppercase tracking-[0.1em]">
              Contact Info
            </h4>
            <ul className="space-y-3.5 text-sm">
              <li>
                <address className="not-italic text-[#A5B4AB] leading-relaxed">
                  Thokar Number 8, near German Lane Road, Shaheen Bagh, Jamia
                  Nagar, Okhla, New Delhi, Delhi 110025
                  <span className="block text-xs text-[#7D8F84] mt-0.5">
                    Opposite Sir Syed Mission School
                  </span>
                </address>
              </li>
              <li>
                <a
                  href="tel:+919027418414"
                  title="Call +91 90274 18414"
                  aria-label="Call +91 90274 18414"
                  className="text-[#C8D3CC] hover:text-white transition-colors font-medium"
                >
                  +91 90274 18414
                </a>
              </li>
              <li>
                <a
                  href="mailto:sophisticatedecor.site@gmail.com"
                  title="Email sophisticatedecor.site@gmail.com"
                  aria-label="Email sophisticatedecor.site@gmail.com"
                  className="text-[#C8D3CC] hover:text-white transition-colors break-all"
                >
                  sophisticatedecor.site@gmail.com
                </a>
              </li>
            </ul>
          </div>

          {/* Quick Callback Form */}
          <div className="lg:col-span-3">
            <h4 className="text-white font-semibold mb-3 text-sm uppercase tracking-[0.1em]">
              Get a Call Back
            </h4>
            <p className="text-sm text-[#A5B4AB] mb-4 leading-relaxed">
              Drop your number for a free site check and cost estimate across
              Delhi NCR.
            </p>

            {showResponse && (
              <div
                role="status"
                aria-live="polite"
                className={`mb-3 px-3 py-2 rounded-md text-xs font-medium border ${
                  responseType === "success"
                    ? "bg-[#EAF3ED] border-[#5B8A6E] text-[#19422A]"
                    : "bg-[#FDF0EE] border-[#D97A6C] text-[#7D2216]"
                }`}
              >
                {responseMessage}
              </div>
            )}

            <form onSubmit={handleCallBackSubmit} className="space-y-2.5">
              <div>
                <label htmlFor="footer-phone" className="sr-only">
                  Phone number for callback
                </label>
                <input
                  id="footer-phone"
                  type="tel"
                  value={phone}
                  onChange={handlePhoneChange}
                  placeholder="+91 90274 18414"
                  title="Enter your 10-digit Indian mobile number for a callback"
                  required
                  disabled={isLoading}
                  className={`w-full px-3.5 py-2.5 rounded-md bg-white text-[#142019] placeholder:text-[#7E8881] text-sm border focus:outline-none focus:border-[#A5B4AB] transition-colors disabled:opacity-50 ${
                    phoneError ? "border-[#D97A6C]" : "border-[#D4CEC1]"
                  }`}
                />
                {phoneError && (
                  <p className="mt-1 text-xs text-[#F29A8E]">{phoneError}</p>
                )}
              </div>

              <button
                type="submit"
                disabled={isLoading}
                title="Request a callback from our Delhi NCR interior team"
                aria-label="Get a Call Back"
                className="w-full bg-[#F7F5F0] hover:bg-white text-[#142019] px-5 py-2.5 rounded-md text-sm font-semibold transition-colors disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2 cursor-pointer"
              >
                {isLoading ? (
                  <>
                    <svg
                      className="animate-spin h-4 w-4 text-[#142019]"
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
                    <span>Submitting...</span>
                  </>
                ) : (
                  "Get a Call Back"
                )}
              </button>
            </form>
          </div>
        </div>

        {/* Bottom Copyright & NCR Coverage Line */}
        <div className="pt-6 flex flex-col md:flex-row justify-between items-center gap-3 text-xs text-[#88988E]">
          <p>
            &copy; {new Date().getFullYear()} Sophisticated Decor. All rights
            reserved.
          </p>
          <div className="flex flex-wrap justify-center items-center gap-2">
            <a
              href="https://sophisticatedecor.com"
              title="Sophisticated Decor home page"
              className="hover:text-white transition-colors"
            >
              sophisticatedecor.com
            </a>
            <span>&bull;</span>
            <span>
              Modular Kitchens, Almirahs, Flooring, WPC Paneling, Painting &amp; Custom Sofas/Beds
            </span>
            <span>&bull;</span>
            <span>Noida, Ghaziabad, Gurugram &amp; Delhi</span>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;