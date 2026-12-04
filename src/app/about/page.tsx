import type { Metadata } from "next";
import { PracticePage, PracticeBreadcrumb, PracticeLabel, PracticePhoto, PracticeLink, PracticeClosing, SmileMark } from "@/components/pages/PracticeEditorial";
import { routes } from "@/data/routes";
import { homePhotos, carePrinciples } from "@/data/home-content";
import { site } from "@/config/site";

export const metadata: Metadata = {title:"About the practice",description:"Discover "+site.name+"'s approach to thoughtful, patient-centered dental care."};

export default function AboutPage() {
  return <PracticePage className="practice-about">
    <section className="practice-hero"><div className="shell">
      <PracticeBreadcrumb title="About"/>
      <div className="practice-about-hero">
        <div><PracticeLabel>The Forma philosophy</PracticeLabel><h1>Better care begins with <em>understanding.</em></h1><p className="practice-lead">Dentistry should be a conversation, not just a procedure. Your comfort, goals and questions belong at the center of every decision.</p><PracticeLink href={routes.newPatients} button>Discover your first visit</PracticeLink></div>
        <div className="practice-about-art"><PracticePhoto photo={homePhotos.experience} className="practice-about-photo" priority/><SmileMark className="practice-about-mark"/></div>
      </div>
    </div></section>
    <section className="practice-manifesto"><div className="shell practice-manifesto-grid"><PracticeLabel>What matters to us</PracticeLabel><div><h2>A healthier smile starts with being heard.</h2><p>Our philosophy is simple: clear information, thoughtful treatment planning and a respectful experience. Understanding your choices can make dental care feel a little less uncertain.</p></div></div></section>
    <section className="practice-section practice-white" aria-labelledby="principles-title"><div className="shell">
      <div className="practice-heading"><div><PracticeLabel>Our principles</PracticeLabel><h2 id="principles-title">Designed around you.</h2></div><p>Four ideas that guide a more personal approach to dentistry.</p></div>
      <div className="practice-principles">{carePrinciples.map(item=><article key={item.number}><span>{item.number} /</span><h3>{item.title}</h3><p>{item.text}</p></article>)}</div>
    </div></section>
    <section className="practice-section practice-dark"><div className="shell practice-split">
      <PracticePhoto photo={homePhotos.general} className="practice-round-photo"/>
      <div><PracticeLabel>The patient experience</PracticeLabel><h2>Clarity at every step.</h2><p>From discussing your concerns to considering treatment options, you should have the opportunity to ask questions, understand costs and make informed choices.</p><ol className="practice-step-list"><li><span>01</span><div><strong>Start with a conversation</strong><p>Share what matters to you.</p></div></li><li><span>02</span><div><strong>Understand your options</strong><p>Discuss the assessment and possible next steps.</p></div></li><li><span>03</span><div><strong>Make an informed decision</strong><p>Ask about risks, alternatives, costs and follow-up.</p></div></li></ol><PracticeLink href={routes.treatments}>Explore our treatments</PracticeLink></div>
    </div></section>
    <section className="practice-section"><div className="shell"><div className="practice-heading"><div><PracticeLabel>Get to know us</PracticeLabel><h2>More than a dental visit.</h2></div><p>Discover the people, spaces and ideas behind the Forma approach.</p></div><div className="practice-explore-grid"><article><PracticePhoto photo={homePhotos.team} sizes="(max-width: 760px) 90vw, 44vw"/><h3>The people behind the care</h3><PracticeLink href={routes.team}>Explore our team</PracticeLink></article><article><PracticePhoto photo={homePhotos.studio} sizes="(max-width: 760px) 90vw, 44vw"/><h3>A calmer kind of space</h3><PracticeLink href={routes.studio}>Explore the studio</PracticeLink></article></div></div></section>
    <PracticeClosing title="Your first step starts here." description="Find out what to expect and prepare for a conversation about your dental health." secondary={{label:"New patient information",href:routes.newPatients}}/>
  </PracticePage>;
}
