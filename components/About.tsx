import { about } from "@/data/portfolio";
import Reveal from "./Reveal";
import Rich from "./Rich";
import SectionTitle from "./SectionTitle";

export default function About() {
  return (
    <section id="about" className="section">
      <SectionTitle>about me</SectionTitle>
      <div className="about-grid">
        <Reveal className="about-text">
          {about.paragraphs.map((p, i) => (
            <p key={i}>
              <Rich text={p} />
            </p>
          ))}
          <ul className="tech-list">
            {about.tech.map((t) => (
              <li key={t}>{t}</li>
            ))}
          </ul>
          <p>
            <Rich text={about.outro} />
          </p>
        </Reveal>

        <Reveal className="about-photo" delay={120}>
          <div className="photo-frame">
            {about.photo ? (
              // eslint-disable-next-line @next/next/no-img-element
              <img src={about.photo} alt="Portrait of Sasini Namodya" />
            ) : (
              <div className="photo-placeholder" aria-hidden="true">
                {about.initials}
              </div>
            )}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
