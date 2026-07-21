import { HeroSection } from "@/components/hero-section";
import { AboutSection } from "@/components/about-section";
import { FacilitiesSection } from "@/components/facilities-section";
import { GallerySection } from "@/components/gallery-section";
import { PricingSection } from "@/components/pricing-section";
import { LocationSection } from "@/components/location-section";
import { FaqSection } from "@/components/faq-section";
import { FloatingWhatsApp } from "@/components/floating-whatsapp";

export default function Home() {
  return (
    <main className="min-h-screen">
      <HeroSection />
      <AboutSection />
      <FacilitiesSection />
      <GallerySection />
      <PricingSection />
      <LocationSection />
      <FaqSection />
      
      {/* Footer */}
      <footer className="bg-foreground text-background py-10">
        <div className="container mx-auto px-4 flex flex-col md:flex-row items-center justify-between gap-4 text-center md:text-left">
          <p className="opacity-80">
            &copy; {new Date().getFullYear()} 3G In De Kost. Hak Cipta Dilindungi.
          </p>
          <div className="flex items-center gap-6">
            <a href="https://www.instagram.com/3g_indekost/" target="_blank" rel="noopener noreferrer" className="opacity-80 hover:opacity-100 transition-opacity flex items-center gap-2">
              <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect width="20" height="20" x="2" y="2" rx="5" ry="5"/><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/><line x1="17.5" x2="17.51" y1="6.5" y2="6.5"/></svg>
              <span className="font-medium">@3g_indekost</span>
            </a>
          </div>
        </div>
      </footer>

      <FloatingWhatsApp />
    </main>
  );
}
