"use client";

import { useEffect, useRef, useState, type PointerEvent } from "react";
import { featured, projects, type FeaturedProject } from "@/data/portfolio";
import { FolderIcon } from "./Icons";
import ProjectLinks from "./ProjectLinks";
import Reveal from "./Reveal";
import SectionTitle from "./SectionTitle";
import Tags from "./Tags";

function FeaturedVisual({ project }: { project: FeaturedProject }) {
  const [failed, setFailed] = useState(false);
  const imgRef = useRef<HTMLImageElement>(null);
  const showImage = project.image && !failed;

  // The image may fail before hydration, when onError isn't attached yet.
  useEffect(() => {
    const img = imgRef.current;
    if (img && img.complete && img.naturalWidth === 0) setFailed(true);
  }, []);
  return (
    <div className="featured-visual" style={showImage ? undefined : { background: project.bg }}>
      {showImage ? (
        // eslint-disable-next-line @next/next/no-img-element
        <img ref={imgRef} src={project.image} alt={`${project.title} home page`} onError={() => setFailed(true)} />
      ) : (
        <span className="featured-emoji" aria-hidden="true">
          {project.emoji}
        </span>
      )}
    </div>
  );
}

function spotlight(e: PointerEvent<HTMLElement>) {
  const el = e.currentTarget;
  const rect = el.getBoundingClientRect();
  el.style.setProperty("--mx", `${e.clientX - rect.left}px`);
  el.style.setProperty("--my", `${e.clientY - rect.top}px`);
}

export default function Projects() {
  const [index, setIndex] = useState(0);
  const count = featured.length;
  const go = (step: number) => setIndex((i) => (i + step + count) % count);
  const project = featured[index];

  return (
    <section id="projects" className="section">
      <SectionTitle>projects</SectionTitle>

      {count > 0 && (
        <Reveal className="featured-wrap">
          <article key={index} className="featured fade-in-slow" aria-roledescription="slide" aria-label={`${index + 1} of ${count}: ${project.title}`}>
            <FeaturedVisual project={project} />
            <div className="featured-body">
              <p className="featured-kicker">{project.kicker}</p>
              <h3 className="featured-title">{project.title}</h3>
              <p className="featured-desc">{project.desc}</p>
              <Tags tags={project.tags} />
              <ProjectLinks project={project} />
            </div>
          </article>

          {count > 1 && (
            <div className="carousel-controls">
              <button type="button" className="carousel-btn" onClick={() => go(-1)} aria-label="Previous project">
                ←
              </button>
              <div className="carousel-dots">
                {featured.map((p, i) => (
                  <button
                    key={p.title}
                    type="button"
                    className={i === index ? "dot active" : "dot"}
                    onClick={() => setIndex(i)}
                    aria-label={`Show ${p.title}`}
                    aria-current={i === index ? "true" : undefined}
                  />
                ))}
              </div>
              <button type="button" className="carousel-btn" onClick={() => go(1)} aria-label="Next project">
                →
              </button>
            </div>
          )}
        </Reveal>
      )}

      <ul className="project-grid">
        {projects.map((p, i) => (
          <Reveal as="li" key={p.title} className="project-item" delay={Math.min(i * 80, 240)}>
            <article className="project-card" onPointerMove={spotlight}>
            <div className="project-top">
              <span className="project-folder">
                <FolderIcon size={38} />
              </span>
              <ProjectLinks project={p} compact />
            </div>
            <h3 className="project-title">{p.title}</h3>
            <p className="project-desc">{p.desc}</p>
            <Tags tags={p.tags} />
            </article>
          </Reveal>
        ))}
      </ul>
    </section>
  );
}
