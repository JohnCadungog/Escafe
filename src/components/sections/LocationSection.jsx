import { locationDetails } from "../../data/siteContent";
import InfoItem from "../ui/InfoItem";

function LocationSection() {
  return (
    <section id="location" className="section section--location">
      <div className="container location-grid">
        <div className="location-card" data-reveal="left">
          <p className="section-eyebrow">Visit Escafe</p>
          <h2 className="section-title">Find Your Corner</h2>

          <div className="location-list">
            {locationDetails.map((item) => (
              <InfoItem key={item.label} {...item} />
            ))}
          </div>
        </div>

        <div className="location-map" data-reveal="right">
          <div className="map-grid" aria-hidden="true" />
          <div className="location-map__glow" aria-hidden="true" />
          <div className="location-map__street location-map__street--horizontal" aria-hidden="true" />
          <div className="location-map__street location-map__street--vertical" aria-hidden="true" />

          <div className="location-map__pin-wrap">
            <div className="location-map__pin js-pin">
              <span className="material-symbols-outlined location-map__pin-icon">coffee</span>
            </div>
            <div className="location-map__label">Escafe</div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default LocationSection;
