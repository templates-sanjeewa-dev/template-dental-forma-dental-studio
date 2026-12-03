import Arrow from "@/components/ui/Arrow";
import ServiceIllustration from "@/components/ui/ServiceIllustration";
import { featuredTreatments } from "@/data/practice";
import { treatmentDetails } from "@/data/home-content";

export default function Treatments() {
  return (
    <section id="treatments" className="shell contemporary-section" aria-labelledby="treatments-title">
      <div className="content-panel treatment-panel">
        <div className="editorial-heading">
          <div><p className="section-pill">Our services</p><h2 id="treatments-title" className="editorial-title">Care for every smile.</h2></div>
          <p>From everyday preventive care to restoring or enhancing your smile, explore the treatments that may be right for you.</p>
        </div>
        <div className="treatment-gallery">
          {featuredTreatments.map((item) => (
            <article id={item.id} className="treatment-feature" key={item.id}>
              <div className={`service-art service-art-${item.id}`}><ServiceIllustration kind={item.id}/></div>
              <div className="treatment-content">
                <h3>{item.name}</h3><p>{item.description}</p>
                <ul>{treatmentDetails[item.id].services.map((service) => <li key={service}><svg width="15" height="15" viewBox="0 0 16 16" fill="none" aria-hidden="true"><rect x="2" y="2" width="12" height="12" rx="3" stroke="currentColor"/><path d="m5 8 2 2 4-4" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round"/></svg>{service}</li>)}</ul>
                <a href="#visit" className="service-cta" aria-label={`Explore a visit for ${item.name.toLowerCase()}`}>Explore a visit <span><Arrow /></span></a>
              </div>
            </article>
          ))}
        </div>
        <p className="treatment-note">Treatment suitability depends on an individual dental assessment.</p>
      </div>
    </section>
  );
}
