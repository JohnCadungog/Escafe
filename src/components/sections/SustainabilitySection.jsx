import { sustainabilityPillars } from "../../data/siteContent";
import SectionHeading from "../ui/SectionHeading";

function SustainabilitySection() {
  return (
    <section id="sustainability" className="section">
      <div className="container">
        <SectionHeading
          eyebrow="Grounded Responsibility"
          title="Sustainability, handled with the same care as the coffee."
          description="A slower cafe should leave a lighter footprint. Escafe approaches sourcing, service, and material choices with quiet discipline rather than marketing noise."
        />

        <div className="sustainability-grid">
          {sustainabilityPillars.map((pillar, index) => (
            <article
              key={pillar.title}
              className="sustainability-card"
              data-reveal={index === 1 ? "up" : index === 2 ? "right" : "left"}
            >
              <p className="sustainability-card__index">0{index + 1}</p>
              <h3 className="sustainability-card__title">{pillar.title}</h3>
              <p className="sustainability-card__text">{pillar.description}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export default SustainabilitySection;
