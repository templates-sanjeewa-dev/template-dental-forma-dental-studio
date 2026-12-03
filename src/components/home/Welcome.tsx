import Arrow from "@/components/ui/Arrow";
import EditorialPhoto from "@/components/ui/EditorialPhoto";
import { homePhotos } from "@/data/home-content";

export default function Welcome() {
  return (
    <section id="approach" className="shell editorial-section welcome-section" aria-labelledby="approach-title">
      <figure className="welcome-visual">
        <EditorialPhoto photo={homePhotos.welcome} sizes="(max-width: 780px) 90vw, 42vw" className="welcome-photo" />
        <figcaption><span>01 / A WARMER WELCOME</span><span>Illustrative clinic photography</span></figcaption>
      </figure>
      <div className="welcome-copy">
        <p className="eyebrow section-kicker">WELCOME TO FORMA</p>
        <h2 id="approach-title" className="editorial-title">A little more human.<em>A lot more thoughtful.</em></h2>
        <p className="editorial-lead">A visit to the dentist should feel like a conversation, not a checklist.</p>
        <p>Forma is a vision for modern dental care: a place where questions are welcome, treatment choices are explained clearly, and your comfort matters as much as your smile.</p>
        <a href="#difference" className="editorial-link">Discover our approach <Arrow /></a>
        <div className="welcome-signoff"><span aria-hidden="true">F.</span><p>Considered dentistry.<br />A personal experience.</p></div>
      </div>
    </section>
  );
}
