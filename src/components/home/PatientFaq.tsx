import Arrow from "@/components/ui/Arrow";
import { patientFaqs } from "@/data/patient-resources";

export default function PatientFaq() {
  return (
    <section id="faq" className="shell editorial-section faq-section" aria-labelledby="faq-title">
      <div className="faq-intro">
        <p className="eyebrow section-kicker">10 / YOUR QUESTIONS</p>
        <h2 id="faq-title" className="editorial-title">Good to<em>know.</em></h2>
        <p>A few helpful starting points for your next dental conversation.</p>
        <a href="#visit" className="editorial-link">Explore the visit experience <Arrow /></a>
      </div>
      <div className="patient-faq-list">
        {patientFaqs.map(([question, answer]) => (
          <details key={question} className="patient-faq">
            <summary><span>{question}</span><span className="disclosure-plus" aria-hidden="true">+</span></summary>
            <p>{answer}</p>
          </details>
        ))}
      </div>
    </section>
  );
}
