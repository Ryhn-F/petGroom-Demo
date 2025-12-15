import { Navbar } from "@/components/Navbar";
import { HeroSection } from "@/components/HeroSection";
import { AboutSection } from "@/components/AboutSection";
import { PricingSection } from "@/components/PricingSection";
import { Footer } from "@/components/Footer";
import { ChatbotPopup } from "@/components/ChatbotPopup";

export default function Home() {
  return (
    <main className="min-h-screen">
      <Navbar />
      <HeroSection />
      <AboutSection />
      <PricingSection />
      <Footer />
      <ChatbotPopup />
    </main>
  );
}
