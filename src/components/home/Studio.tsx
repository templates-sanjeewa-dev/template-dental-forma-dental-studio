import EditorialPhoto from "@/components/ui/EditorialPhoto";
import { homePhotos } from "@/data/home-content";

export default function Studio() {
  return (
    <section id="studio" className="studio-section editorial-section" aria-labelledby="studio-title">
      <div className="shell">
        <div className="editorial-heading">
          <div><p className="eyebrow section-kicker">05 / INSIDE THE STUDIO</p><h2 id="studio-title" className="editorial-title">A space to<em>feel at ease.</em></h2></div>
          <p>A visual concept for a calm, contemporary dental environment, with an emphasis on privacy, clear conversations and patient comfort.</p>
        </div>
        <div className="studio-collage">
          <figure className="studio-main"><EditorialPhoto photo={homePhotos.studio} sizes="(max-width: 780px) 90vw, 65vw" className="studio-main-photo" /><figcaption>01 / Treatment environment</figcaption></figure>
          <figure className="studio-secondary"><EditorialPhoto photo={homePhotos.studioDetail} sizes="(max-width: 780px) 90vw, 28vw" className="studio-secondary-photo" /><figcaption>02 / Considered details</figcaption></figure>
        </div>
        <p className="studio-disclosure">Illustrative interiors only. Actual facilities and equipment will vary by practice.</p>
      </div>
    </section>
  );
}
