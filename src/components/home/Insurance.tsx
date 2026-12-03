import Arrow from "@/components/ui/Arrow";
import { financingTopics } from "@/data/patient-resources";

export default function Insurance() {
  return (
    <section id="insurance" className="insurance-panel" aria-labelledby="insurance-title">
      <p className="insurance-label"><svg width="19" height="19" viewBox="0 0 24 24" fill="none" aria-hidden="true"><rect x="3" y="5" width="18" height="14" rx="3" stroke="currentColor" strokeWidth="1.6"/><path d="M3 10h18m-13 5h4" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round"/></svg> Insurance &amp; payment</p>
      <h3 id="insurance-title" className="resource-subtitle">Understand your costs.</h3>
      <p className="insurance-intro">Ask about coverage, estimates and payment options before agreeing to care.</p>
      <div className="insurance-topics">
        {financingTopics.map((item) => <article key={item.title}><h4>{item.title}</h4><p>{item.description}</p></article>)}
      </div>
      <a href="#faq" className="editorial-link">Common payment questions <Arrow /></a>
      <p className="insurance-disclosure">Sample information only. No insurer partnerships, financing offers or coverage guarantees.</p>
    </section>
  );
}
