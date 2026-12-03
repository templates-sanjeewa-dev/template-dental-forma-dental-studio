import EditorialPhoto from "@/components/ui/EditorialPhoto";
import Arrow from "@/components/ui/Arrow";
import { sampleTeam } from "@/data/home-content";

export default function Team() {
  return (
    <section id="team" className="shell contemporary-section" aria-labelledby="team-title">
      <div className="content-panel team-panel">
        <div className="editorial-heading">
          <div><p className="section-pill">Our team</p><h2 id="team-title" className="editorial-title">Meet the people behind your care.</h2></div>
          <p>A good dental experience starts with feeling comfortable with the people caring for you.</p>
        </div>
        <div className="team-grid">
          {sampleTeam.map((member) => (
            <article className="team-profile" key={member.id}>
              <figure>
                <EditorialPhoto photo={member.photo} sizes="(max-width: 620px) 85vw, 28vw" className="team-photo" />
                <figcaption>Illustrative portrait</figcaption>
              </figure>
              <div className="team-profile-copy"><h3>{member.role}</h3><p>{member.description}</p></div>
            </article>
          ))}
          <div className="team-invitation">
            <span className="team-invitation-mark" aria-hidden="true">f.</span>
            <h3>Find the right care for you.</h3>
            <p>Start with a conversation about your needs, concerns and next steps.</p>
            <a href="#new-patients" className="button button-primary">Plan your first visit <Arrow /></a>
          </div>
        </div>
        <p className="team-disclosure">Sample roles with illustrative stock portraits, not actual Forma clinicians. Real profiles and credentials must be verified by the practice.</p>
      </div>
    </section>
  );
}
