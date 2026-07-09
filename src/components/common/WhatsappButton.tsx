"use client";

import { FaWhatsapp } from "react-icons/fa";

export default function WhatsappButton() {
  return (
    <div className="fixed bottom-6 right-6 z-50 group">
      {/* Tooltip */}
      <span className="absolute right-16 top-1/2 -translate-y-1/2 bg-black text-white text-xs px-3 py-1 rounded-md opacity-0 group-hover:opacity-100 transition whitespace-nowrap">
        Chat on WhatsApp
      </span>

      {/* Pulse Ring */}
      <span className="absolute inset-0 rounded-full bg-green-400 opacity-70 animate-ping"></span>

      {/* Button */}
      <a
        href="https://wa.me/919999999999"
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat on WhatsApp"
        className="relative flex h-14 w-14 items-center justify-center rounded-full bg-gradient-to-r from-green-500 to-green-400 text-white shadow-xl hover:scale-110 active:scale-95 transition duration-300"
      >
        <FaWhatsapp size={28} />
      </a>
    </div>
  );
}