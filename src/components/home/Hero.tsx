import Image from "next/image";
import Arrow from "@/components/ui/Arrow";
import { practice } from "@/data/practice";

export default function Hero() {
  return (
    <section className="hero shell" aria-labelledby="hero-title">
      <div className="hero-grid">
        <div className="hero-copy">
          <div className="hero-eyebrow"><span aria-hidden="true" /> A MORE THOUGHTFUL APPROACH TO DENTISTRY</div>
          <h1 id="hero-title">Exceptional<br className="hero-break" /> dentistry.<em>Naturally confident smiles.</em></h1>
          <p className="hero-description">Modern dental care, personalized to you. Discover a more comfortable, considered approach to your oral health.</p>
          <div className="hero-actions">
            <a href="#visit" className="button button-primary">Book an appointment <Arrow /></a>
            <a href="#treatments" className="button button-outline">Explore treatments <Arrow direction="down" /></a>
          </div>
          <div className="hero-signature"><span className="signature-mark" aria-hidden="true">F</span><span>Thoughtful care.<br/><strong>Beautifully human.</strong></span></div>
        </div>
        <figure className="hero-figure">
          <div className="hero-photo">
            <Image src={practice.hero.image} alt={practice.hero.alt} fill sizes="(max-width: 900px) 92vw, (max-width: 1500px) 49vw, 720px" preload className="hero-image" />
            <div className="hero-photo-shade" aria-hidden="true" />
            <div className="photo-index" aria-hidden="true"><span>FORMA STUDIO</span><span>01 / CARE</span></div>
            <div className="photo-caption"><span>THE FORMA EXPERIENCE</span><p>Designed around you.</p></div>
          </div>
          <figcaption><span>01 — A more personal approach</span><span>Illustrative photography</span></figcaption>
        </figure>
      </div>
    </section>
  );
}
