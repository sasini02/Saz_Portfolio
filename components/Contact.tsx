import { contact, site } from "@/data/portfolio";
import Reveal from "./Reveal";

export default function Contact() {
  return (
    <section id="contact" className="section contact">
      <Reveal as="p" className="contact-label">
        {contact.label}
      </Reveal>
      <Reveal as="h2" className="contact-title" delay={80}>
        {contact.title}
      </Reveal>
      <Reveal as="p" className="contact-text" delay={160}>
        {contact.text}
      </Reveal>
      <Reveal delay={240}>
        <a className="btn btn-primary big" href={`mailto:${site.email}`}>
          {contact.button}
        </a>
      </Reveal>
    </section>
  );
}
