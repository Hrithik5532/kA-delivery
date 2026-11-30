import { useEffect, useState } from "react";
import { contact, navLinks } from "../data/content";
import { Icon } from "./Icon";
import "./Navbar.css";

type Theme = "light" | "dark";

function currentTheme(): Theme {
  const set = document.documentElement.dataset.theme as Theme | undefined;
  if (set) return set;
  return window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
}

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [theme, setTheme] = useState<Theme>(() => currentTheme());

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
  }, [open]);

  const toggleTheme = () => {
    const next: Theme = theme === "dark" ? "light" : "dark";
    document.documentElement.dataset.theme = next;
    try {
      localStorage.setItem("ka-theme", next);
    } catch {
      /* storage unavailable */
    }
    setTheme(next);
  };

  return (
    <header className={`nav${scrolled ? " nav--scrolled" : ""}${open ? " nav--open" : ""}`}>
      <div className="wrap nav__inner">
        <a href="#top" className="nav__brand" aria-label="Khana Anywhere home">
          <img src="/images/logo.png" alt="" width={40} height={40} />
          <span>
            Khana<b>Anywhere</b>
          </span>
        </a>

        <nav className="nav__links" aria-label="Primary">
          {navLinks.map((l) => (
            <a key={l.href} href={l.href} onClick={() => setOpen(false)}>
              {l.label}
            </a>
          ))}
          <a href="#contact" className="nav__mobile-only" onClick={() => setOpen(false)}>
            Contact
          </a>
        </nav>

        <div className="nav__actions">
          <button className="nav__icon" onClick={toggleTheme} aria-label={`Switch to ${theme === "dark" ? "light" : "dark"} mode`}>
            <Icon name={theme === "dark" ? "sun" : "moon"} size={20} />
          </button>
          <a className="btn btn--primary btn--sm nav__cta" href={contact.playStore} target="_blank" rel="noreferrer">
            Get the app
          </a>
          <button className="nav__icon nav__burger" onClick={() => setOpen((o) => !o)} aria-expanded={open} aria-label="Toggle menu">
            <Icon name={open ? "x" : "menu"} size={22} />
          </button>
        </div>
      </div>
    </header>
  );
}
