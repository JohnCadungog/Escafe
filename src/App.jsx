import Navbar from "./components/layout/Navbar";
import Footer from "./components/layout/Footer";
import CursorRing from "./components/ui/CursorRing";
import HeroSection from "./components/sections/HeroSection";
import PhilosophySection from "./components/sections/PhilosophySection";
import BrewsSection from "./components/sections/BrewsSection";
import GallerySection from "./components/sections/GallerySection";
import SustainabilitySection from "./components/sections/SustainabilitySection";
import TestimonialSection from "./components/sections/TestimonialSection";
import LocationSection from "./components/sections/LocationSection";
import useGsapAnimations from "./hooks/useGsapAnimations";

function App() {
  useGsapAnimations();

  return (
    <div className="app-shell">
      <CursorRing />
      <div className="grain-overlay" aria-hidden="true" />
      <Navbar />
      <main className="page-content">
        <HeroSection />
        <PhilosophySection />
        <BrewsSection />
        <GallerySection />
        <SustainabilitySection />
        <TestimonialSection />
        <LocationSection />
      </main>
      <Footer />
    </div>
  );
}

export default App;
