"use client";

import { useState, useEffect, useRef } from "react";
import { IoClose } from "react-icons/io5";
import { usePopup } from "../context/PopupContext";

const GOOGLE_SHEETS_URL =
  "https://script.google.com/macros/s/AKfycbzLS7hIONLeu0FRHPix2yYu-yrhX84sGG_U1wvoNJ2qcojW5VoeHQPDaTmCZ_AOslfy/exec";

const REOPEN_INTERVAL_MS = 50000; // 50 seconds

const PopupForm = () => {
  const { isOpen, openPopup, closePopup, hasSubmitted, markAsSubmitted } =
    usePopup();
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
  const popupTimerRef = useRef(null);

  useEffect(() => {
    if (popupTimerRef.current) {
      clearTimeout(popupTimerRef.current);
      popupTimerRef.current = null;
    }

    if (!isOpen && !hasSubmitted) {
      popupTimerRef.current = setTimeout(() => {
        if (!hasSubmitted) {
          openPopup();
        }
      }, REOPEN_INTERVAL_MS);
    }

    return () => {
      if (popupTimerRef.current) {
        clearTimeout(popupTimerRef.current);
        popupTimerRef.current = null;
      }
    };
  }, [isOpen, hasSubmitted, openPopup]);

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
        setResponseMessage("Enquiry saved. We will call you soon.");
        setResponseType("success");
        setShowResponse(true);
        setFormData({ name: "", phone: "", message: "" });
        setErrors({});
        markAsSubmitted();

        setTimeout(() => {
          setShowResponse(false);
          closePopup();
        }, 2000);
      } else {
        setResponseMessage("Could not save enquiry. Please try again.");
        setResponseType("error");
        setShowResponse(true);
      }
    } catch (err) {
      setIsLoading(false);
      setResponseMessage("Network error. Please try again.");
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

  if (!isOpen) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="popup-form-title"
      onClick={closePopup}
      className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-[#142019]/65 backdrop-blur-[2px]"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="relative bg-[#F7F5F0] text-[#18251E] border border-[#D4CEC1] rounded-xl shadow-2xl w-full max-w-sm sm:max-w-md max-h-[86dvh] sm:max-h-[90dvh] overflow-y-auto p-4 sm:p-7"
      >
        {/* Top Bar */}
        <div className="flex items-start justify-between gap-3 pb-3 mb-4 border-b border-[#DDD7CA]">
          <div>
            <h3
              id="popup-form-title"
              className="text-xl sm:text-2xl font-semibold tracking-tight text-[#142019] mt-0.5"
            >
              Request a Call Back
            </h3>
            <p className="text-xs sm:text-sm text-[#4B5E52] mt-0.5">
              Free site check &amp; cost estimate for kitchens, almirahs, or full interiors.
            </p>
          </div>

          <button
            type="button"
            onClick={closePopup}
            title="Close enquiry popup"
            aria-label="Close enquiry popup"
            className="p-1.5 rounded-md text-[#4B5E52] hover:text-[#142019] hover:bg-[#EAE5DA] transition-colors shrink-0 cursor-pointer"
          >
            <IoClose className="w-5 h-5" />
          </button>
        </div>

        {/* Status Banner */}
        {showResponse && (
          <div
            role="status"
            aria-live="polite"
            className={`mb-3.5 px-3.5 py-2.5 rounded-md text-xs sm:text-sm font-medium border ${
              responseType === "success"
                ? "bg-[#EAF3ED] border-[#5B8A6E] text-[#19422A]"
                : "bg-[#FDF0EE] border-[#D97A6C] text-[#7D2216]"
            }`}
          >
            {responseMessage}
          </div>
        )}

        {/* Compact Form */}
        <form onSubmit={handleSubmit} className="space-y-3 sm:space-y-4">
          <div>
            <label
              htmlFor="popup-name"
              className="block text-xs sm:text-sm font-medium text-[#18251E] mb-1"
            >
              Your Name <span className="text-[#9E2A1C]">*</span>
            </label>
            <input
              type="text"
              id="popup-name"
              name="name"
              value={formData.name}
              onChange={handleChange}
              required
              disabled={isLoading}
              placeholder="Enter your full name"
              className={`w-full px-3.5 py-2 sm:py-2.5 text-sm bg-white border rounded-md text-[#18251E] placeholder:text-[#8A928C] focus:outline-none focus:border-[#18251E] transition-colors disabled:opacity-50 ${
                errors.name ? "border-[#C94A38]" : "border-[#CFC9BC]"
              }`}
            />
            {errors.name && (
              <p className="mt-1 text-xs text-[#9E2A1C]">{errors.name}</p>
            )}
          </div>

          <div>
            <label
              htmlFor="popup-phone"
              className="block text-xs sm:text-sm font-medium text-[#18251E] mb-1"
            >
              Phone Number <span className="text-[#9E2A1C]">*</span>
            </label>
            <input
              type="tel"
              id="popup-phone"
              name="phone"
              value={formData.phone}
              onChange={handleChange}
              required
              disabled={isLoading}
              placeholder="+91 87915 51332"
              className={`w-full px-3.5 py-2 sm:py-2.5 text-sm bg-white border rounded-md text-[#18251E] placeholder:text-[#8A928C] focus:outline-none focus:border-[#18251E] transition-colors disabled:opacity-50 ${
                errors.phone ? "border-[#C94A38]" : "border-[#CFC9BC]"
              }`}
            />
            {errors.phone ? (
              <p className="mt-1 text-xs text-[#9E2A1C]">{errors.phone}</p>
            ) : (
              <p className="mt-1 text-[11px] text-[#5E6A62]">
                10-digit Indian mobile number (starts with 6-9)
              </p>
            )}
          </div>

          <div>
            <label
              htmlFor="popup-message"
              className="block text-xs sm:text-sm font-medium text-[#18251E] mb-1"
            >
              Work Needed (Optional)
            </label>
            <textarea
              id="popup-message"
              name="message"
              value={formData.message}
              onChange={handleChange}
              rows={2}
              disabled={isLoading}
              placeholder="Modular kitchen, sliding almirah, WPC paneling, flooring, paint, or sofa/bed..."
              className="w-full px-3.5 py-2 sm:py-2.5 text-sm bg-white border border-[#CFC9BC] rounded-md text-[#18251E] placeholder:text-[#8A928C] focus:outline-none focus:border-[#18251E] transition-colors resize-none sm:rows-3 disabled:opacity-50"
            />
          </div>

          <button
            type="submit"
            disabled={isLoading}
            title="Submit your details to request a call back in Delhi NCR"
            className="w-full bg-[#18251E] hover:bg-[#273B30] text-[#F7F5F0] px-5 py-2.5 sm:py-3 rounded-md text-sm sm:text-base font-medium transition-colors disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2 cursor-pointer"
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
                <span>Sending...</span>
              </>
            ) : (
              "Get a Call Back"
            )}
          </button>
        </form>
      </div>
    </div>
  );
};

export default PopupForm;