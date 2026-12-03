import Arrow from "@/components/ui/Arrow";

export default function Appointment() {
  return (
    <section id="visit" className="shell appointment-section" aria-labelledby="appointment-title">
      <div className="appointment-panel">
        <div className="appointment-copy">
          <p className="eyebrow section-kicker">11 / THE NEXT STEP</p>
          <h2 id="appointment-title" className="editorial-title">A healthier smile starts<em>with a conversation.</em></h2>
          <p>Discover what a simple, thoughtful appointment experience could look like.</p>
          <a className="button appointment-button" href="#appointment-example">See how a visit begins <Arrow direction="down" /></a>
        </div>
        <div id="appointment-example" className="appointment-example">
          <p className="eyebrow">APPOINTMENT EXPERIENCE / PREVIEW</p>
          <h3>Your visit, step by step.</h3>
          <ol>
            <li><span aria-hidden="true">01</span>Choose a reason for visiting</li>
            <li><span aria-hidden="true">02</span>Explore appointment preferences</li>
            <li><span aria-hidden="true">03</span>Review your request</li>
          </ol>
          <p className="appointment-disclaimer">This is a preview of a future booking flow, not an appointment system. No real appointments or patient information are accepted.</p>
        </div>
      </div>
    </section>
  );
}
