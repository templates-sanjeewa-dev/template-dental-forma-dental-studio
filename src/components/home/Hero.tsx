import Image from "next/image";
import Arrow from "@/components/ui/Arrow";
import { practice } from "@/data/practice";

function CalendarIcon() {
  return (
    <svg width="23" height="23" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <rect x="3.5" y="5.5" width="17" height="15" rx="2.5" stroke="currentColor" strokeWidth="1.6"/>
      <path d="M7.5 3.5v4m9-4v4m-13 3h17m-12 5h4" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round"/>
    </svg>
  );
}

export default function Hero() {
  return (
    <section className="hero shell" aria-labelledby="hero-title">
      <div className="hero-panel">
        <div className="hero-copy">
          <p className="hero-eyebrow"><span aria-hidden="true" /> General &amp; cosmetic dentistry</p>
          <h1 id="hero-title">A healthier smile starts with <span>Forma.</span></h1>
          <p className="hero-description">Modern dental care with a gentle, personal approach. Feel comfortable, ask questions and find the right care for you.</p>
          <a className="hero-treatment-link" href="#treatments">Explore our treatments <Arrow direction="right" /></a>
        </div>
        <figure className="hero-figure">
          <div className="hero-photo">
            <Image src={practice.hero.image} alt={practice.hero.alt} fill sizes="(max-width: 760px) 90vw, (max-width: 1440px) 46vw, 660px" preload className="hero-image" />
          </div>
          <figcaption>Illustrative portrait · Not a treatment result</figcaption>
        </figure>
        <div className="hero-tiles">
          <a href="#new-patients" className="hero-tile hero-patient-tile">
            <div className="hero-tile-top"><span className="hero-tile-icon"><CalendarIcon /></span><Arrow /></div>
            <div><h2>First time here?</h2><p>What to expect at your visit</p></div>
          </a>
          <a href="#visit" className="hero-tile hero-book-tile">
            <div className="hero-tile-top"><span className="hero-tile-icon"><Arrow /></span></div>
            <div><h2>Book an appointment</h2><p>Explore the booking experience</p></div>
          </a>
        </div>
      </div>
      <div className="hero-support"><span>Preventive care</span><span aria-hidden="true" className="support-dot"/><span>Personalized treatment</span><span aria-hidden="true" className="support-dot"/><span>Patient comfort</span></div>
    </section>
  );
}
