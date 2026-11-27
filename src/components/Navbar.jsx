import React, { useState } from "react";
import { FiArrowUpRight, FiMenu, FiX } from "react-icons/fi";
import { profile } from "../data/portfolio";

const links = [
  ["About", "about"],
  ["Experience", "experience"],
  ["Projects", "projects"],
  ["Skills", "skills"],
  ["Education", "education"],
  ["Writing", "writing"],
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const close = () => setOpen(false);
  return (
    <header className="site-header">
      <nav className="nav-wrap" aria-label="Main navigation">
        <a
          className="brand"
          href="#home"
          onClick={close}
          aria-label="Suprim Bhattarai home"
        >
          
          <span className="brand-copy">
            <strong>Suprim Bhattarai</strong>
            <small>Developer · CS Student · AI and Research</small>
          </span>
        </a>
        <div className={`nav-links${open ? " nav-links-open" : ""}`}>
          {links.map(([label, id]) => (
            <a key={id} href={`#${id}`} onClick={close}>
              {label}
            </a>
          ))}
          <a
            className="nav-mobile-contact"
            href={`mailto:${profile.email}`}
            onClick={close}
          >
            Get in touch <FiArrowUpRight />
          </a>
        </div>
        <a className="nav-contact" href={`mailto:${profile.email}`}>
          Let’s talk <FiArrowUpRight />
        </a>
        <button
          className="menu-toggle"
          type="button"
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
          onClick={() => setOpen(!open)}
        >
          {open ? <FiX /> : <FiMenu />}
        </button>
      </nav>
    </header>
  );
}
