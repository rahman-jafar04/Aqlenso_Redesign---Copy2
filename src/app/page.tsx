import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import HeroSection from "@/components/sections/HeroSection";
import MarqueeSection from "@/components/sections/MarqueeSection";
import IntroSection from "@/components/sections/IntroSection";
import MissionsSection from "@/components/sections/MissionsSection";
import StudioSection from "@/components/sections/StudioSection";
import LabsSection from "@/components/sections/LabsSection";
import AcademySection from "@/components/sections/AcademySection";
import DemoSection from "@/components/sections/DemoSection";
import ContactSection from "@/components/sections/ContactSection";

export default function Home() {
  return (
    <>
      <Header />
      <main>
        <HeroSection />
        <MarqueeSection />
        <IntroSection />
        <MissionsSection />
        <StudioSection />
        <LabsSection />
        <AcademySection />
        <DemoSection />
        <ContactSection />
      </main>
      <Footer />
    </>
  );
}
