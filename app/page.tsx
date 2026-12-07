import { Preloader } from "@/components/ui/Preloader";
import { HeaderAndNav } from "@/components/layout/HeaderAndNav";
import { HeroSection } from "@/components/sections/HeroSection";
import { IntroductionSection } from "@/components/sections/IntroductionSection";
import { SelectedWorksSection } from "@/components/sections/SelectedWorksSection";
import { OtherCraftsSection } from "@/components/sections/OtherCraftsSection";
import { SkillsSection } from "@/components/sections/SkillsSection";
import { TechStackSection } from "@/components/sections/TechStackSection";
import { JourneySection } from "@/components/sections/JourneySection";
import { PersonalJourneySection } from "@/components/sections/PersonalJourneySection";
import { ContactSection } from "@/components/sections/ContactSection";
import { FooterSection } from "@/components/sections/FooterSection";
import { buildPortfolioJsonLdGraph } from "@/lib/seo";

const portfolioJsonLd = buildPortfolioJsonLdGraph();

export default function HomePage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(portfolioJsonLd),
        }}
      />
      <Preloader />
      <HeaderAndNav />
      <main className="main-content" id="main-content">
        <HeroSection />
        <IntroductionSection />
        <SelectedWorksSection />
        <OtherCraftsSection />
        <SkillsSection />
        <TechStackSection />
        <JourneySection />
        <PersonalJourneySection />
        <ContactSection />
      </main>
      <FooterSection />
    </>
  );
}
