import Image from "next/image";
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
  return <a href={href} className={`fh-button ${light ? "fh-button-light" : ""}`}>{children}<Arrow diagonal /></a>;
}
function TextLink({ href, children }: { href: string; children: React.ReactNode }) {
  return <a className="fh-text-link" href={href}>{children}<Arrow /></a>;
}

export function Hero() {
  return <section className="fh-hero" aria-labelledby="hero-title">
    <div className="shell fh-hero-grid">
      <div className="fh-hero-copy">
        <Label>General &amp; cosmetic dentistry</Label>
        <h1 id="hero-title">Good dentistry.<br/><em>Better experiences.</em></h1>
        <p className="fh-hero-description">Personalized dental care in a space designed around you. Because taking care of your smile should feel good.</p>
        <div className="fh-actions"><LinkButton href="#visit">Book your appointment</LinkButton><TextLink href="#treatments">Explore our treatments</TextLink></div>
        <div className="fh-hero-note"><span className="fh-note-icon"><Icon kind="heart"/></span><div><strong>Care that feels personal.</strong><p>Comfort, clarity and confidence at every step.</p></div></div>
      </div>
      <figure className="fh-hero-art">
        <div className="fh-shape fh-shape-top" aria-hidden="true"/><div className="fh-shape fh-shape-bottom" aria-hidden="true"/>
        <Photo photo={homePhotos.smile} className="fh-hero-photo" sizes="(max-width: 760px) 90vw, 48vw" priority/>
        <div className="fh-hero-tag"><span>Made for</span><strong>real smiles.</strong><span className="fh-tag-mark" aria-hidden="true">✳</span></div>
        <figcaption>Illustrative portrait · Not a treatment result</figcaption>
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
      <div className="fh-section-head"><div><Label>01 / Our treatments</Label><h2 id="treatments-title">Care for every<br/><em>kind of smile.</em></h2></div><div><p>From everyday dental health to restoring your confidence, discover care built around your individual needs.</p><TextLink href="#new-patients">Find the right care for you</TextLink></div></div>
      <div className="fh-treatment-grid">
        {featuredTreatments.map((item,i)=><article id={item.id} className="fh-treatment" key={item.id}>
          <a className="fh-treatment-photo-link" href="#visit" aria-label={`Explore an appointment for ${item.name.toLowerCase()}`}><Photo photo={treatmentDetails[item.id].photo} className="fh-treatment-photo" sizes="(max-width: 680px) 90vw, (max-width: 1000px) 45vw, 30vw"/><span className="fh-photo-arrow"><Arrow diagonal/></span></a>
          <div className="fh-treatment-body"><span className="fh-number">0{i+1}</span><h3>{item.name}</h3><p>{item.description}</p><ul>{treatmentDetails[item.id].services.map(s=><li key={s}>{s}</li>)}</ul><TextLink href="#visit">Explore a visit</TextLink></div>
        </article>)}
      </div>
      <p className="fh-small fh-treatment-disclaimer">Treatment suitability depends on an individual dental assessment.</p>
    </div>
  </section>;
}

export function Approach() {
  return <section className="fh-section fh-dark" id="approach" aria-labelledby="approach-title">
    <div className="shell">
      <div className="fh-approach-grid"><div className="fh-approach-copy"><Label>02 / The Forma difference</Label><h2 id="approach-title">More than<br/>just <em>dentistry.</em></h2><p>We believe great care begins with listening, understanding and making you feel at ease. Your questions matter, and your care should make sense to you.</p><TextLink href="#new-patients">Discover the patient experience</TextLink></div><figure className="fh-approach-art"><Photo photo={homePhotos.experience} className="fh-approach-photo"/><figcaption>Illustrative consultation photography</figcaption></figure></div>
      <div className="fh-principles" id="difference">{carePrinciples.map(item=><div key={item.number}><span>{item.number}</span><h3>{item.title}</h3><p>{item.text}</p></div>)}</div>
    </div>
  </section>;
}

export function Team() {
  const roles = [{photo:homePhotos.dentistOne,title:"General & preventive care",description:"A dental partner for routine visits and long-term oral health."},{photo:homePhotos.dentistTwo,title:"Cosmetic & restorative care",description:"A considered approach to your smile, comfort and function."}];
  return <section className="fh-section" id="team" aria-labelledby="team-title"><div className="shell">
    <div className="fh-section-head"><div><Label>03 / The people behind the care</Label><h2 id="team-title">Real people.<br/><em>Thoughtful care.</em></h2></div><div><p>Good dentistry is a relationship. Get to know the people and expertise that would support your smile.</p><p className="fh-small">Illustrative roles and portraits for this fictional practice concept.</p></div></div>
    <div className="fh-team-grid">{roles.map((role,i)=><article className="fh-team-card" key={role.title}><Photo photo={role.photo} className="fh-team-photo" sizes="(max-width: 680px) 90vw, 42vw"/><div className="fh-team-caption"><span className="fh-number">0{i+1} / Sample role</span><h3>{role.title}</h3><p>{role.description}</p></div></article>)}</div>
  </div></section>;
}

export function PatientGuide() {
  const resources = [{id:"first-visit",icon:"calendar",title:"Your first appointment",description:"Know what to expect before you arrive.",topics:firstVisitSteps.map(x=>({title:x.title,description:x.description}))},{id:"insurance",icon:"wallet",title:"Insurance & financing",description:"Understand payment and coverage options.",topics:financingTopics},{id:"patient-info",icon:"file",title:"Patient information",description:"Prepare questions and make informed choices.",topics:[{title:"Plan ahead",description:"Ask your chosen practice what information to bring. Discuss any accessibility, comfort or communication needs before your visit."},{title:"Your information",description:"This concept does not collect personal or medical information. A real practice should provide a secure patient information process."}]}] as const;
  return <section className="fh-section fh-sage" id="new-patients" aria-labelledby="patient-title"><div className="shell fh-patient-grid">
    <div className="fh-patient-intro"><Label>04 / Your first visit</Label><h2 id="patient-title">New here?<br/><em>You’re in good hands.</em></h2><p>Everything you need to feel prepared, comfortable and confident before your first appointment.</p><LinkButton href="#visit">Plan your first visit</LinkButton></div>
    <div className="fh-resources">{resources.map(resource=><details key={resource.id} id={resource.id} className="fh-resource"><summary><span className="fh-resource-icon"><Icon kind={resource.icon}/></span><span className="fh-resource-text"><strong>{resource.title}</strong><span>{resource.description}</span></span><span className="fh-plus" aria-hidden="true"/></summary><div className="fh-resource-content">{resource.topics.map(topic=><div key={topic.title}><h3>{topic.title}</h3><p>{topic.description}</p></div>)}</div></details>)}</div>
  </div></section>;
}

export function Studio() {
  return <section className="fh-section" id="studio" aria-labelledby="studio-title"><div className="shell">
    <div className="fh-section-head"><div><Label>05 / The studio</Label><h2 id="studio-title">A space to<br/><em>feel at ease.</em></h2></div><div><p>A calmer environment, thoughtful details and modern dental care. A different way to imagine a visit to the dentist.</p></div></div>
    <figure className="fh-studio-gallery"><Photo photo={homePhotos.welcome} className="fh-studio-main" sizes="(max-width: 760px) 95vw, 65vw"/><div className="fh-studio-side"><Photo photo={homePhotos.studio} className="fh-studio-detail" sizes="(max-width: 760px) 45vw, 35vw"/><Photo photo={homePhotos.studioDetail} className="fh-studio-detail" sizes="(max-width: 760px) 45vw, 35vw"/></div><figcaption>Illustrative interiors · Not a physical Forma clinic</figcaption></figure>
  </div></section>;
}

export function Stories() {
  return <section className="fh-section fh-white fh-stories" aria-labelledby="stories-title"><div className="shell fh-stories-grid">
    <div><Label>06 / The patient experience</Label><h2 id="stories-title">Every smile<br/><em>has a story.</em></h2><p>Feeling heard, understanding your choices and being comfortable during your visit are at the heart of this concept.</p></div>
    <div className="fh-story-card"><span className="fh-quote" aria-hidden="true">“</span><h3>A place for real patient voices.</h3><p>In a live practice website, this space is reserved for genuine, consented patient experiences. No reviews or treatment outcomes have been invented for this demonstration.</p><span className="fh-small">Patient story section · Demo</span></div>
  </div></section>;
}

export function Questions() {
  return <section className="fh-section" id="faq" aria-labelledby="faq-title"><div className="shell fh-faq-grid">
    <div><Label>07 / Common questions</Label><h2 id="faq-title">Good questions.<br/><em>Clear answers.</em></h2><p>Helpful information for making informed decisions about your dental care.</p><TextLink href="#visit">Explore the appointment process</TextLink></div>
    <div className="fh-faq-list">{patientFaqs.map(([question,answer])=><details className="fh-faq-item" key={question}><summary>{question}<span className="fh-plus" aria-hidden="true"/></summary><p>{answer}</p></details>)}</div>
  </div></section>;
}

export function Appointment() {
  return <section className="fh-appointment fh-dark" id="visit" aria-labelledby="appointment-title"><div className="shell fh-appointment-grid">
    <div className="fh-appointment-copy"><Label>Let’s get you smiling</Label><h2 id="appointment-title">Your next smile<br/><em>starts here.</em></h2><p>Take the first step toward a healthier, more confident smile. Explore what a simple appointment experience could look like.</p><LinkButton href="#booking-preview" light>Explore booking</LinkButton><p className="fh-small">This is a fictional practice. No real appointments are accepted.</p></div>
    <BookingPreview/>
  </div></section>;
}
