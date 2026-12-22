import { learning } from "@/data/portfolio";
import Reveal from "./Reveal";
import SectionTitle from "./SectionTitle";

export default function Learning() {
  return (
    <section id="education" className="section">
      <SectionTitle>education</SectionTitle>
      <ol className="timeline">
        {learning.map((item, i) => (
          <Reveal as="li" key={item.title} className="timeline-item" delay={Math.min(i * 80, 240)}>
            <p className="timeline-when">{item.when}</p>
            <h3 className="timeline-title">{item.title}</h3>
            <p className="timeline-where">{item.where}</p>
            {item.notes?.map((note) => (
              <p key={note} className="timeline-note">
                {note}
              </p>
            ))}
          </Reveal>
        ))}
      </ol>
    </section>
  );
}
