import { Navbar } from "@/components/home/Navbar";
import { Hero } from "@/components/home/Hero";
import { Services } from "@/components/home/Services";
import { Vision } from "@/components/home/Vision";
import { HowItWorks } from "@/components/home/HowItWorks";
import { ProducersGallery } from "@/components/home/ProducersGallery";
import { Testimonials } from "@/components/home/Testimonials";
import { InteractiveMap } from "@/components/home/Map";
import { PriceCalculatorWidget } from "@/components/PriceCalculatorWidget";
import { FAQ as FAQSection } from "@/components/home/FAQ";
import { Newsletter } from "@/components/home/Newsletter";
import { Footer } from "@/components/home/Footer";

export default function Home() {
  return (
    <div className="font-sans min-h-screen">
      <Navbar />
      <main>
        <Hero />
        <Services />
        <Vision />
        <HowItWorks />
        <InteractiveMap />
        <Testimonials />
        <FAQSection />
        <Newsletter />
      </main>
      <Footer />
      <PriceCalculatorWidget />
    </div>
  );
}

