import { hero, heroStack, heroSub, site } from "@/data/portfolio";
import PixelCat from "./PixelCat";
import Rich from "./Rich";
import { MailIcon } from "./Icons";

export default function Hero() {
  return (
    <section id="home" className="hero">
      <div className="hero-visual">
        <PixelCat />
      </div>

      <div className="hero-text">
        <p className="badge">
          <span className="pulse" aria-hidden="true" />
          {site.badge}
        </p>
        <h1 className="hero-title">
          {hero.hi} <span className="name">{hero.name}</span>
          <span className="caret" aria-hidden="true">|</span> {hero.here}
        </h1>
        <p className="hero-sub">
          <Rich text={heroSub} />
        </p>
        <div className="hero-buttons">
          <a className="btn btn-primary" href="#contact">
            <MailIcon size={18} />
            {hero.primary}
          </a>
          <a className="btn btn-ghost" href={site.resume} target="_blank" rel="noopener noreferrer">
            {hero.resume} <span aria-hidden="true">↗</span>
          </a>
        </div>
      </div>

      <div className="marquee" aria-label="Technologies I use">
        <div className="marquee-track">
          {[0, 1].map((copy) => (
            <ul key={copy} className="marquee-list" aria-hidden={copy === 1 ? true : undefined}>
              {heroStack.map((item) => (
                <li key={item}>
                  <span className="marquee-item">{item}</span>
                  <span className="marquee-star" aria-hidden="true">✦</span>
                </li>
              ))}
            </ul>
          ))}
        </div>
      </div>
    </section>
  );
}
