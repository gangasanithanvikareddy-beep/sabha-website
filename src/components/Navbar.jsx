
import { useState } from "react";
import { ArrowUpRight, Menu, X } from "lucide-react";

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  const closeMenu = () => setMenuOpen(false);

  return (
    <nav className="navbar">
      <a href="#home" className="logo" onClick={closeMenu}>
        SABHĀ<span>.</span>
      </a>

      <div className={`nav-links ${menuOpen ? "active" : ""}`}>
        <a href="#menu" onClick={closeMenu}>MENU</a>
        <a href="#about" onClick={closeMenu}>ABOUT</a>
        <a href="#visit" onClick={closeMenu}>VISIT</a>
      </div>

      <a href="#visit" className="nav-cta">
        FIND YOUR WAY <ArrowUpRight size={16} />
      </a>

      <button
        className="mobile-menu"
        aria-label={menuOpen ? "Close menu" : "Open menu"}
        aria-expanded={menuOpen}
        onClick={() => setMenuOpen(!menuOpen)}
      >
        {menuOpen ? <X size={25} /> : <Menu size={25} />}
      </button>
    </nav>
  );
}

export default Navbar;
