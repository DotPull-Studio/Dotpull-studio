"use client";
import { useState } from "react";
export default function Header() {
  const [open, setOpen] = useState(false);
  return (
    <header
      onKeyDown={(e) => {
        if (e.key === "Escape") setOpen(false);
      }}
      onBlur={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget)) setOpen(false);
      }}
      onClick={(e) => {
        if (e.target.closest("a")) setOpen(false);
      }}
    >
      <div className="wrap bar">
        <a className="brand" href="/">
          <img src="/logo.png" alt="DotPull Studio" />
        </a>
        <nav id="nav" className={open ? "visible" : ""}>
          <a href="/#expertises">Nos expertises</a>
          <a href="/realisations/">Réalisations</a>
          <a href="/#studio">Le studio</a>
          <a href="/#guides">Guides pratiques</a>
        </nav>
        <a className="btn" href="#contact">
          Nous contacter
        </a>
        <button
          id="menu"
          aria-label={open ? "Fermer le menu" : "Menu"}
          aria-expanded={open}
          onClick={() => setOpen(!open)}
          aria-controls="nav"
        >
          {open ? "Fermer" : "Menu"}
        </button>
      </div>
    </header>
  );
}
