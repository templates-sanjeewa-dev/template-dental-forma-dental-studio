import Arrow from "@/components/ui/Arrow";
import { patientFaqs } from "@/data/patient-resources";

export default function PatientFaq() {
  return (
    <section id="faq" className="shell contemporary-section" aria-labelledby="faq-title">
      <div className="content-panel faq-panel">
        <div className="faq-intro">
          <p className="section-pill">Frequently asked questions</p>
          <h2 id="faq-title" className="editorial-title">A few things to know.</h2>
          <p>Answers to common questions about appointments, treatments and payment.</p>
          <a href="#new-patients" className="editorial-link">New patient information <Arrow /></a>
          <div className="faq-help">
            <h3>Planning your first visit?</h3>
            <p>See how a visit can begin with a conversation.</p>
            <a href="#visit" className="button button-outline">Explore an appointment <Arrow /></a>
          </div>
        </div>
        <div className="patient-faq-list">
          {patientFaqs.map(([question, answer]) => (
            <details key={question} className="patient-faq">
              <summary><span>{question}</span><span className="disclosure-plus" aria-hidden="true">+</span></summary>
              <p>{answer}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
