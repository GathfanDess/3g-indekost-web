"use client";

import { motion } from "framer-motion";
import { MessageCircle } from "lucide-react";

export function FloatingWhatsApp() {
  return (
    <motion.div
      initial={{ scale: 0, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      transition={{ 
        type: "spring", 
        stiffness: 260, 
        damping: 20, 
        delay: 1 
      }}
      className="fixed bottom-6 right-6 z-50"
    >
      <a
        href="https://wa.me/6282117826644?text=Halo%203G%20In%20De%20Kost,%20saya%20ingin%20bertanya%20mengenai%20ketersediaan%20kamar."
        target="_blank"
        rel="noopener noreferrer"
        className="flex items-center justify-center w-14 h-14 bg-[#25D366] text-white rounded-full shadow-lg hover:shadow-2xl hover:scale-110 transition-all duration-300 relative group"
      >
        <span className="absolute right-full mr-4 bg-black/80 text-white text-sm font-medium px-3 py-1.5 rounded-lg opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap pointer-events-none">
          Hubungi Kami
        </span>
        <MessageCircle className="w-7 h-7" />
        
        {/* Ping Animation Effect */}
        <span className="absolute inset-0 rounded-full bg-[#25D366] opacity-75 animate-ping -z-10"></span>
      </a>
    </motion.div>
  );
}
