"use client";

import { motion } from "framer-motion";
import {
  Wifi,
  Wind,
  BedDouble,
  Bath,
  CarFront,
  Cctv,
  Coffee
} from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";

const facilities = [
  {
    icon: <BedDouble className="w-8 h-8" />,
    title: "Kamar Full Furnished",
    description: "Dilengkapi kasur springbed, lemari pakaian, meja, dan kursi kerja."
  },
  {
    icon: <Wind className="w-8 h-8" />,
    title: "AC & Ventilasi Baik",
    description: "Kamar sejuk dengan AC berkualitas dan sirkulasi udara yang sehat."
  },
  {
    icon: <Bath className="w-8 h-8" />,
    title: "Kamar Mandi Dalam",
    description: "Kamar mandi pribadi dengan shower, closet duduk, dan water heater."
  },
  {
    icon: <Wifi className="w-8 h-8" />,
    title: "Free WiFi 24 Jam",
    description: "Koneksi internet super cepat dan stabil untuk kebutuhan WFH atau tugas."
  },
  {
    icon: <CarFront className="w-8 h-8" />,
    title: "Parkir Luas",
    description: "Area parkir aman dan luas untuk motor penghuni. (untuk mobil ada tambahan sekitar 200k perbulannya)"
  },
  {
    icon: <Cctv className="w-8 h-8" />,
    title: "Keamanan CCTV",
    description: "Pengawasan keamanan 24 jam di seluruh area publik kos."
  },

  {
    icon: <Coffee className="w-8 h-8" />,
    title: "Dapur & Area Komunal",
    description: "Dapur lengkap dengan kompor, kulkas, dan dispenser air."
  }
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1
    }
  }
};

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5 }
  }
};

export function FacilitiesSection() {
  return (
    <section id="facilities" className="py-24 bg-muted/30">
      <div className="container mx-auto px-4">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-block px-3 py-1 bg-primary/10 text-primary rounded-full text-sm font-semibold tracking-wider uppercase mb-4">
            Fasilitas Kami
          </div>
          <h2 className="text-3xl md:text-5xl font-bold text-foreground mb-6">
            Fasilitas Premium untuk Kenyamanan Anda
          </h2>
          <p className="text-lg text-muted-foreground">
            Nikmati berbagai fasilitas unggulan yang kami sediakan khusus untuk menunjang aktivitas dan gaya hidup modern Anda.
          </p>
        </div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6"
        >
          {facilities.map((facility, index) => (
            <motion.div key={index} variants={itemVariants}>
              <Card className="h-full border-none shadow-sm hover:shadow-md transition-all duration-300 bg-card hover:bg-card/80 group">
                <CardContent className="p-8 flex flex-col items-center text-center">
                  <div className="mb-6 p-4 rounded-2xl bg-primary/10 text-primary group-hover:scale-110 group-hover:bg-primary group-hover:text-primary-foreground transition-all duration-300">
                    {facility.icon}
                  </div>
                  <h3 className="text-xl font-bold mb-3">{facility.title}</h3>
                  <p className="text-muted-foreground text-sm leading-relaxed">
                    {facility.description}
                  </p>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
