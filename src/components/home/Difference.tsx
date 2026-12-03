import EditorialPhoto from "@/components/ui/EditorialPhoto";
import { carePrinciples, homePhotos } from "@/data/home-content";

export default function Difference() {
  return (
    <section id="difference" className="difference-section editorial-section" aria-labelledby="difference-title">
      <div className="shell difference-grid">
        <div className="difference-copy">
          <p className="eyebrow section-kicker">03 / THE FORMA DIFFERENCE</p>
          <h2 id="difference-title" className="editorial-title">Good dentistry begins<em>with listening.</em></h2>
          <p className="difference-intro">The experience matters, not just the treatment. Four principles shape this patient-centered practice concept.</p>
          <div className="principle-list">
            {carePrinciples.map((item) => <article key={item.number}><span aria-hidden="true">{item.number}</span><div><h3>{item.title}</h3><p>{item.text}</p></div></article>)}
          </div>
        </div>
        <figure className="difference-figure">
          <EditorialPhoto photo={homePhotos.experience} sizes="(max-width: 780px) 90vw, 47vw" className="difference-photo" />
          <figcaption><span>CARE / CONVERSATION / COMFORT</span><span>Illustrative photography</span></figcaption>
        </figure>
      </div>
    </section>
  );
}
