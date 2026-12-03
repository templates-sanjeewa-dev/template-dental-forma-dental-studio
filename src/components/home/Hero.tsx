import Image from "next/image";
import Arrow from "@/components/ui/Arrow";
import { featuredTreatments, practice } from "@/data/practice";

export default function Hero() {
  return (
    <section className="hero shell" aria-labelledby="hero-title">
      <div className="hero-heading">
        <div className="hero-copy">
          <p className="hero-eyebrow">General &amp; cosmetic dentistry</p>
          <h1 id="hero-title">Dental care that feels <em>different.</em></h1>
        </div>
        <div className="hero-intro">
          <p>Personalized dentistry in a calm, welcoming environment. Time to talk, understand your options and feel comfortable with your care.</p>
          <a href="#visit" className="button button-primary">Book a visit <Arrow /></a>
          <a href="#treatments" className="hero-text-link">Explore treatments <Arrow direction="down" /></a>
        </div>
      </div>
      <figure className="hero-figure">
        <div className="hero-photo">
          <Image src={practice.hero.image} alt={practice.hero.alt} fill sizes="(max-width: 600px) 92vw, (max-width: 1440px) 90vw, 1288px" preload className="hero-image" />
        </div>
        <figcaption><span>A space designed around patient comfort.</span><span>Illustrative clinic photography</span></figcaption>
      </figure>
      <nav className="hero-care-links" aria-label="Explore types of dental care">
        {featuredTreatments.map((item) => <a href={`#${item.id}`} key={item.id}><span>{item.name}</span><Arrow direction="right" /></a>)}
      </nav>
    </section>
  );
}
