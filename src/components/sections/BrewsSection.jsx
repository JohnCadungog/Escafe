import { brews } from "../../data/siteContent";
import { classNames } from "../../lib/classNames";
import SectionHeading from "../ui/SectionHeading";

function BrewsSection() {
  return (
    <section id="brews" className="section">
      <div className="container">
        <SectionHeading
          eyebrow="Curated Selections"
          title="Signature Brews"
          description="A bento-style menu of house rituals, layered milk signatures, and slow-poured single origins."
        />

        <div className="brews-grid">
          {brews.map((brew) => (
            <article
              key={brew.name}
              className={classNames("brew-card js-brew-card", brew.wide && "brew-card--wide")}
              data-reveal="up"
            >
              <div
                className={classNames(
                  "brew-card__layout",
                  brew.wide && "brew-card__layout--wide",
                  brew.reverse && "brew-card__layout--reverse",
                )}
              >
                <div className="brew-card__media">
                  <img
                    className="brew-card__image js-card-media"
                    src={brew.image}
                    alt={brew.name}
                  />
                </div>

                <div className="brew-card__content">
                  <div>
                    {brew.tag ? <p className="brew-card__tag">{brew.tag}</p> : null}
                    <h3 className="brew-card__title">{brew.name}</h3>
                    <p className="brew-card__text">{brew.description}</p>
                  </div>
                  <p className="brew-card__price">{brew.price}</p>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export default BrewsSection;
