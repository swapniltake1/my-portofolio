import React, { useEffect, useState } from "react";
import { Link, NavLink } from "react-router-dom";
import { FaBars, FaMoon, FaSun, FaTimes } from "react-icons/fa";
import "./NavbarStyle.css";

const getInitialTheme = () => {
  try {
    // Use the new preference key so an old OS-derived dark value does not
    // override the new light-by-default experience for existing visitors.
    const savedTheme = window.localStorage.getItem("themePreference");
    if (savedTheme === "light" || savedTheme === "dark") return savedTheme;
  } catch {
    // Fall back to the light theme when storage is unavailable.
  }
  return "light";
};

const Navbar = () => {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [theme, setTheme] = useState(getInitialTheme);

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    try {
      window.localStorage.setItem("themePreference", theme);
    } catch {
      // Theme remains available for the current session.
    }
  }, [theme]);

  useEffect(() => {
    const updateScrollState = () => setScrolled(window.scrollY > 24);
    updateScrollState();
    window.addEventListener("scroll", updateScrollState, { passive: true });
    return () => window.removeEventListener("scroll", updateScrollState);
  }, []);

  useEffect(() => {
    const closeOnEscape = (event) => {
      if (event.key === "Escape") setMenuOpen(false);
    };
    window.addEventListener("keydown", closeOnEscape);
    return () => window.removeEventListener("keydown", closeOnEscape);
  }, []);

  const closeMenu = () => setMenuOpen(false);

  return (
    <header className={scrolled ? "header header-bg" : "header"}>
      <Link className="brand" to="/" onClick={closeMenu} aria-label="Swapnil Take home">
        <span className="brand-mark" aria-hidden="true">ST</span>
        <span className="brand-copy">
          <strong>Swapnil Take</strong>
          <small>Data Engineer</small>
        </span>
      </Link>

      <nav id="primary-navigation" className={menuOpen ? "nav-menu active" : "nav-menu"} aria-label="Main navigation">
        <NavLink to="/" end onClick={closeMenu}>Home</NavLink>
        <NavLink to="/projects" onClick={closeMenu}>Projects</NavLink>
        <NavLink to="/about" onClick={closeMenu}>About</NavLink>
        <NavLink to="/contact" onClick={closeMenu}>Contact</NavLink>
        <a href="/resume.html" className="nav-resume" onClick={closeMenu}>Resume <span aria-hidden="true">↗</span></a>
      </nav>

      <div className="nav-actions">
        <button
          className="theme-toggle"
          type="button"
          onClick={() => setTheme((current) => current === "light" ? "dark" : "light")}
          aria-label={theme === "light" ? "Switch to dark theme" : "Switch to light theme"}
          title={theme === "light" ? "Switch to dark theme" : "Switch to light theme"}
          aria-pressed={theme === "dark"}
        >
          {theme === "light" ? <FaMoon size={16} /> : <FaSun size={16} />}
        </button>
        <button
          className="hamburger"
          type="button"
          onClick={() => setMenuOpen((open) => !open)}
          aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
          aria-expanded={menuOpen}
          aria-controls="primary-navigation"
        >
          {menuOpen ? <FaTimes size={19} /> : <FaBars size={19} />}
        </button>
      </div>
    </header>
  );
};

export default Navbar;
