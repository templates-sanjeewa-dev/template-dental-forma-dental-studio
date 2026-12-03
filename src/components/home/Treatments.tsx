import Arrow from "@/components/ui/Arrow";
import EditorialPhoto from "@/components/ui/EditorialPhoto";
import { featuredTreatments } from "@/data/practice";
import { treatmentDetails } from "@/data/home-content";

export default function Treatments() {
  return (
    <section id="treatments" className="treatment-section editorial-section" aria-labelledby="treatments-title">
      <div className="shell">
        <div className="editorial-heading">
          <div><p className="eyebrow section-kicker">02 / EXPLORE TREATMENTS</p><h2 id="treatments-title" className="editorial-title">Care for every stage<em>of your smile.</em></h2></div>
          <p>From a routine checkup to a conversation about restoring or enhancing your smile, explore the types of care a modern dental practice can offer.</p>
        </div>
        <div className="treatment-gallery">
          {featuredTreatments.map((item, index) => {
            const detail = treatmentDetails[item.id];
            return (
              <article id={item.id} className="treatment-feature" key={item.id}>
                <figure>
                  <EditorialPhoto photo={detail.photo} sizes="(max-width: 620px) 90vw, (max-width: 980px) 45vw, 30vw" className={`treatment-photo treatment-photo-${item.id}`} />
                  <figcaption className="image-number">0{index + 1} / CARE</figcaption>
                </figure>
                <div className="treatment-content">
                  <h3>{item.name}</h3><p>{item.description}</p>
                  <ul>{detail.services.map((service) => <li key={service}>{service}</li>)}</ul>
                </div>
              </article>
            );
          })}
        </div>
        <div className="treatment-bottom"><p>Treatment suitability depends on an individual dental assessment.</p><a href="#visit" className="editorial-link">Explore your first visit <Arrow /></a></div>
      </div>
    </section>
  );
}
