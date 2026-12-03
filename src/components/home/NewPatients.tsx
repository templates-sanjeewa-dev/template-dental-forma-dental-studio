import Arrow from "@/components/ui/Arrow";
import { firstVisitSteps } from "@/data/patient-resources";

export default function NewPatients() {
  return (
    <section id="new-patients" className="patient-section editorial-section" aria-labelledby="patient-title">
      <div className="shell patient-grid">
        <div className="patient-intro">
          <p className="eyebrow section-kicker">07 / YOUR FIRST VISIT</p>
          <h2 id="patient-title" className="editorial-title">New here?<em>You&apos;re in good company.</em></h2>
          <p>A first visit should be a chance to feel heard, understand your dental health and explore the next steps at a pace that works for you.</p>
          <a href="#visit" className="button button-primary">Explore the visit experience <Arrow /></a>
        </div>
        <ol className="patient-steps">
          {firstVisitSteps.map((step) => (
            <li key={step.number}>
              <span className="patient-step-number" aria-hidden="true">{step.number}</span>
              <div><h3>{step.title}</h3><p>{step.description}</p></div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
