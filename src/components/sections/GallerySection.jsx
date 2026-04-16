import { galleryImages } from "../../data/siteContent";
import SectionHeading from "../ui/SectionHeading";

function GallerySection() {
  return (
    <section id="sanctuary" className="section">
      <div className="container">
        <SectionHeading
          eyebrow="Sanctuary of Stone and Wood"
          title="A space tuned for quiet rituals."
          description="Editorial framing, tactile surfaces, and warm pools of light create a room that feels composed rather than decorated."
        />

        <div className="gallery-grid">
          <div className="gallery-grid__feature js-gallery-item">
            <img src={galleryImages[0].src} alt={galleryImages[0].alt} />
          </div>

          <div className="gallery-grid__secondary">
            <div className="gallery-grid__small-row">
              <img
                className="js-gallery-item"
                src={galleryImages[1].src}
                alt={galleryImages[1].alt}
              />
              <img
                className="js-gallery-item"
                src={galleryImages[2].src}
                alt={galleryImages[2].alt}
              />
            </div>

            <img
              className="gallery-grid__wide js-gallery-item"
              src={galleryImages[3].src}
              alt={galleryImages[3].alt}
            />
          </div>
        </div>
      </div>
    </section>
  );
}

export default GallerySection;
