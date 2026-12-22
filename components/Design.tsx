"use client";

import { useEffect, useRef, useState } from "react";
import { design, type DesignPiece } from "@/data/portfolio";
import { PenToolIcon } from "./Icons";
import Reveal from "./Reveal";
import SectionTitle from "./SectionTitle";

const RATIOS = ["4 / 5", "1 / 1", "3 / 4", "1 / 1", "4 / 5", "5 / 4"];

export default function Design() {
  const [open, setOpen] = useState<DesignPiece | null>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const lastFocus = useRef<HTMLElement | null>(null);

  useEffect(() => {
    if (!open) return;
    lastFocus.current = document.activeElement as HTMLElement | null;
    closeRef.current?.focus();
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(null);
    window.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
      lastFocus.current?.focus();
    };
  }, [open]);

  return (
    <section id="design" className="section">
      <SectionTitle>design</SectionTitle>
      <Reveal as="p" className="design-intro">
        {design.intro}
      </Reveal>

      <ul className="gallery">
        {design.pieces.map((piece, i) => (
          <Reveal as="li" key={i} className="piece" delay={Math.min((i % 3) * 80, 240)}>
            {piece.image ? (
              <button type="button" className="piece-frame" onClick={() => setOpen(piece)} aria-label={`Open ${piece.title}`}>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={piece.image} alt={piece.title} loading="lazy" />
              </button>
            ) : (
              <div className="piece-empty" style={{ aspectRatio: RATIOS[i % RATIOS.length] }} aria-hidden="true">
                <PenToolIcon size={34} />
              </div>
            )}
            <div className="piece-caption">
              <span className="piece-title">{piece.title}</span>
              {piece.tag && <span className="piece-tag">{piece.tag}</span>}
            </div>
          </Reveal>
        ))}
      </ul>

      {design.moreLink && (
        <div className="design-more">
          <a className="btn btn-ghost" href={design.moreLink} target="_blank" rel="noopener noreferrer">
            {design.moreLabel} <span aria-hidden="true">↗</span>
          </a>
        </div>
      )}

      {open && open.image && (
        <div className="lightbox" role="dialog" aria-modal="true" aria-label={open.title} onClick={() => setOpen(null)}>
          <button ref={closeRef} type="button" className="lightbox-close" aria-label="Close" onClick={() => setOpen(null)}>
            ✕
          </button>
          <figure onClick={(e) => e.stopPropagation()}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={open.image} alt={open.title} />
            <figcaption>
              {open.title}
              {open.tag ? ` · ${open.tag}` : ""}
            </figcaption>
          </figure>
        </div>
      )}
    </section>
  );
}
