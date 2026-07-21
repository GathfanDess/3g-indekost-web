"use client";

import { motion } from "framer-motion";

export function AboutSection() {
  return (
    <section id="about" className="py-24 bg-background">
      <div className="container mx-auto px-4">
        <div className="flex flex-col lg:flex-row items-center gap-16">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="lg:w-1/2"
          >
            <div className="relative">
              <div className="aspect-[4/3] rounded-3xl overflow-hidden shadow-2xl">
                <img
                  src="/hero.jpg"
                  alt="3G In De Kost Interior"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="absolute -bottom-8 -right-8 bg-white dark:bg-card p-6 rounded-2xl shadow-xl hidden md:block">
                <div className="text-4xl font-bold text-primary mb-1">2+</div>
                <div className="text-muted-foreground font-medium">Tahun Pengalaman<br />Mengelola Kos</div>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="lg:w-1/2 space-y-6"
          >
            <div className="inline-block px-3 py-1 bg-primary/10 text-primary rounded-full text-sm font-semibold tracking-wider uppercase mb-2">
              Tentang Kami
            </div>
            <h2 className="text-3xl md:text-4xl font-bold text-foreground leading-tight">
              Kenyamanan Anda Adalah Prioritas Utama Kami
            </h2>
            <div className="w-16 h-1.5 bg-primary rounded-full"></div>
            <p className="text-lg text-muted-foreground leading-relaxed">
              3G In De Kost didirikan dengan visi untuk menyediakan hunian yang tidak hanya sekadar tempat tidur, tetapi juga lingkungan yang mendukung produktivitas dan istirahat Anda.
            </p>
            <p className="text-lg text-muted-foreground leading-relaxed">
              Kami memahami kebutuhan mahasiswa dan pekerja modern yang mendambakan privasi, kebersihan, serta fasilitas lengkap tanpa harus merogoh kocek terlalu dalam. Dengan pengelolaan yang profesional, kami memastikan setiap penghuni merasa aman dan nyaman seperti di rumah sendiri.
            </p>

            <ul className="space-y-3 pt-4">
              {[
                "Lingkungan tenang dan kondusif",
                "Kebersihan area umum terjaga",
                "Keamanan 24 jam dengan CCTV",
                "Akses kunci mandiri 24 jam"
              ].map((item, index) => (
                <li key={index} className="flex items-center text-foreground">
                  <div className="mr-3 p-1 bg-primary/20 rounded-full text-primary">
                    <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><path d="M20 6 9 17l-5-5" /></svg>
                  </div>
                  {item}
                </li>
              ))}
            </ul>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
