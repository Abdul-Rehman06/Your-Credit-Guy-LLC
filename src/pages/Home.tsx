import { Helmet } from "react-helmet-async";
import { Navbar } from "../components/Navbar";
import { Footer } from "../components/Footer";
import { HeroSection } from "../components/sections/HeroSection";
import { TrustedBySection } from "../components/sections/TrustedBySection";
import { WhyChooseUsSection as ServicesOverviewSection } from "../components/sections/WhyChooseUsSection";
import { WhoWeHelpSection } from "../components/sections/WhoWeHelpSection";
import { HowItWorksSection } from "../components/sections/HowItWorksSection";
import { ServicesSection } from "../components/sections/ServicesSection";
import { StatsSection } from "../components/sections/StatsSection";
import { AboutSection } from "../components/sections/AboutSection";
import { SuccessStoriesSection } from "../components/sections/SuccessStoriesSection";
import { ProcessSection as WhyChooseUsFeaturesSection } from "../components/sections/ProcessSection";
import { FAQSection } from "../components/sections/FAQSection";
import { FreeResourceSection } from "../components/sections/FreeResourceSection";
import { FinalCTASection } from "../components/sections/FinalCTASection";

export const Home = () => {
  return (
    <>
      <Helmet>
        <title>Your Credit Guy LLC | Build Better Credit. Unlock Better Funding.</title>
        <meta name="description" content="Improve your personal credit, establish business credit, or qualify for funding with Your Credit Guy LLC." />
      </Helmet>
      
      <Navbar />
      
      <main className="w-full">
        <HeroSection />
        <TrustedBySection />
        <ServicesOverviewSection />
        <WhoWeHelpSection />
        <HowItWorksSection />
        <ServicesSection />
        <StatsSection />
        <AboutSection />
        <SuccessStoriesSection />
        <WhyChooseUsFeaturesSection />
        <FAQSection />
        <FreeResourceSection />
        <FinalCTASection />
      </main>

      <Footer />
    </>
  );
};