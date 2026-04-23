/* eslint-disable */
"use client";

import { Icon } from "@iconify/react";

export default function WhatsAppButton() {
  return (
    <div className="fixed bottom-6 right-6 z-[60] group flex flex-col items-end">
      <div className="opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-300 bg-primary-container text-white text-xs px-3 py-1.5 rounded mb-2 shadow-lg">
        Discutez avec nous
      </div>
      <a 
        className="bg-[#25D366] text-white w-14 h-14 rounded-full flex items-center justify-center shadow-2xl animate-[pulse-custom_2s_infinite] hover:scale-110 active:scale-95 transition-all duration-300" 
        href="https://wa.me/242060000000?text=Bonjour" 
        target="_blank" 
        rel="noopener noreferrer"
      >
        <Icon icon="logos:whatsapp-icon" className="w-8 h-8" />
      </a>
      <style jsx>{`
        @keyframes pulse-custom {
          0% { box-shadow: 0 0 0 0 rgba(37, 211, 102, 0.4); }
          70% { box-shadow: 0 0 0 20px rgba(37, 211, 102, 0); }
          100% { box-shadow: 0 0 0 0 rgba(37, 211, 102, 0); }
        }
      `}</style>
    </div>
  );
}
