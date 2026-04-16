import { heroVideo } from "../../data/siteContent";
import heroLogo from "../../assets/escafel-logo.png";

function HeroSection() {
  return (
    <section id="top" className="hero-section">
      <video
        className="hero-video"
        autoPlay
        muted
        loop
        playsInline
        poster="https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?auto=format&fit=crop&w=1600&q=80"
      >
        <source src={heroVideo} type="video/mp4" />
      </video>

      <div className="hero-overlay" aria-hidden="true" />
      <div className="hero-spotlight" aria-hidden="true" />

      <div className="hero-copy js-hero-copy">
        <img className="hero-logo" src={heroLogo} alt="Escafe logo" />
        <p className="hero-eyebrow hero-eyebrow--hero">Escape Through Coffee</p>
        <h1 className="hero-subtitle">Slow mornings. Refined coffee.</h1>
        <p className="hero-description hero-description--hero">
          A cinematic coffee house shaped by shadow, steam, and stillness. Escafe turns every cup into a calm, tactile ritual.
        </p>
      </div>

      <div className="hero-scroll-indicator" aria-hidden="true">
        <span>Scroll</span>
        <span className="hero-scroll-line" />
      </div>
    </section>
  );
}

export default HeroSection;
