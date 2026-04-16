import { navigation } from "../../data/siteContent";

function Navbar() {
  return (
    <header className="site-header js-nav">
      <nav className="site-nav">
        <a href="#" className="brand-mark">
          Escafe
        </a>

        <div className="nav-links">
          {navigation.map((item) => (
            <a key={item.label} href={item.href} className="nav-link">
              {item.label}
            </a>
          ))}
        </div>

        <div className="nav-actions">
          {["shopping_bag", "person"].map((icon) => (
            <button key={icon} type="button" className="icon-button" aria-label={icon}>
              <span className="material-symbols-outlined">{icon}</span>
            </button>
          ))}
        </div>
      </nav>
    </header>
  );
}

export default Navbar;
