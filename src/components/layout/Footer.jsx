function Footer() {
  return (
    <footer id="footer" className="site-footer">
      <div className="footer-inner">
        <a href="#" className="brand-mark brand-mark--footer">
          Escafe
        </a>

        <div className="footer-links">
          {["Privacy Policy", "Terms of Service", "Sustainability", "Careers"].map((item) => (
            <a key={item} href="#" className="footer-link">
              {item}
            </a>
          ))}
        </div>

        <p className="footer-copy">(C) 2026 Escafe. All rights reserved.</p>
      </div>
    </footer>
  );
}

export default Footer;
