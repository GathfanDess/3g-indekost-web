"use client";

import { motion } from "framer-motion";
import { Check, X } from "lucide-react";
import { useState } from "react";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { Card, CardContent, CardFooter, CardHeader } from "@/components/ui/card";

const roomTypes = [
  {
    name: "Tipe A",
    price: "900.000",
    yearlyPrice: "10.000.000",
    description: "Kamar lebih luas dengan fasilitas lengkap dan AC.",
    features: [
      { name: "Kamar Mandi Dalam (WC Duduk, Shower)", included: true },
      { name: "AC", included: true },
      { name: "Kasur", included: true },
      { name: "Meja Belajar", included: true },
      { name: "Lemari", included: true },
      { name: "Kamar Lebih Luas", included: true },
    ],
    popular: true,
  },
  {
    name: "Tipe B",
    price: "750.000",
    yearlyPrice: "8.000.000",
    description: "Pilihan hemat yang nyaman dengan fasilitas standar.",
    features: [
      { name: "Kamar Mandi Dalam (WC Jongkok)", included: true },
      { name: "Kasur", included: true },
      { name: "Meja Belajar", included: true },
      { name: "Lemari", included: true },
      { name: "Shower", included: false },
      { name: "AC", included: true },
    ],
    popular: false,
  }
];

export function PricingSection() {
  const [isYearly, setIsYearly] = useState(false);

  return (
    <section id="rooms" className="py-24 bg-muted/30">
      <div className="container mx-auto px-4">
        <div className="text-center max-w-3xl mx-auto mb-10">
          <div className="inline-block px-3 py-1 bg-primary/10 text-primary rounded-full text-sm font-semibold tracking-wider uppercase mb-4">
            Harga Kamar
          </div>
          <h2 className="text-3xl md:text-5xl font-bold text-foreground mb-6">
            Pilih Kamar Sesuai Kebutuhan Anda
          </h2>
          <p className="text-lg text-muted-foreground">
            Kami menawarkan beberapa tipe kamar dengan harga transparan, tanpa biaya tersembunyi.
          </p>
        </div>

        {/* Toggle Bulanan / Tahunan */}
        <div className="flex justify-center mb-12">
          <div className="flex items-center p-1 bg-muted/50 rounded-full border border-border shadow-sm">
            <button
              onClick={() => setIsYearly(false)}
              className={cn(
                "px-8 py-3 rounded-full text-sm md:text-base font-semibold transition-all duration-300",
                !isYearly ? "bg-primary text-primary-foreground shadow-md" : "text-muted-foreground hover:text-foreground"
              )}
            >
              Bulanan
            </button>
            <button
              onClick={() => setIsYearly(true)}
              className={cn(
                "px-8 py-3 rounded-full text-sm md:text-base font-semibold transition-all duration-300 flex items-center",
                isYearly ? "bg-primary text-primary-foreground shadow-md" : "text-muted-foreground hover:text-foreground"
              )}
            >
              Tahunan
              <span className={cn(
                "ml-2 text-[10px] px-2 py-0.5 rounded-full uppercase tracking-wider hidden sm:inline-block transition-colors",
                isYearly ? "bg-primary-foreground/20 text-primary-foreground" : "bg-green-100 text-green-700"
              )}>Hemat</span>
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-5xl mx-auto">
          {roomTypes.map((room, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
            >
              <Card className={`relative h-full overflow-visible flex flex-col border transition-all duration-300 hover:shadow-2xl hover:-translate-y-4 ${room.popular ? 'border-primary shadow-xl scale-105 md:-mt-4 md:mb-4 z-10 hover:border-primary hover:scale-[1.07]' : 'border-border shadow-md hover:border-primary/50 hover:scale-105'}`}>
                  {room.popular && (
                  <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 z-20">
                    <span className="bg-primary text-primary-foreground text-sm font-bold uppercase tracking-wider py-1.5 px-6 rounded-full shadow-lg whitespace-nowrap border-4 border-background">
                      Paling Diminati
                    </span>
                  </div>
                )}
                
                <CardHeader className="text-center pt-8 pb-4">
                  <h3 className="text-2xl font-bold text-foreground mb-2">{room.name}</h3>
                  <p className="text-muted-foreground text-sm h-10">{room.description}</p>
                </CardHeader>
                
                <CardContent className="flex-grow">
                  <div className="text-center mb-8">
                    <motion.div 
                      key={isYearly ? "yearly" : "monthly"}
                      initial={{ opacity: 0, y: -10 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.3 }}
                    >
                      <span className="text-4xl font-extrabold text-foreground">Rp {isYearly ? room.yearlyPrice : room.price}</span>
                      <span className="text-muted-foreground font-medium">{isYearly ? " / tahun" : " / bulan"}</span>
                    </motion.div>
                  </div>
                  
                  <div className="space-y-4">
                    {room.features.map((feature, idx) => (
                      <div key={idx} className="flex items-center">
                        {feature.included ? (
                          <div className="mr-3 p-0.5 bg-primary/20 text-primary rounded-full">
                            <Check className="h-4 w-4" />
                          </div>
                        ) : (
                          <div className="mr-3 p-0.5 bg-muted text-muted-foreground rounded-full">
                            <X className="h-4 w-4" />
                          </div>
                        )}
                        <span className={feature.included ? "text-foreground" : "text-muted-foreground line-through"}>
                          {feature.name}
                        </span>
                      </div>
                    ))}
                  </div>
                </CardContent>
                
                <CardFooter className="pb-8">
                  <a 
                    href={`https://wa.me/6282117826644?text=Halo,%20saya%20tertarik%20dengan%20${encodeURIComponent(room.name)}%20di%203G%20In%20De%20Kost.`} 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className={cn(buttonVariants({ variant: room.popular ? "default" : "outline" }), "w-full text-base py-6")}
                  >
                    Pesan Sekarang
                  </a>
                </CardFooter>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
