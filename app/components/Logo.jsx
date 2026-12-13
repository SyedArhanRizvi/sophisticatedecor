"use client";

import Image from "next/image";

const LOGO_SRC = encodeURI("/logo/Sophisticate Decor Interior.png");

const Logo = ({ className = "", size = "default", variant = "light" }) => {
  const sizes = {
    small: {
      width: 156,
      height: 44,
      wrapper: "h-10 sm:h-11",
    },
    default: {
      width: 196,
      height: 54,
      wrapper: "h-12 sm:h-14",
    },
    large: {
      width: 240,
      height: 68,
      wrapper: "h-14 sm:h-16",
    },
  };

  const currentSize = sizes[size] || sizes.default;
  const isDark = variant === "dark";

  return (
    <div className={`inline-flex items-center shrink-0 ${className}`}>
      <div className={`relative flex items-center ${currentSize.wrapper}`}>
        <Image
          src={LOGO_SRC}
          alt="Sophisticate Decor — Turnkey Home Interiors logo"
          title="Sophisticate Decor — Turnkey Home Interiors in Delhi NCR"
          width={currentSize.width}
          height={currentSize.height}
          priority={size === "default"}
          className={`h-full w-auto max-w-[210px] sm:max-w-[250px] object-contain select-none transition-opacity duration-200 ${
            isDark ? "brightness-0 invert opacity-95" : ""
          }`}
        />
      </div>
    </div>
  );
};

export default Logo;