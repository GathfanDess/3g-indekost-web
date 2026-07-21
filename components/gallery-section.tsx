"use client";

import { motion, AnimatePresence } from "framer-motion";
import { useState } from "react";
import { X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

const galleryTypeA = [
  {
    src: "kamarTipeA.jpeg",
    alt: "Kamar Tidur Utama (Tipe A)",
    span: "col-span-1 md:col-span-2 row-span-2"
  },
  {
    src: "kamarMandiTipeA.jpeg",
    alt: "Kamar Mandi Dalam (Tipe A)",
    span: "col-span-1"
  },
  {
    src: "areaBelajar.jpeg",
    alt: "Area Kerja & Belajar",
    span: "col-span-1"
  },
  {
    src: "lemariTipeA.jpeg",
    span: "col-span-1 md:col-span-2"
  }
];

const galleryTypeB = [
  {
    src: "kamarTipeB.jpeg",
    alt: "Kamar Tidur (Tipe B)",
    span: "col-span-1 md:col-span-2 row-span-2"
  },
  {
    src: "kamarMandiTipeB.jpeg",
    alt: "Kamar Mandi Dalam (Tipe B)",
    span: "col-span-1"
  },
  {
    src: "areaBelajarTipeB.jpeg",
    alt: "Area Belajar",
    span: "col-span-1 md:col-span-2"
  },
  {
    src: "README.jpeg",
    alt: "Fasilitas Tipe B",
    span: "col-span-1"
  }
];

const galleryFasilitas = [
  {
    src: "dapurBersama.jpeg",
    alt: "Dapur Bersama",
    span: "col-span-1 md:col-span-2 row-span-2"
  },
  {
    src: "parkirMotor.jpeg",
    alt: "Area Parkir",
    span: "col-span-1"
  },
];

export function GallerySection() {
  const [selectedImg, setSelectedImg] = useState<string | null>(null);
  const [activeTab, setActiveTab] = useState<"A" | "B" | "Fasilitas">("A");

  const activeGallery =
    activeTab === "A" ? galleryTypeA :
      activeTab === "B" ? galleryTypeB :
        galleryFasilitas;

  return (
    <section id="gallery" className="py-24 bg-background">
      <div className="container mx-auto px-4">
        <div className="text-center max-w-3xl mx-auto mb-10">
          <div className="inline-block px-3 py-1 bg-primary/10 text-primary rounded-full text-sm font-semibold tracking-wider uppercase mb-4">
            Galeri Foto
          </div>
          <h2 className="text-3xl md:text-5xl font-bold text-foreground mb-6">
            Intip Suasana 3G In De Kost
          </h2>
          <p className="text-lg text-muted-foreground">
            Lihat lebih dekat kenyamanan dan kebersihan fasilitas yang kami tawarkan.
          </p>
        </div>

        {/* Custom Tabs */}
        <div className="flex justify-center mb-12">
          <div className="flex p-1 bg-muted/50 rounded-full border border-border overflow-x-auto max-w-full">
            <button
              onClick={() => setActiveTab("A")}
              className={cn(
                "px-4 sm:px-8 py-3 rounded-full text-sm md:text-base font-semibold transition-all duration-300 whitespace-nowrap",
                activeTab === "A"
                  ? "bg-primary text-primary-foreground shadow-md"
                  : "text-muted-foreground hover:text-foreground"
              )}
            >
              Kamar Tipe A
            </button>
            <button
              onClick={() => setActiveTab("B")}
              className={cn(
                "px-4 sm:px-8 py-3 rounded-full text-sm md:text-base font-semibold transition-all duration-300 whitespace-nowrap",
                activeTab === "B"
                  ? "bg-primary text-primary-foreground shadow-md"
                  : "text-muted-foreground hover:text-foreground"
              )}
            >
              Kamar Tipe B
            </button>
            <button
              onClick={() => setActiveTab("Fasilitas")}
              className={cn(
                "px-4 sm:px-8 py-3 rounded-full text-sm md:text-base font-semibold transition-all duration-300 whitespace-nowrap",
                activeTab === "Fasilitas"
                  ? "bg-primary text-primary-foreground shadow-md"
                  : "text-muted-foreground hover:text-foreground"
              )}
            >
              Fasilitas Bersama
            </button>
          </div>
        </div>

        <AnimatePresence mode="wait">
          <motion.div
            key={activeTab}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.4 }}
            className="grid grid-cols-1 md:grid-cols-4 gap-4 auto-rows-[200px]"
          >
            {activeGallery.map((img, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className={`relative overflow-hidden rounded-2xl group cursor-pointer ${img.span}`}
                onClick={() => setSelectedImg(img.src)}
              >
                <img
                  src={img.src}
                  alt={img.alt}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                  <span className="text-white font-semibold text-lg tracking-wide bg-black/30 px-4 py-2 rounded-lg backdrop-blur-sm">
                    {img.alt}
                  </span>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Lightbox */}
      {selectedImg && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/95 backdrop-blur-sm p-4">
          <Button
            variant="ghost"
            size="icon"
            className="absolute top-6 right-6 text-white hover:bg-white/20 hover:text-white rounded-full h-12 w-12"
            onClick={() => setSelectedImg(null)}
          >
            <X className="h-8 w-8" />
          </Button>
          <motion.img
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.9 }}
            src={selectedImg}
            alt="Enlarged view"
            className="max-w-full max-h-[90vh] object-contain rounded-xl shadow-2xl"
          />
        </div>
      )}
    </section>
  );
}
