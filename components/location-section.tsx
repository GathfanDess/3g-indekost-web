"use client";

import { motion } from "framer-motion";
import { MapPin, Navigation } from "lucide-react";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export function LocationSection() {
  return (
    <section id="location" className="py-24 bg-background">
      <div className="container mx-auto px-4">
        <div className="flex flex-col lg:flex-row gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="lg:w-1/3 space-y-6"
          >
            <div className="inline-block px-3 py-1 bg-primary/10 text-primary rounded-full text-sm font-semibold tracking-wider uppercase mb-2">
              Lokasi
            </div>
            <h2 className="text-3xl md:text-4xl font-bold text-foreground leading-tight">
              Akses Mudah Ke Berbagai Titik Penting
            </h2>
            <div className="w-16 h-1.5 bg-primary rounded-full"></div>

            <p className="text-lg text-muted-foreground leading-relaxed">
              Berlokasi strategis tidak jauh dari pusat kota Purwokerto, memudahkan mobilitas Anda sehari-hari menuju kampus, pusat perbelanjaan, dan fasilitas kesehatan.
            </p>

            <div className="space-y-4 pt-4">
              <div className="flex items-start">
                <MapPin className="h-6 w-6 text-primary mt-1 mr-4 shrink-0" />
                <div>
                  <h4 className="font-semibold text-foreground">Alamat Lengkap</h4>
                  <p className="text-muted-foreground mt-1">Jl. Suparto, Dusun II, Purwosari, Kec. Baturaden, Kabupaten Banyumas, Jawa Tengah 53151</p>
                </div>
              </div>
            </div>

            <a href="https://maps.app.goo.gl/j3JKXkKfPRkQudnG9" target="_blank" rel="noopener noreferrer" className={cn(buttonVariants(), "w-full sm:w-auto mt-6")}>
              <Navigation className="mr-2 h-4 w-4" /> Buka di Google Maps
            </a>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="lg:w-2/3 w-full"
          >
            <div className="aspect-[16/9] lg:aspect-[21/9] rounded-2xl overflow-hidden shadow-xl border border-border bg-muted/50">
              {/* Replace src with actual google maps embed URL */}
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3956.123!2d109.2301877147754!3d-7.388381794669527!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x2e655f002306579f%3A0x55b4bd7d354d0094!2s3G%20in%20de%20kost!5e0!3m2!1sid!2sid!4v1700000000000!5m2!1sid!2sid"
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen={true}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="Google Maps Location"
                className="w-full h-full"
              ></iframe>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
