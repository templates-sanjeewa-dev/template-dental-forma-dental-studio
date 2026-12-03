import Arrow from "@/components/ui/Arrow";
import EditorialPhoto from "@/components/ui/EditorialPhoto";
import { homePhotos } from "@/data/home-content";

export default function SmileFeature() {
  return (
    <section className="shell contemporary-section" aria-labelledby="smile-title">
      <div className="smile-panel">
        <div className="smile-copy">
          <p className="section-pill">Cosmetic dentistry</p>
          <h2 id="smile-title" className="editorial-title">Your smile, your choice.</h2>
          <p>Explore whitening, veneers and clear aligners with a clinician who can explain your options and their limitations.</p>
          <a href="#cosmetic" className="button button-primary">Explore cosmetic care <Arrow /></a>
        </div>
        <figure><EditorialPhoto photo={homePhotos.smile} sizes="(max-width: 780px) 85vw, 40vw" className="smile-photo"/><figcaption>Illustrative portrait, not a treatment result.</figcaption></figure>
      </div>
    </section>
  );
}
