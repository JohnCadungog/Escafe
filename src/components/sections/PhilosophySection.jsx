function PhilosophySection() {
  return (
    <section id="philosophy" className="section section--philosophy">
      <div className="container section-grid section-grid--philosophy">
        <div className="philosophy-copy" data-reveal="left">
          <p className="section-eyebrow">The Art of the Pause</p>
          <h2 className="section-title">Japandi calm with an espresso heart.</h2>
          <div className="rich-copy">
            <p>
              In the quiet folds of the city, Escafe creates room to breathe. We blend Japanese restraint with Scandinavian warmth to shape a coffee experience that feels architectural, intimate, and deeply human.
            </p>
            <p>
              Every extraction is deliberate. Every material is tactile. Every detail is designed to pull you out of noise and back into presence.
            </p>
          </div>
          <a href="#sanctuary" className="text-link">
            Explore our craft
            <span className="material-symbols-outlined">arrow_right_alt</span>
          </a>
        </div>

        <div className="philosophy-media" data-reveal="right">
          <div className="soft-card">
            <img
              src="https://images.unsplash.com/photo-1501339847302-ac426a4a7cbb?auto=format&fit=crop&w=1200&q=80"
              alt="Moody interior of a premium minimalist coffee space."
            />
          </div>
          <div className="floating-note">
            <p className="floating-note__label">Materiality</p>
            <p className="floating-note__text">
              Smoked oak, stone surfaces, soft brass, and low amber light turn the room into a sanctuary.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

export default PhilosophySection;
