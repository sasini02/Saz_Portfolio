"use client";

import { useEffect, useState } from "react";
import { site } from "@/data/portfolio";
import { SocialLinks } from "./Icons";

export default function Nav() {
  const [active, setActive] = useState("#home");
  const [hidden, setHidden] = useState(false);
  const [open, setOpen] = useState(false);

  // Hide on scroll down past 120px, show again on scroll up.
  useEffect(() => {
    let lastY = window.scrollY;
    const onScroll = () => {
      const y = window.scrollY;
      setHidden(y > 120 && y > lastY);
      lastY = y;
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Active link = the section crossing the middle of the screen.
  useEffect(() => {
    const sections = site.nav
      .map((l) => document.querySelector<HTMLElement>(l.href))
      .filter((el): el is HTMLElement => el !== null);
    const io = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) setActive(`#${entry.target.id}`);
        }
      },
      { rootMargin: "-45% 0px -50% 0px" },
    );
    sections.forEach((s) => io.observe(s));
    return () => io.disconnect();
  }, []);

  // Close the mobile menu on Escape.
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  const classes = ["nav", hidden && !open ? "nav-hidden" : "", open ? "menu-open" : ""].filter(Boolean).join(" ");

  return (
    <header className={classes}>
      <div className="nav-inner">
        <a href="#home" className="logo" aria-label={`${site.name}, back to top`}>
          {site.logo}
          <span>.</span>
        </a>

        <nav aria-label="Main">
          <ul className="nav-links">
            {site.nav.map((l) => (
              <li key={l.href}>
                <a href={l.href} className={active === l.href ? "active" : undefined} aria-current={active === l.href ? "true" : undefined}>
                  {l.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="nav-icons">
          <SocialLinks size={20} />
        </div>

        <button
          type="button"
          className="burger"
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
          aria-controls="mobile-menu"
          onClick={() => setOpen((o) => !o)}
        >
          <span />
          <span />
        </button>
      </div>

      <div id="mobile-menu" className="mobile-menu" hidden={!open}>
        <ul>
          {site.nav.map((l) => (
            <li key={l.href}>
              <a href={l.href} className={active === l.href ? "active" : undefined} onClick={() => setOpen(false)}>
                {l.label}
              </a>
            </li>
          ))}
        </ul>
        <div className="mobile-icons">
          <SocialLinks size={20} />
        </div>
      </div>
    </header>
  );
}
