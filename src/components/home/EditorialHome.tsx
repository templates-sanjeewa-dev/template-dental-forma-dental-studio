import Image from "next/image";
import Link from "next/link";
import { routes, treatmentHref } from "@/data/routes";
import { homePhotos, carePrinciples, treatmentDetails } from "@/data/home-content";
import { featuredTreatments } from "@/data/practice";
import { firstVisitSteps, financingTopics, patientFaqs } from "@/data/patient-resources";
import BookingPreview from "./BookingPreview";

type PhotoData = { image: string; alt: string };

function Arrow({ diagonal = false }: { diagonal?: boolean }) {
  return <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">{diagonal ? <path d="M6 18 18 6M6 6h12v12"/> : <path d="M3 12h17m-6-6 6 6-6 6"/>}</svg>;
}
function Icon({ kind }: { kind: "heart" | "calendar" | "shield" | "wallet" | "file" }) {
  const paths = {
    heart: <path d="M20.8 8.5c0 4-8.8 9.4-8.8 9.4S3.2 12.5 3.2 8.5a4.5 4.5 0 0 1 8.8-1 4.5 4.5 0 0 1 8.8 1Z"/>,
    calendar: <><rect x="3.5" y="5.5" width="17" height="15" rx="2"/><path d="M8 3v5m8-5v5M4 10h16m-12 5 2 2 4-4"/></>,
    shield: <><path d="M12 3 4 6v6c0 5 8 9 8 9s8-4 8-9V6l-8-3Z"/><path d="m8 12 3 3 5-6"/></>,
    wallet: <><rect x="3" y="6" width="18" height="13" rx="2"/><path d="M3 9V6l14-3v3m4 5h-6v4h6"/></>,
    file: <><path d="M6 3h8l4 4v14H6zM14 3v5h4M9 12h6m-6 4h6"/></>,
  };
  return <svg aria-hidden="true" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">{paths[kind]}</svg>;
}
function Photo({ photo, className = "", sizes = "(max-width: 760px) 100vw, 50vw", priority = false }: { photo: PhotoData; className?: string; sizes?: string; priority?: boolean }) {
  return <div className={`fh-photo ${className}`}><Image src={photo.image} alt={photo.alt} fill sizes={sizes} preload={priority} /></div>;
}
function Label({ children }: { children: React.ReactNode }) {
  return <p className="fh-label"><span aria-hidden="true"/>{children}</p>;
}
function LinkButton({ href, children, light = false }: { href: string; children: React.ReactNode; light?: boolean }) {
  return <Link href={href} className={`fh-button ${light ? "fh-button-light" : ""}`}>{children}<Arrow diagonal /></Link>;
}
function TextLink({ href, children }: { href: string; children: React.ReactNode }) {
  return <Link className="fh-text-link" href={href}>{children}<Arrow /></Link>;
}

export function Hero() {
  return <section className="fh-hero" aria-labelledby="hero-title">
    <div className="shell fh-hero-grid">
      <div className="fh-hero-copy">
        <Label>General &amp; cosmetic dentistry</Label>
        <h1 id="hero-title">Good dentistry.<br/>Better <em>experiences.</em></h1>
        <p className="fh-hero-description">Personalized dental care in a space designed around you. Because taking care of your smile should feel good.</p>
        <div className="fh-actions"><LinkButton href={routes.book}>Book your appointment</LinkButton><TextLink href={routes.treatments}>Explore our treatments</TextLink></div>
        <div className="fh-hero-note"><span className="fh-note-icon"><Icon kind="heart"/></span><div><strong>Care that feels personal.</strong><p>Comfort, clarity and confidence at every step.</p></div></div>
      </div>
      <figure className="fh-hero-art">
        <div className="fh-shape fh-shape-top" aria-hidden="true"/><div className="fh-shape fh-shape-bottom" aria-hidden="true"/>
        <Photo photo={homePhotos.hero} className="fh-hero-photo" sizes="(max-width: 760px) 90vw, 48vw" priority/>
        <svg className="fh-hero-mark" aria-hidden="true" viewBox="0 0 120 120" fill="none"><path d="M12 44a48 48 0 0 1 96 0v9H12z" fill="#DFE8DE"/><path d="M12 65h96a48 48 0 0 1-96 0Z" fill="#193C32"/><path d="M35 76q25 27 50 0" stroke="#F8F7F3" strokeWidth="3" strokeLinecap="round"/></svg>
      </figure>
    </div>
    <div className="shell"><div className="fh-trust">
      {([{icon:"heart",title:"Comfort-first care",description:"A gentle, personal approach"},{icon:"calendar",title:"Simple appointments",description:"A clear path to your first visit"},{icon:"shield",title:"Clear treatment options",description:"Understand your care before deciding"}] as const).map(item=><div className="fh-trust-item" key={item.title}><Icon kind={item.icon}/><div><strong>{item.title}</strong><p>{item.description}</p></div></div>)}
    </div></div>
  </section>;
}

export function Treatments() {
  return <section id="treatments" className="fh-section fh-white" aria-labelledby="treatments-title">
    <div className="shell">
      <div className="fh-section-head"><div><Label>01 / Our treatments</Label><h2 id="treatments-title">Care for every kind of smile.</h2></div><div><p>From everyday dental health to restoring your confidence, discover care built around your individual needs.</p><TextLink href={routes.treatments}>Explore all treatments</TextLink></div></div>
      <div className="fh-treatment-grid">
        {featuredTreatments.map((item,i)=><article id={item.id} className="fh-treatment" key={item.id}>
          <Link className="fh-treatment-photo-link" href={treatmentHref[item.id]} aria-label={`Learn about ${item.name.toLowerCase()}`}><Photo photo={treatmentDetails[item.id].photo} className="fh-treatment-photo" sizes="(max-width: 760px) 90vw, 48vw"/><span className="fh-photo-arrow"><Arrow diagonal/></span></Link>
          <div className="fh-treatment-body"><span className="fh-number">0{i+1}</span><h3>{item.name}</h3><p>{item.description}</p><ul>{treatmentDetails[item.id].services.map(s=><li key={s}>{s}</li>)}</ul><TextLink href={treatmentHref[item.id]}>Explore treatment</TextLink></div>
        </article>)}
      </div>
      <p className="fh-small fh-treatment-disclaimer">Treatment suitability depends on an individual dental assessment.</p>
    </div>
  </section>;
}

export function Approach() {
  return <section className="fh-section fh-dark" id="approach" aria-labelledby="approach-title">
    <div className="shell">
      <div className="fh-approach-grid"><div className="fh-approach-copy"><Label>02 / The Forma difference</Label><h2 id="approach-title">Designed<br/>around <em>you.</em></h2><p>We believe great care begins with listening, understanding and making you feel at ease. Your questions matter, and your care should make sense to you.</p><TextLink href={routes.about}>Discover our approach</TextLink></div><figure className="fh-approach-art"><Photo photo={homePhotos.experience} className="fh-approach-photo"/></figure></div>
      <div className="fh-principles" id="difference">{carePrinciples.map(item=><div key={item.number}><span>{item.number}</span><h3>{item.title}</h3><p>{item.text}</p></div>)}</div>
    </div>
  </section>;
}

export function Team() {
  return <section className="fh-section fh-team-section" id="team" aria-labelledby="team-title"><div className="shell fh-team-editorial">
    <div className="fh-team-visual"><Photo photo={homePhotos.team} className="fh-team-feature" sizes="(max-width: 760px) 90vw, 54vw"/><span className="fh-team-decoration" aria-hidden="true"/></div>
    <div className="fh-team-intro"><Label>03 / The people behind the care</Label><h2 id="team-title">Good care begins with a conversation.</h2><p>Behind every smile is a person with their own needs, goals and concerns. A thoughtful dental team makes room for all of them.</p><div className="fh-team-roles"><div><h3>General &amp; preventive care</h3><p>Support for everyday dental health.</p></div><div><h3>Cosmetic &amp; restorative care</h3><p>Care focused on confidence, comfort and function.</p></div></div><TextLink href={routes.team}>Meet our team</TextLink></div>
  </div></section>;
}

export function PatientGuide() {
  const resources = [{id:"first-visit",icon:"calendar",title:"Your first appointment",description:"Know what to expect before you arrive.",topics:firstVisitSteps.map(x=>({title:x.title,description:x.description}))},{id:"insurance",icon:"wallet",title:"Insurance & financing",description:"Understand payment and coverage options.",topics:financingTopics},{id:"patient-info",icon:"file",title:"Patient information",description:"Prepare questions and make informed choices.",topics:[{title:"Plan ahead",description:"Ask your chosen practice what information to bring. Discuss any accessibility, comfort or communication needs before your visit."},{title:"Your information",description:"Bring any requested records securely to your chosen practice. Keep personal and medical information private."}]}] as const;
  return <section className="fh-section fh-sage" id="new-patients" aria-labelledby="patient-title"><div className="shell fh-patient-grid">
    <div className="fh-patient-intro"><Label>04 / Your first visit</Label><h2 id="patient-title">Your first visit, made simpler.</h2><p>Everything you need to feel prepared, comfortable and confident before your first appointment.</p><LinkButton href={routes.newPatients}>Plan your first visit</LinkButton></div>
    <div className="fh-resources">{resources.map(resource=><details key={resource.id} id={resource.id} className="fh-resource"><summary><span className="fh-resource-icon"><Icon kind={resource.icon}/></span><span className="fh-resource-text"><strong>{resource.title}</strong><span>{resource.description}</span></span><span className="fh-plus" aria-hidden="true"/></summary><div className="fh-resource-content">{resource.topics.map(topic=><div key={topic.title}><h3>{topic.title}</h3><p>{topic.description}</p></div>)}</div></details>)}</div>
  </div></section>;
}

export function Studio() {
  return <section className="fh-section" id="studio" aria-labelledby="studio-title"><div className="shell">
    <div className="fh-section-head"><div><Label>05 / The studio</Label><h2 id="studio-title">A space to feel at ease.</h2></div><div><p>A calmer environment, thoughtful details and modern dental care. A different way to imagine a visit to the dentist.</p></div></div>
    <figure className="fh-studio-gallery"><Photo photo={homePhotos.welcome} className="fh-studio-main" sizes="(max-width: 760px) 95vw, 75vw"/><div className="fh-studio-side"><Photo photo={homePhotos.studio} className="fh-studio-detail" sizes="(max-width: 760px) 45vw, 25vw"/><Photo photo={homePhotos.studioDetail} className="fh-studio-detail" sizes="(max-width: 760px) 45vw, 25vw"/></div></figure><div className="fh-studio-note"><span>01 / A calmer environment</span><span>02 / Modern treatment spaces</span><span>03 / Thoughtful details</span></div>
  </div></section>;
}

export function Stories() {
  return <section className="fh-section fh-white fh-stories" aria-labelledby="stories-title"><div className="shell fh-stories-grid">
    <div className="fh-story-symbol" aria-hidden="true"><svg viewBox="0 0 160 160" fill="none"><path d="M12 65a68 68 0 0 1 136 0v8H12Z" fill="#DFE8DE"/><path d="M12 87h136a68 68 0 0 1-136 0Z" fill="#193C32"/><path d="M48 101q32 32 64 0" stroke="#F8F7F3" strokeWidth="4" strokeLinecap="round"/></svg></div>
    <div className="fh-story-copy"><Label>06 / The patient experience</Label><h2 id="stories-title">More confidence.<br/><em>Less uncertainty.</em></h2><p>Good dental care is about more than treatment. It is about knowing your options, feeling heard and having the time to make decisions that are right for you.</p><TextLink href={routes.newPatients}>Prepare for your visit</TextLink></div>
  </div></section>;
}

export function Questions() {
  return <section className="fh-section" id="faq" aria-labelledby="faq-title"><div className="shell fh-faq-grid">
    <div><Label>07 / Common questions</Label><h2 id="faq-title">Good questions. Clear answers.</h2><p>Helpful information for making informed decisions about your dental care.</p><TextLink href={routes.book}>Explore the appointment process</TextLink></div>
    <div className="fh-faq-list">{patientFaqs.map(([question,answer])=><details className="fh-faq-item" key={question}><summary>{question}<span className="fh-plus" aria-hidden="true"/></summary><p>{answer}</p></details>)}</div>
  </div></section>;
}

export function Appointment() {
  return <section className="fh-appointment fh-dark" id="visit" aria-labelledby="appointment-title"><div className="shell fh-appointment-grid">
    <div className="fh-appointment-copy"><Label>Your smile. Your journey.</Label><h2 id="appointment-title">Something to<br/><em>smile about.</em></h2><p>A better dental experience begins with a conversation.</p><LinkButton href="#booking-preview" light>Plan your visit</LinkButton><Photo photo={homePhotos.closing} className="fh-closing-photo" sizes="(max-width: 760px) 90vw, 46vw"/></div>
    <BookingPreview/>
  </div></section>;
}
