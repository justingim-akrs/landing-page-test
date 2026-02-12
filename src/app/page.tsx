import { LanguageProvider } from "@/lib/language-context";
import { SmoothScrollProvider } from "@/components/layout/SmoothScrollProvider";
import { Header } from "@/components/layout/Header";
import { HeroSection } from "@/components/sections/HeroSection";
import { AboutSection } from "@/components/sections/AboutSection";
import { PracticeAreasSection } from "@/components/sections/PracticeAreasSection";
import { ProfessionalsSection } from "@/components/sections/ProfessionalsSection";
import { InsightsSection } from "@/components/sections/InsightsSection";
import { AwardsSection } from "@/components/sections/AwardsSection";
import { ContactSection } from "@/components/sections/ContactSection";
import { Footer } from "@/components/layout/Footer";

export default function Home() {
  return (
    <LanguageProvider>
      <SmoothScrollProvider>
        <Header />
        <main>
          <HeroSection />
          <AboutSection />
          <PracticeAreasSection />
          <ProfessionalsSection />
          <InsightsSection />
          <AwardsSection />
          <ContactSection />
        </main>
        <Footer />
      </SmoothScrollProvider>
    </LanguageProvider>
  );
}
