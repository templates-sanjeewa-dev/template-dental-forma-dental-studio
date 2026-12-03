import EditorialPhoto from "@/components/ui/EditorialPhoto";
import { sampleTeam } from "@/data/home-content";

export default function Team() {
  return (
    <section id="team" className="shell editorial-section team-section" aria-labelledby="team-title">
      <div className="editorial-heading">
        <div><p className="eyebrow section-kicker">04 / THE PEOPLE BEHIND THE CARE</p><h2 id="team-title" className="editorial-title">Expertise with<em>a human touch.</em></h2></div>
        <p>Get a feel for how a practice can introduce its dental team, explain each clinician’s focus, and help patients feel more comfortable before a visit.</p>
      </div>
      <div className="team-editorial-grid">
        {sampleTeam.map((member, index) => (
          <article className="team-profile" key={member.id}>
            <figure>
              <EditorialPhoto photo={member.photo} sizes="(max-width: 620px) 90vw, 43vw" className="team-photo" />
              <figcaption>Illustrative portrait · Sample role {index + 1}</figcaption>
            </figure>
            <div className="team-profile-copy"><p className="eyebrow">{member.role}</p><h3>{member.title}</h3><p>{member.description}</p></div>
          </article>
        ))}
      </div>
      <p className="team-disclosure">These are demonstration roles with stock portraits, not actual Forma clinicians. Names, qualifications and biographies will be supplied and verified by the real practice.</p>
    </section>
  );
}
