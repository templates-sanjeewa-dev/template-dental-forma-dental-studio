import Arrow from "@/components/ui/Arrow";
import Insurance from "@/components/home/Insurance";
import { firstVisitSteps } from "@/data/patient-resources";

export default function NewPatients() {
  return (
    <section id="new-patients" className="shell contemporary-section" aria-labelledby="patient-title">
      <div className="content-panel patient-panel">
        <div className="editorial-heading">
          <div>
            <p className="section-pill">For new patients</p>
            <h2 id="patient-title" className="editorial-title">Your first visit, made simple.</h2>
          </div>
          <p>Know what to expect before you arrive, what to ask during your visit and how to understand your options.</p>
        </div>
        <div className="patient-grid">
          <div className="patient-journey">
            <h3 className="resource-subtitle">What to expect</h3>
            <ol className="patient-steps">
              {firstVisitSteps.map((step) => (
                <li key={step.number}>
                  <span className="patient-step-number" aria-hidden="true">{step.number}</span>
                  <div><h4>{step.title}</h4><p>{step.description}</p></div>
                </li>
              ))}
            </ol>
            <a href="#visit" className="button button-primary">Explore a first visit <Arrow /></a>
          </div>
          <Insurance />
        </div>
      </div>
    </section>
  );
}
