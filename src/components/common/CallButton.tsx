"use client";

import { FaPhoneAlt } from "react-icons/fa";

export default function CallButton() {
  return (
    <div className="fixed bottom-24 right-6 z-50 group">
      {/* Tooltip */}
      <span className="absolute right-16 top-1/2 -translate-y-1/2 bg-black text-white text-xs px-3 py-1 rounded-md opacity-0 group-hover:opacity-100 transition whitespace-nowrap">
        Call Now
      </span>

      {/* Pulse Ring */}
      <span className="absolute inset-0 rounded-full bg-purple-400 opacity-70 animate-ping"></span>

      {/* Button */}
      <a
        href="tel:+919999999999"
        aria-label="Call Now"
        className="relative flex h-14 w-14 items-center justify-center rounded-full bg-gradient-to-r from-purple-600 to-blue-500 text-white shadow-xl hover:scale-110 active:scale-95 transition duration-300"
      >
        <FaPhoneAlt size={24} />
      </a>
    </div>
  );
}