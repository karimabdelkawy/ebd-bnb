function Header() {
  return (
    <header className="site-header">
      <a className="brand" href="/" aria-label="EBD BNB home">
        <span className="brand-mark" aria-hidden="true">
          e
        </span>
        <span>EBD BNB</span>
      </a>

      <nav className="header-nav" aria-label="Main navigation">
        <a className="nav-link" href="#stays">
          Explore stays
        </a>
        <a className="host-link" href="#stays">
          <span>Become a host</span>
          <span className="host-arrow" aria-hidden="true">
            ↗
          </span>
        </a>
      </nav>
    </header>
  );
}

export default Header;
