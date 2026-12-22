import { certifications } from "@/data/portfolio";
import Reveal from "./Reveal";
import SectionTitle from "./SectionTitle";

export default function Certifications() {
  if (certifications.length === 0) return null;
  return (
    <section id="certifications" className="section">
      <SectionTitle>certifications</SectionTitle>
      <ul className="cert-grid">
        {certifications.map((c, i) => (
          <Reveal as="li" key={c.name} delay={Math.min(i * 80, 240)}>
            <article className="cert">
            <div className="cert-badge" aria-hidden="true">
              {c.badge}
            </div>
            <div className="cert-text">
              <p className="cert-meta">
                {c.issuer}
                {c.date ? ` · ${c.date}` : ""}
              </p>
              <h3 className="cert-name">{c.name}</h3>
              {c.credentialId && <p className="cert-id">Credential ID {c.credentialId}</p>}
              {c.url && (
                <a className="cert-link" href={c.url} target="_blank" rel="noopener noreferrer">
                  Verify credential <span aria-hidden="true">↗</span>
                </a>
              )}
            </div>
            </article>
          </Reveal>
        ))}
      </ul>
    </section>
  );
}
