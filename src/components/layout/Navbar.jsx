import { navActions, navigation } from "../../data/siteContent";
import heroLogo from "../../assets/escafel-logo.png";

function Navbar() {
  return (
    <header className="site-header js-nav">
      <nav className="site-nav">
        <a href="#top" className="brand-mark" aria-label="Escafe home">
          <img className="brand-mark__logo" src={heroLogo} alt="Escafe" />
        </a>

        <div className="nav-links">
          {navigation.map((item) => (
            <a key={item.label} href={item.href} className="nav-link">
              {item.label}
            </a>
          ))}
        </div>

        <div className="nav-actions">
          {navActions.map((action) => (
            <a key={action.label} href={action.href} className="icon-button" aria-label={action.label}>
              <span className="material-symbols-outlined">{action.icon}</span>
            </a>
          ))}
        </div>
      </nav>
    </header>
  );
}

export default Navbar;
