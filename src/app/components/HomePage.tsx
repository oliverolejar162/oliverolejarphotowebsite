import { useEffect } from "react";
import { useLocation } from "react-router";
import { HeroSection } from "./HeroSection";
import { AboutSection } from "./AboutSection";
import { PortfolioSection } from "./PortfolioSection";
import { ServicesSection } from "./ServicesSection";
import { TestimonialsSection } from "./TestimonialsSection";
import { ContactSection } from "./ContactSection";
import { FooterSection } from "./FooterSection";
import { MobileSceneSnap } from "./MobileSceneSnap";

export function HomePage() {
  const location = useLocation();

  useEffect(() => {
    const state = location.state as { scrollTo?: string } | null;
    if (state?.scrollTo) {
      const sectionId = state.scrollTo;
      const timer = setTimeout(() => {
        const el = document.getElementById(sectionId);
        if (!el) return;

        // For contact, jump to the info scene (phone/email) at progress 0.44
        if (sectionId === "contact") {
          const container = el.querySelector<HTMLDivElement>("div[style*='height']");
          if (container) {
            const containerTop = container.getBoundingClientRect().top + window.scrollY;
            const containerHeight = container.scrollHeight;
            const viewportHeight = window.innerHeight;
            const target = containerTop + 0.44 * (containerHeight - viewportHeight);
            window.scrollTo({ top: target, behavior: "instant" });
            return;
          }
        }

        el.scrollIntoView({ behavior: "instant" });
      }, 80);
      return () => clearTimeout(timer);
    }
  }, [location.state]);

  return (
    <div className="min-h-screen bg-[#0A0A0A]">
      <MobileSceneSnap />
      <HeroSection />
      <PortfolioSection />
      <ServicesSection />
      <TestimonialsSection />
      <AboutSection />
      <ContactSection />
      <FooterSection />
    </div>
  );
}