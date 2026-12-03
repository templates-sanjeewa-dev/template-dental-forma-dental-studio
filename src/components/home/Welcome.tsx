import Arrow from "@/components/ui/Arrow";
import Difference from "@/components/home/Difference";

export default function Welcome() {
  return (
    <section id="approach" className="shell contemporary-section" aria-labelledby="approach-title">
      <div className="content-panel about-panel">
        <div className="editorial-heading about-heading">
          <div>
            <p className="section-pill">About Forma</p>
            <h2 id="approach-title" className="editorial-title">A better experience at the dentist.</h2>
            <p className="about-lead">Dental care should be personal, clear and comfortable.</p>
          </div>
          <div className="about-intro">
            <p>From a routine checkup to exploring a new smile, Forma is designed around your needs, questions and priorities.</p>
            <a href="#studio" className="editorial-link">Explore the studio <Arrow /></a>
          </div>
        </div>
        <Difference />
      </div>
    </section>
  );
}
