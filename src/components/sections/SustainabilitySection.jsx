import { sustainabilityPillars } from "../../data/siteContent";

function SustainabilitySection() {
  return (
    <section id="sustainability" className="section">
      <div className="container">
        <div className="sustainability-intro" data-reveal="up">
          <div className="sustainability-kicker-wrap">
            <p className="section-eyebrow sustainability-kicker">Grounded Responsibility</p>
          </div>

          <div className="sustainability-intro__content">
            <h2 className="section-title sustainability-title">
              Sustainability, handled with the same care as the coffee.
            </h2>
            <p className="section-description sustainability-description">
              A slower cafe should leave a lighter footprint. Escafe approaches sourcing,
              service, and material choices with quiet discipline rather than marketing noise.
            </p>
          </div>
        </div>

        <div className="sustainability-grid">
          {sustainabilityPillars.map((pillar, index) => (
            <article
              key={pillar.title}
              className="sustainability-card"
              data-reveal={index === 1 ? "up" : index === 2 ? "right" : "left"}
            >
              <div className="sustainability-card__header">
                <p className="sustainability-card__index">0{index + 1}</p>
                <span className="sustainability-card__line" aria-hidden="true" />
              </div>

              <div className="sustainability-card__body">
                <h3 className="sustainability-card__title">{pillar.title}</h3>
                <p className="sustainability-card__text">{pillar.description}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export default SustainabilitySection;
