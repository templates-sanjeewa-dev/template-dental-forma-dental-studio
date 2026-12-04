import type { Metadata } from "next";
import { PracticePage, PracticeBreadcrumb, PracticeLabel, PracticePhoto, PracticeLink, PracticeClosing, SmileMark } from "@/components/pages/PracticeEditorial";
import { routes } from "@/data/routes";
import { homePhotos } from "@/data/home-content";
import { dentistProfiles, careRoles, teamPath } from "@/data/team";

export const metadata: Metadata = {title:"Our team",description:"Meet the approach and areas of care behind the Forma dental team."};

export default function TeamPage(){
  return <PracticePage className="practice-team">
    <section className="practice-hero"><div className="shell">
      <PracticeBreadcrumb title="Our team"/>
      <div className="practice-team-intro"><PracticeLabel>The people behind the care</PracticeLabel><h1>Good dentistry is a <em>human connection.</em></h1><p className="practice-lead">A dental relationship begins with listening, clear communication and a shared understanding of your goals.</p></div>
      {dentistProfiles.length===0&&<PracticePhoto photo={homePhotos.team} className="practice-team-banner" sizes="(max-width: 760px) 90vw, (max-width: 1440px) 89vw, 1280px" priority/>}
    </div></section>
    {dentistProfiles.length>0&&<section className="practice-section practice-white"><div className="shell"><div className="practice-heading"><div><PracticeLabel>Meet the dentists</PracticeLabel><h2>Get to know your care team.</h2></div></div><div className="practice-provider-grid">{dentistProfiles.map(profile=><article key={profile.slug}>{profile.photo&&<PracticePhoto photo={profile.photo} sizes="(max-width: 760px) 90vw, 40vw"/>}<h3>{profile.name}</h3><p>{profile.role}</p><PracticeLink href={teamPath(profile.slug)}>View profile<span className="fh-visually-hidden">: {profile.name}</span></PracticeLink></article>)}</div></div></section>}
    <section className="practice-section practice-white" aria-labelledby="care-roles-title"><div className="shell">
      <div className="practice-heading"><div><PracticeLabel>Areas of care</PracticeLabel><h2 id="care-roles-title">Different needs. One thoughtful approach.</h2></div><p>Explore how dental care teams support different aspects of your oral health.</p></div>
      <div className="practice-role-grid">{careRoles.map((role,i)=><article className="practice-role-card" key={role.slug}><div className="practice-role-art" aria-hidden="true">{i===0?<SmileMark/>:<svg viewBox="0 0 160 160" fill="none"><circle cx="80" cy="80" r="65" fill="#DFE8DE"/><path d="M15 80a65 65 0 0 0 130 0H15Z" fill="#577D68"/><path d="M48 91q32 30 64 0" stroke="#F8F7F3" strokeWidth="4" strokeLinecap="round"/></svg>}</div><span className="practice-index">0{i+1} / Area of care</span><h3>{role.title}</h3><p>{role.shortDescription}</p><PracticeLink href={teamPath(role.slug)}>Explore this area<span className="fh-visually-hidden">: {role.title}</span></PracticeLink></article>)}</div>
    </div></section>
    <section className="practice-section practice-sage"><div className="shell practice-split"><div><PracticeLabel>Working together</PracticeLabel><h2>Come as you are. Ask what you need.</h2><p>There is no perfect question and no reason to feel embarrassed about your dental concerns. A helpful care conversation makes space for your preferences and questions.</p><ul className="practice-check-list"><li>Talk about comfort and dental anxiety.</li><li>Ask for clear explanations of treatment options.</li><li>Discuss your priorities, costs and next steps.</li></ul><PracticeLink href={routes.about}>Discover our approach</PracticeLink></div><PracticePhoto photo={homePhotos.experience} className="practice-round-photo"/></div></section>
    <PracticeClosing title="Meet care on your terms." description="Learn what a first dental visit can involve and find the next step that suits you." secondary={{label:"What to expect",href:routes.newPatients}}/>
  </PracticePage>;
}
