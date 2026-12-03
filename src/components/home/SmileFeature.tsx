import Arrow from "@/components/ui/Arrow";
import EditorialPhoto from "@/components/ui/EditorialPhoto";
import { homePhotos } from "@/data/home-content";

export default function SmileFeature() {
  return (
    <section className="shell editorial-section smile-section" aria-labelledby="smile-title">
      <div className="smile-panel">
        <figure><EditorialPhoto photo={homePhotos.smile} sizes="(max-width: 780px) 90vw, 46vw" className="smile-photo" /><figcaption>Illustrative portrait, not a treatment outcome.</figcaption></figure>
        <div className="smile-copy">
          <p className="eyebrow section-kicker">06 / COSMETIC DENTISTRY</p>
          <h2 id="smile-title" className="editorial-title">Your smile.<em>On your terms.</em></h2>
          <p>Every smile is different. A cosmetic consultation can help you explore your goals, understand suitable options and decide what feels right for you.</p>
          <div className="smile-services"><span>Whitening</span><span>Veneers</span><span>Clear aligners</span></div>
          <a href="#cosmetic" className="button button-outline">Explore cosmetic care <Arrow /></a>
          <p className="smile-note">No treatment result is implied. A clinician must assess suitability before recommending care.</p>
        </div>
      </div>
    </section>
  );
}
