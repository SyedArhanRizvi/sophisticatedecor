"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const GOOGLE_SHEETS_URL =
  "https://script.google.com/macros/s/AKfycbzLS7hIONLeu0FRHPix2yYu-yrhX84sGG_U1wvoNJ2qcojW5VoeHQPDaTmCZ_AOslfy/exec";

function Form() {
  const sectionRef = useRef(null);
  const leftRef = useRef(null);
  const rightRef = useRef(null);
  const formRef = useRef(null);

  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    message: "",
  });
  const [isLoading, setIsLoading] = useState(false);
  const [showResponse, setShowResponse] = useState(false);
  const [responseMessage, setResponseMessage] = useState("");
  const [responseType, setResponseType] = useState("success");
  const [errors, setErrors] = useState({});

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        leftRef.current,
        { y: 24, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.75,
          ease: "power3.out",
          scrollTrigger: {
            trigger: leftRef.current,
            start: "top 82%",
            toggleActions: "play none none none",
          },
        }
      );

      gsap.fromTo(
        rightRef.current,
        { y: 24, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.75,
          delay: 0.1,
          ease: "power3.out",
          scrollTrigger: {
            trigger: rightRef.current,
            start: "top 82%",
            toggleActions: "play none none none",
          },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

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

  const validateName = (name) => {
    const trimmed = name.trim();
    if (!trimmed) {
      return { valid: false, message: "Name is required" };
    }
    if (trimmed.length < 2) {
      return { valid: false, message: "Name must be at least 2 characters" };
    }
    if (trimmed.length > 50) {
      return { valid: false, message: "Name must be less than 50 characters" };
    }
    if (!/^[a-zA-Z\s.'-]+$/.test(trimmed)) {
      return {
        valid: false,
        message: "Name can only contain letters and spaces",
      };
    }
    return { valid: true, cleaned: trimmed };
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

  const handleSubmit = async (e) => {
    e.preventDefault();
    setShowResponse(false);
    setErrors({});

    const nameValidation = validateName(formData.name);
    if (!nameValidation.valid) {
      setErrors({ name: nameValidation.message });
      setResponseMessage(nameValidation.message);
      setResponseType("error");
      setShowResponse(true);
      setTimeout(() => setShowResponse(false), 3000);
      return;
    }

    if (!formData.phone.trim()) {
      setErrors({ phone: "Phone number is required" });
      setResponseMessage("Phone number is required");
      setResponseType("error");
      setShowResponse(true);
      setTimeout(() => setShowResponse(false), 3000);
      return;
    }

    const phoneValidation = validateIndianPhone(formData.phone);
    if (!phoneValidation.valid) {
      setErrors({ phone: phoneValidation.message });
      setResponseMessage(phoneValidation.message);
      setResponseType("error");
      setShowResponse(true);
      setTimeout(() => setShowResponse(false), 3000);
      return;
    }

    setIsLoading(true);

    const now = new Date();
    const payload = {
      name: nameValidation.cleaned,
      phone: phoneValidation.cleaned,
      message: formData.message.trim() || "No message",
      date: now.toLocaleDateString("en-GB"),
      time: now.toLocaleTimeString(),
    };

    try {
      const result = await sendToGoogleSheet(payload);
      setIsLoading(false);

      if (result.success) {
        setResponseMessage("Enquiry saved. We will contact you shortly.");
        setResponseType("success");
        setShowResponse(true);
        setFormData({ name: "", phone: "", message: "" });
        setErrors({});

        setTimeout(() => {
          setShowResponse(false);
        }, 3000);
      } else {
        setResponseMessage("Could not save enquiry. Please try again.");
        setResponseType("error");
        setShowResponse(true);
      }
    } catch (err) {
      setIsLoading(false);
      setResponseMessage("Server error. Please try again.");
      setResponseType("error");
      setShowResponse(true);
    }
  };

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
    if (errors[e.target.name]) {
      setErrors({
        ...errors,
        [e.target.name]: "",
      });
    }
  };

  return (
    <section
      ref={sectionRef}
      id="contact"
      aria-labelledby="contact-heading"
      className="py-20 lg:py-28 bg-[#F7F5F0] text-[#18251E] border-t border-[#DDD7CA]"
    >
      <div className="container mx-auto px-4 sm:px-6 lg:px-10">
        {/* Section Intro */}
        <div className="max-w-3xl mx-auto text-center mb-12 lg:mb-16 space-y-3">
          <p className="text-xs sm:text-sm font-medium uppercase tracking-[0.14em] text-[#4B5E52]">
            Contact &amp; Site Visit 
          </p>
          <h2
            id="contact-heading"
            className="text-3xl sm:text-4xl lg:text-5xl font-semibold tracking-tight text-[#142019]"
          >
            Get in Touch for Interiors &amp; Custom Work
          </h2>
          <p className="text-sm sm:text-base text-[#3D4B42] leading-relaxed">
            Planning a modular kitchen, floor-to-ceiling almirah, vitrified
            flooring, WPC wall paneling, interior painting, or custom sofa and
            bed across Noida, Ghaziabad, Gurugram, or Delhi? Reach out for a
            site check and cost estimate.
          </p>
        </div>

        {/* Two-Column Architectural Contact Card */}
        <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-12 border border-[#DDD7CA] bg-white rounded-xl overflow-hidden">
          {/* Left Column - Address, Phone & Email */}
          <div
            ref={leftRef}
            className="lg:col-span-5 bg-[#EAE5DA]/60 p-6 sm:p-8 lg:p-10 flex flex-col justify-between border-b lg:border-b-0 lg:border-r border-[#DDD7CA]"
          >
            <div className="space-y-7">
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.12em] text-[#4B5E52] mb-2">
                  Direct Contact
                </p>
                <p className="text-sm text-[#3D4B42] leading-relaxed">
                  Speak directly with our team or book a site measurement across
                  Delhi NCR.
                </p>
              </div>

              <div className="space-y-6 pt-2 border-t border-[#DDD7CA]">
                {/* Phone */}
                <div className="flex items-start gap-3.5">
                  <div className="w-9 h-9 rounded-md bg-white border border-[#D4CEC1] flex items-center justify-center text-[#18251E] shrink-0 mt-0.5">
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
                  </div>
                  <div>
                    <div className="text-xs font-medium text-[#556159]">
                      Phone
                    </div>
                    <a
                      href="tel:+919027418414"
                      title="Call +91 90274 18414 for interior and carpentry enquiries in Delhi NCR"
                      aria-label="Call +91 90274 18414"
                      className="text-base font-semibold text-[#142019] hover:text-[#2D4A3A] transition-colors mt-0.5 inline-block"
                    >
                      +91 90274 18414
                    </a>
                  </div>
                </div>

                {/* Email */}
                <div className="flex items-start gap-3.5">
                  <div className="w-9 h-9 rounded-md bg-white border border-[#D4CEC1] flex items-center justify-center text-[#18251E] shrink-0 mt-0.5">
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
                        d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"
                      />
                    </svg>
                  </div>
                  <div>
                    <div className="text-xs font-medium text-[#556159]">
                      Email
                    </div>
                    <a
                      href="mailto:sophisticatedecor.site@gmail.com"
                      title="Email sophisticatedecor.site@gmail.com for quotes and floor plans"
                      aria-label="Email sophisticatedecor.site@gmail.com"
                      className="text-sm sm:text-base font-semibold text-[#142019] hover:text-[#2D4A3A] transition-colors mt-0.5 inline-block break-all"
                    >
                      sophisticatedecor.site@gmail.com
                    </a>
                  </div>
                </div>

                {/* Address */}
                <div className="flex items-start gap-3.5">
                  <div className="w-9 h-9 rounded-md bg-white border border-[#D4CEC1] flex items-center justify-center text-[#18251E] shrink-0 mt-0.5">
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
                        d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"
                      />
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"
                      />
                    </svg>
                  </div>
                  <div>
                    <div className="text-xs font-medium text-[#556159]">
                      Location
                    </div>
                    <address className="not-italic text-sm text-[#142019] font-medium leading-relaxed mt-0.5">
                      Thokar Number 8, near German Lane Road, Shaheen Bagh,
                      Jamia Nagar, Okhla, New Delhi, Delhi 110025
                      <span className="block text-xs font-normal text-[#4B5E52] mt-1">
                        Opposite Sir Syed Mission School
                      </span>
                    </address>
                  </div>
                </div>
              </div>
            </div>

            <div className="pt-6 mt-8 border-t border-[#DDD7CA] text-xs text-[#4B5E52]">
              Serving Noida, Ghaziabad, Gurugram &amp; Delhi
            </div>
          </div>

          {/* Right Column - Enquiry Form */}
          <div
            ref={rightRef}
            className="lg:col-span-7 p-6 sm:p-8 lg:p-10 flex flex-col justify-center bg-white"
          >
            {showResponse && (
              <div
                role="status"
                aria-live="polite"
                className={`mb-5 px-4 py-3 rounded-md text-sm font-medium border ${
                  responseType === "success"
                    ? "bg-[#EAF3ED] border-[#5B8A6E] text-[#19422A]"
                    : "bg-[#FDF0EE] border-[#D97A6C] text-[#7D2216]"
                }`}
              >
                {responseMessage}
              </div>
            )}

            <form
              ref={formRef}
              onSubmit={handleSubmit}
              className="space-y-5"
            >
              <div>
                <label
                  htmlFor="name"
                  className="block text-xs sm:text-sm font-medium text-[#18251E] mb-1.5"
                >
                  Full Name <span className="text-[#9E2A1C]">*</span>
                </label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                  disabled={isLoading}
                  placeholder="Enter your full name"
                  title="Enter your full name"
                  className={`w-full px-4 py-3 text-sm sm:text-base bg-[#F7F5F0] border rounded-md text-[#18251E] placeholder:text-[#7E8881] focus:bg-white focus:outline-none focus:border-[#18251E] transition-colors disabled:opacity-50 ${
                    errors.name ? "border-[#C94A38]" : "border-[#CFC9BC]"
                  }`}
                />
                {errors.name && (
                  <p className="mt-1 text-xs text-[#9E2A1C]">{errors.name}</p>
                )}
              </div>

              <div>
                <label
                  htmlFor="phone"
                  className="block text-xs sm:text-sm font-medium text-[#18251E] mb-1.5"
                >
                  Phone Number <span className="text-[#9E2A1C]">*</span>
                </label>
                <input
                  type="tel"
                  id="phone"
                  name="phone"
                  value={formData.phone}
                  onChange={handleChange}
                  required
                  disabled={isLoading}
                  placeholder="+91 90274 18414"
                  title="Enter your 10-digit Indian mobile number"
                  className={`w-full px-4 py-3 text-sm sm:text-base bg-[#F7F5F0] border rounded-md text-[#18251E] placeholder:text-[#7E8881] focus:bg-white focus:outline-none focus:border-[#18251E] transition-colors disabled:opacity-50 ${
                    errors.phone ? "border-[#C94A38]" : "border-[#CFC9BC]"
                  }`}
                />
                {errors.phone ? (
                  <p className="mt-1 text-xs text-[#9E2A1C]">{errors.phone}</p>
                ) : (
                  <p className="mt-1 text-xs text-[#5E6A62]">
                    10-digit Indian mobile number (starts with 6-9)
                  </p>
                )}
              </div>

              <div>
                <label
                  htmlFor="message"
                  className="block text-xs sm:text-sm font-medium text-[#18251E] mb-1.5"
                >
                  Project Details <span className="text-[#9E2A1C]">*</span>
                </label>
                <textarea
                  id="message"
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  required
                  disabled={isLoading}
                  rows={4}
                  placeholder="Share your location (Noida, Ghaziabad, Gurugram, or Delhi) and what you need-modular kitchen, almirah, flooring, WPC wall paneling, painting, or custom sofa/bed..."
                  title="Describe your interior, modular kitchen, or furniture requirements"
                  className="w-full px-4 py-3 text-sm sm:text-base bg-[#F7F5F0] border border-[#CFC9BC] rounded-md text-[#18251E] placeholder:text-[#7E8881] focus:bg-white focus:outline-none focus:border-[#18251E] transition-colors resize-none disabled:opacity-50"
                />
              </div>

              <button
                type="submit"
                disabled={isLoading}
                title="Send your enquiry to our Delhi NCR interior team"
                aria-label="Send message for interior or furniture enquiry"
                className="w-full inline-flex items-center justify-center gap-2.5 bg-[#18251E] hover:bg-[#273B30] text-[#F7F5F0] px-6 py-3.5 rounded-md text-sm sm:text-base font-medium transition-colors disabled:opacity-50 disabled:cursor-not-allowed cursor-pointer"
              >
                {isLoading ? (
                  <>
                    <svg
                      className="animate-spin h-4 w-4 text-white"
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
                    <span>Sending Message...</span>
                  </>
                ) : (
                  <>
                    <span>Send Message</span>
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
                  </>
                )}
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Form;