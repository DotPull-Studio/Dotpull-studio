"use client";
import { useRef, useState } from "react";
import { usePathname } from "next/navigation";
export default function Header() {
  const [open, setOpen] = useState(false);
  const menu = useRef(null);
  const pathname = usePathname();
  return (
    <header
      onKeyDown={(e) => {
        if (e.key === "Escape" && open) {
          setOpen(false);
          menu.current.focus();
        }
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
          <img src="/logo.png" width="50" height="50" alt="DotPull Studio" />
        </a>
        <button
          id="menu"
          ref={menu}
          aria-expanded={open}
          onClick={() => setOpen(!open)}
          aria-controls="nav"
        >
          {open ? "Fermer" : "Menu"}
        </button>
        <nav
          id="nav"
          aria-label="Navigation principale"
          className={open ? "visible" : ""}
        >
          <a
            href="/realisations/"
            aria-current={
              pathname.startsWith("/realisations") ? "location" : undefined
            }
          >
            Réalisations
          </a>
          <a href="/#lola">Outils SaaS</a>
          <a
            href="/#expertises"
            aria-current={
              pathname.startsWith("/services/") ? "location" : undefined
            }
          >
            Expertises
          </a>
          <a
            href="/studio/"
            aria-current={pathname.startsWith("/studio") ? "page" : undefined}
          >
            Le studio
          </a>
          <a
            href="/#guides"
            aria-current={
              pathname.startsWith("/guides/") ? "location" : undefined
            }
          >
            Guides pratiques
          </a>
        </nav>
        <a className="btn" href="#contact">
          Nous contacter
        </a>
      </div>
    </header>
  );
}
