import type { Metadata } from "next";
import { PracticePage, PracticeBreadcrumb, PracticeLabel, PracticePhoto, PracticeLink, PracticeClosing, SmileMark } from "@/components/pages/PracticeEditorial";
import { PatientFaqs, PatientResourceCard, ServiceAccess, PatientUrgent } from "@/components/patients/PatientEditorial";
import VisitChecklist from "@/components/patients/VisitChecklist";
import { firstVisitFaqs, visitJourney } from "@/data/patient-guides";
import { routes } from "@/data/routes";
import { homePhotos } from "@/data/home-content";

export const metadata:Metadata={title:"New patients",description:"Prepare for your first dental visit, understand what to expect and explore patient forms, costs and appointment information."};

export default function NewPatientsPage(){
  return <PracticePage className="pt-page pt-new">
    <section className="practice-hero"><div className="shell"><PracticeBreadcrumb title="New patients"/><div className="pt-hero-grid"><div><PracticeLabel>Welcome to Forma</PracticeLabel><h1>A little easier, <em>from the first visit.</em></h1><p className="practice-lead">New to dental care or returning after a while? Start with practical information, prepare your questions and take the next step at your own pace.</p><div className="pt-actions"><PracticeLink href={routes.book} button>Book a visit</PracticeLink><PracticeLink href="#prepare">Prepare for your visit</PracticeLink></div></div><div className="pt-hero-art"><PracticePhoto photo={homePhotos.general} className="pt-hero-photo" priority/><SmileMark className="pt-hero-mark"/></div></div></div></section>
    <section className="practice-section practice-white" id="prepare"><div className="shell pt-prep-grid"><div><PracticeLabel>01 / Before you arrive</PracticeLabel><h2>Come prepared. Feel more at ease.</h2><p>Ask the practice what is needed for your first appointment. Use this simple checklist to organize the essentials before you leave home.</p><div className="pt-mini-links"><PatientResourceCard title="Insurance & financing" description="Understand coverage and costs." href={routes.insurance} icon="wallet"/><PatientResourceCard title="Contact & location" description="Confirm travel and arrival details." href={routes.contact} icon="pin"/></div></div><VisitChecklist/></div></section>
    <section className="practice-section practice-dark"><div className="shell"><div className="practice-heading"><div><PracticeLabel>02 / Your visit</PracticeLabel><h2>Know what to expect.</h2></div><p>The exact appointment depends on your needs and the type of care arranged. Here is a typical starting point.</p></div><ol className="pt-journey">{visitJourney.map((item,i)=><li key={item.title}><span>0{i+1}</span><h3>{item.title}</h3><p>{item.description}</p></li>)}</ol></div></section>
    <section className="practice-section practice-sage"><div className="shell practice-split"><PracticePhoto photo={homePhotos.experience} className="practice-round-photo"/><div><PracticeLabel>03 / Comfort and communication</PracticeLabel><h2>There is room for every question.</h2><p>Tell your dental team if you are nervous, have experienced discomfort before or need help communicating. Ask what accommodations and comfort options are available.</p><PracticeLink href={routes.studio}>Explore the studio</PracticeLink><div className="pt-inline-links"><PracticeLink href={routes.about}>Our approach to care</PracticeLink></div></div></div></section>
    <section className="practice-section"><div className="shell pt-prep-grid"><div><PracticeLabel>04 / Patient paperwork</PracticeLabel><h2>Get the practical details sorted.</h2><p>Ask about registration, medical history, insurance and any records needed before your visit. Share sensitive information only through an approved practice process.</p></div><ServiceAccess kind="forms"/></div></section>
    <PatientFaqs items={firstVisitFaqs}/>
    <div className="shell"><PatientUrgent/></div><PracticeClosing title="Ready for your first step?" description="Explore appointment options and prepare for a conversation about your dental health." secondary={{label:"Patient resources",href:routes.resources}}/>
  </PracticePage>;
}
