import EditorialPhoto from "@/components/ui/EditorialPhoto";
import Arrow from "@/components/ui/Arrow";
import { homePhotos } from "@/data/home-content";

export default function Studio() {
  return (
    <section id="studio" className="shell contemporary-section" aria-labelledby="studio-title">
      <div className="content-panel studio-panel">
        <div className="studio-grid">
          <div className="studio-copy">
            <p className="section-pill">Inside the studio</p>
            <h2 id="studio-title" className="editorial-title">A space where you can feel at ease.</h2>
            <p>A contemporary dental environment designed with comfort, privacy and clear communication in mind.</p>
            <ul className="studio-points">
              <li>Welcoming surroundings</li>
              <li>Room for private conversations</li>
              <li>Considered treatment spaces</li>
            </ul>
            <a href="#new-patients" className="editorial-link">What to expect at your visit <Arrow /></a>
          </div>
          <div className="studio-collage">
            <figure className="studio-main"><EditorialPhoto photo={homePhotos.studio} sizes="(max-width: 780px) 85vw, 55vw" className="studio-main-photo"/><figcaption>Treatment space</figcaption></figure>
            <figure><EditorialPhoto photo={homePhotos.welcome} sizes="(max-width: 780px) 42vw, 27vw" className="studio-secondary-photo"/><figcaption>Reception</figcaption></figure>
            <figure><EditorialPhoto photo={homePhotos.studioDetail} sizes="(max-width: 780px) 42vw, 27vw" className="studio-secondary-photo"/><figcaption>Clinic details</figcaption></figure>
          </div>
        </div>
        <p className="studio-disclosure">Illustrative interiors from stock photography; they do not represent an actual Forma facility.</p>
      </div>
    </section>
  );
}
