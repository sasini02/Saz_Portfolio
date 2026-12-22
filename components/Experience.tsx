"use client";

import { useRef, useState, type KeyboardEvent } from "react";
import { experience } from "@/data/portfolio";
import Reveal from "./Reveal";
import SectionTitle from "./SectionTitle";
import Tags from "./Tags";

export default function Experience() {
  const [index, setIndex] = useState(0);
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);
  const job = experience[index];

  if (experience.length === 0) return null;

  const onKeyDown = (e: KeyboardEvent<HTMLDivElement>) => {
    const keys = ["ArrowDown", "ArrowRight", "ArrowUp", "ArrowLeft"];
    if (!keys.includes(e.key)) return;
    e.preventDefault();
    const step = e.key === "ArrowDown" || e.key === "ArrowRight" ? 1 : -1;
    const next = (index + step + experience.length) % experience.length;
    setIndex(next);
    tabs.current[next]?.focus();
  };

  return (
    <section id="experience" className="section">
      <SectionTitle>experience</SectionTitle>
      <Reveal className="exp">
        <div className="exp-tabs" role="tablist" aria-label="Experience" onKeyDown={onKeyDown}>
          {experience.map((e, i) => (
            <button
              key={e.tab}
              ref={(el) => {
                tabs.current[i] = el;
              }}
              type="button"
              role="tab"
              id={`exp-tab-${i}`}
              aria-selected={i === index}
              aria-controls={`exp-panel-${i}`}
              tabIndex={i === index ? 0 : -1}
              className={i === index ? "exp-tab active" : "exp-tab"}
              onClick={() => setIndex(i)}
            >
              {e.tab}
            </button>
          ))}
        </div>

        <div key={index} className="exp-panel fade-in" role="tabpanel" id={`exp-panel-${index}`} aria-labelledby={`exp-tab-${index}`}>
          <h3 className="exp-role">
            {job.role} <span>@ {job.company}</span>
          </h3>
          <p className="exp-date">{job.date}</p>
          <ul className="exp-points">
            {job.points.map((p) => (
              <li key={p}>{p}</li>
            ))}
          </ul>
          <Tags tags={job.tags} />
        </div>
      </Reveal>
    </section>
  );
}
