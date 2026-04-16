import { footerLinks } from "../../data/siteContent";
import heroLogo from "../../assets/escafel-logo.png";

function Footer() {
  return (
    <footer id="footer" className="site-footer">
      <div className="footer-inner">
        <a href="#top" className="brand-mark brand-mark--footer" aria-label="Escafe home">
          <img className="brand-mark__logo brand-mark__logo--footer" src={heroLogo} alt="Escafe" />
        </a>

        <div className="footer-links">
          {footerLinks.map((item) => (
            <a key={item.label} href={item.href} className="footer-link">
              {item.label}
            </a>
          ))}
        </div>

        <p className="footer-copy">© 2026 Escafe. Slow coffee, thoughtfully made.</p>
      </div>
    </footer>
  );
}

export default Footer;
