"use client";

import { motion } from "framer-motion";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

const faqs = [
  {
    question: "Apakah ada jam malam di 3G In De Kost?",
    answer: "Tidak ada jam malam. Setiap penghuni akan diberikan akses mandiri sehingga bebas keluar masuk 24 jam dengan tetap menjaga ketenangan lingkungan."
  },
  {
    question: "Apakah biaya sewa sudah termasuk listrik dan air?",
    answer: "Biaya sewa sudah termasuk air bersih tetapi tidak termasuk listrik dan iuran sampah/keamanan. Untuk listrik, menggunakan sistem token mandiri di masing-masing kamar."
  },
  {
    question: "Apakah boleh membawa tamu menginap?",
    answer: "Tamu diperbolehkan berkunjung di area komunal hingga pukul 21.00. Untuk tamu menginap (keluarga kandung), wajib melapor ke pengurus kost maksimal 1x24 jam."
  },
  {
    question: "Bagaimana sistem pembayaran sewa kamar?",
    answer: "Pembayaran dapat dilakukan secara bulanan, per 6 bulan, atau tahunan melalui transfer bank atau cash. Pembayaran tahunan/6 bulanan akan mendapatkan potongan harga khusus."
  },
  {
    question: "Apakah hewan peliharaan diperbolehkan?",
    answer: "Mohon maaf, demi kenyamanan bersama dan menjaga kebersihan area kost, kami tidak mengizinkan penghuni membawa hewan peliharaan."
  }
];

export function FaqSection() {
  return (
    <section id="faq" className="py-24 bg-muted/30">
      <div className="container mx-auto px-4 max-w-4xl">
        <div className="text-center mb-16">
          <div className="inline-block px-3 py-1 bg-primary/10 text-primary rounded-full text-sm font-semibold tracking-wider uppercase mb-4">
            FAQ
          </div>
          <h2 className="text-3xl md:text-5xl font-bold text-foreground mb-6">
            Pertanyaan yang Sering Diajukan
          </h2>
          <p className="text-lg text-muted-foreground">
            Temukan jawaban untuk pertanyaan umum seputar 3G In De Kost di bawah ini.
          </p>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="bg-card rounded-2xl shadow-lg border border-border p-6 md:p-10"
        >
          <Accordion className="w-full">
            {faqs.map((faq, index) => (
              <AccordionItem key={index} value={`item-${index}`}>
                <AccordionTrigger className="text-left text-lg font-semibold hover:text-primary transition-colors">
                  {faq.question}
                </AccordionTrigger>
                <AccordionContent className="text-muted-foreground text-base leading-relaxed pt-2 pb-4">
                  {faq.answer}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </motion.div>
      </div>
    </section>
  );
}
