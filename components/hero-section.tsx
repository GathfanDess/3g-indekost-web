"use client";

import { motion } from "framer-motion";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { MapPin, MessageCircle } from "lucide-react";

export function HeroSection() {
  return (
    <section className="relative w-full min-h-[100svh] md:h-[90vh] md:min-h-[600px] flex items-center justify-center overflow-hidden py-24 md:py-0">
      {/* Background Image with Blur and Overlay */}
      <div
        className="absolute inset-0 bg-cover bg-center bg-no-repeat blur-[6px] scale-105"
        style={{ backgroundImage: "url('/depanKost.webp')" }}
      />
      {/* Overlay to ensure text readability */}
      <div className="absolute inset-0 bg-black/30" />

      <div className="relative z-10 container mx-auto px-4 flex flex-col items-center text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="max-w-3xl"
        >
          <span className="inline-block py-1 px-3 rounded-full bg-primary/20 text-primary-foreground backdrop-blur-sm border border-primary/30 mb-6 text-sm font-medium tracking-wide">
            Hunian Nyaman & Strategis
          </span>
          <img
            src="/logo.jpg"
            alt="3G In De Kost Logo"
            className="w-32 h-32 md:w-48 md:h-48 mx-auto mb-6 rounded-2xl shadow-2xl object-cover"
          />
          <h1 className="text-4xl md:text-6xl font-bold text-white mb-6 leading-tight font-heading drop-shadow-lg">
            3G In De Kost
          </h1>
          <p className="text-lg md:text-xl text-gray-100 mb-8 max-w-2xl mx-auto leading-relaxed drop-shadow-md">
            Pilihan kos terbaik untuk mahasiswa dan karyawan. Nikmati fasilitas lengkap, lingkungan aman, dan lokasi strategis.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 w-full">
            <a href="#rooms" className={cn(buttonVariants({ size: "lg" }), "w-full sm:w-auto text-base font-semibold rounded-full px-8 py-6 shadow-lg hover:shadow-xl transition-all")}>
              Lihat Kamar
            </a>
            <div className="flex flex-row w-full sm:w-auto gap-4">
              <a href="https://wa.me/6282117826644" target="_blank" rel="noopener noreferrer" className={cn(buttonVariants({ size: "lg", variant: "outline" }), "flex-1 sm:flex-none text-sm sm:text-base font-semibold rounded-full px-2 sm:px-8 py-6 bg-white/10 text-white border-white/20 hover:bg-white/20 backdrop-blur-sm transition-all")}>
                <MessageCircle className="mr-2 h-4 w-4 sm:h-5 sm:w-5" />
                WhatsApp
              </a>
              <a href="https://www.instagram.com/3g_indekost/" target="_blank" rel="noopener noreferrer" className={cn(buttonVariants({ size: "lg", variant: "outline" }), "flex-1 sm:flex-none text-sm sm:text-base font-semibold rounded-full px-2 sm:px-8 py-6 bg-white/10 text-white border-white/20 hover:bg-white/20 backdrop-blur-sm transition-all")}>
                <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="mr-2 h-4 w-4 sm:h-5 sm:w-5"><rect width="20" height="20" x="2" y="2" rx="5" ry="5"/><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/><line x1="17.5" x2="17.51" y1="6.5" y2="6.5"/></svg>
                Instagram
              </a>
            </div>
          </div>
        </motion.div>

        {/* Quick Info Bar */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="mt-16 grid grid-cols-1 sm:grid-cols-3 gap-6 p-6 rounded-2xl bg-black/40 backdrop-blur-md border border-white/10 w-full max-w-4xl shadow-xl"
        >
          <div className="flex flex-col items-center justify-center text-white">
            <MapPin className="h-6 w-6 text-primary mb-2 drop-shadow-md" />
            <span className="font-semibold text-lg drop-shadow-md">Lokasi Strategis</span>
            <span className="text-sm text-gray-200 drop-shadow-md">Dekat Kampus & Perkantoran</span>
          </div>
          <div className="flex flex-col items-center justify-center text-white">
            <div className="flex items-center justify-center h-6 w-6 text-primary mb-2 drop-shadow-md">
              <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M4 14.899A7 7 0 1 1 15.71 8h1.79a4.5 4.5 0 0 1 2.5 8.242" /><path d="M12 12v9" /><path d="m8 17 4 4 4-4" /></svg>
            </div>
            <span className="font-semibold text-lg drop-shadow-md">Fasilitas Lengkap</span>
            <span className="text-sm text-gray-200 drop-shadow-md">AC, WiFi, Kamar Mandi Dalam</span>
          </div>
          <div className="flex flex-col items-center justify-center text-white">
            <div className="flex items-center justify-center h-6 w-6 text-primary mb-2 drop-shadow-md">
              <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 2v20" /><path d="M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6" /></svg>
            </div>
            <span className="font-semibold text-lg drop-shadow-md">Harga Terjangkau</span>
            <span className="text-sm text-gray-200 drop-shadow-md">Mulai dari Rp 750 Ribu/Bulan</span>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
