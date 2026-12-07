import "./Homepage.css";
import Navigation from "@/components/Navigation";
import HeroSection from "@/components/HeroSection";
import TravelSection from "@/components/TravelSection";
import PhotoGrid from "@/components/PhotoGrid";
import RegistrySection from "@/components/RegistrySection";
import FooterRSVP from "@/components/FooterRSVP";

const Index = () => (
  <div className="min-h-screen bg-background homepage-gradient homepage-compact">
    <Navigation />
    <HeroSection />
    <PhotoGrid />
    <div className="homepage-details">
      <TravelSection />
      <RegistrySection />
    </div>
    <FooterRSVP />
    <div className="flex justify-center px-6 pt-4 pb-10">
      <button
        type="button"
        className="btn-outline"
        onClick={() => {
          const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
          window.scrollTo({ top: 0, behavior: reduceMotion ? "auto" : "smooth" });
          document.querySelector<HTMLAnchorElement>("nav a")?.focus({ preventScroll: true });
        }}
      >
        <span aria-hidden="true" className="mr-2">↑</span>
        Scroll to top
      </button>
    </div>
  </div>
);

export default Index;
