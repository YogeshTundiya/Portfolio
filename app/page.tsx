import { Preloader } from "@/components/ui/Preloader";
import { HeaderAndNav } from "@/components/layout/HeaderAndNav";
import { HeroSection } from "@/components/sections/HeroSection";
import { IntroductionSection } from "@/components/sections/IntroductionSection";
import { PhilosophySection } from "@/components/sections/PhilosophySection";
import { SelectedWorksSection } from "@/components/sections/SelectedWorksSection";
import { OtherCraftsSection } from "@/components/sections/OtherCraftsSection";
import { TechStackSection } from "@/components/sections/TechStackSection";
import { JourneySection } from "@/components/sections/JourneySection";
import { CapabilitiesSection } from "@/components/sections/CapabilitiesSection";
import { ContactSection } from "@/components/sections/ContactSection";
import { FooterSection } from "@/components/sections/FooterSection";
import { PortfolioInteractions } from "@/components/animations/PortfolioInteractions";

export default function HomePage() {
  return (
    <>
      <Preloader word="PORTFOLIO" />
      <HeaderAndNav variant="home" />
      <main className="main-content" id="main-content">
        <HeroSection />
        <IntroductionSection />
        <PhilosophySection />
        <SelectedWorksSection />
        <OtherCraftsSection />
        <TechStackSection />
        <JourneySection />
        <CapabilitiesSection />
        <ContactSection />
        <FooterSection />
      </main>
      <PortfolioInteractions />
    </>
  );
}
