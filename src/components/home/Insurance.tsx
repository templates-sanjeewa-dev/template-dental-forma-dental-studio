import Arrow from "@/components/ui/Arrow";
import { financingTopics } from "@/data/patient-resources";

export default function Insurance() {
  return (
    <section id="insurance" className="shell editorial-section insurance-section" aria-labelledby="insurance-title">
      <div className="insurance-panel">
        <div className="insurance-intro">
          <p className="eyebrow section-kicker">08 / INSURANCE & PAYMENT</p>
          <h2 id="insurance-title" className="editorial-title">Clarity before<em>you commit.</em></h2>
          <p>Understanding your options is an important part of feeling confident about care. Start with an informed conversation about coverage and costs.</p>
          <a href="#faq" className="editorial-link">Explore common questions <Arrow /></a>
        </div>
        <div className="insurance-topics">
          {financingTopics.map((item) => <article key={item.title}><h3>{item.title}</h3><p>{item.description}</p></article>)}
          <p className="insurance-disclosure">Illustrative information only. No insurer affiliation, financing offer or specific coverage is represented by Forma.</p>
        </div>
      </div>
    </section>
  );
}
