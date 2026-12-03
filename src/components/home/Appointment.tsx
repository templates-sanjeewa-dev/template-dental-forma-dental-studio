import Arrow from "@/components/ui/Arrow";

const visitSteps = [
  { title: "Choose your visit", text: "Select a reason for your appointment." },
  { title: "Find a time", text: "Review available times in a real booking system." },
  { title: "Review & confirm", text: "Check the details before sending a request." },
] as const;

export default function Appointment() {
  return (
    <section id="visit" className="shell contemporary-section appointment-section" aria-labelledby="appointment-title">
      <div className="appointment-panel">
        <div className="appointment-copy">
          <p className="section-pill">Appointments</p>
          <h2 id="appointment-title" className="editorial-title">Take the first step toward better dental care.</h2>
          <p>Whether it is your first visit or you have questions about a treatment, start by exploring the appointment process.</p>
          <a className="button appointment-button" href="#appointment-example">View the booking preview <Arrow direction="down" /></a>
        </div>
        <div id="appointment-example" className="appointment-example">
          <div className="appointment-preview-heading">
            <div><p className="eyebrow">How it works</p><h3>Book in three steps.</h3></div>
            <span className="appointment-demo-label">Demo</span>
          </div>
          <ol>
            {visitSteps.map((step, index) => <li key={step.title}><span className="appointment-step-number" aria-hidden="true">{index + 1}</span><div><h4>{step.title}</h4><p>{step.text}</p></div></li>)}
          </ol>
          <p className="appointment-disclaimer">Booking preview only. No real appointments or patient information are accepted.</p>
        </div>
      </div>
    </section>
  );
}
