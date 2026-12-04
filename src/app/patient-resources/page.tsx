import { site } from "@/config/site";
import DemoNotice, { demoNoticeDescription } from "@/components/pages/DemoNotice";
import type { Metadata } from "next";
import { PracticePage, PracticeBreadcrumb, PracticeLabel, PracticeLink, PracticeClosing, SmileMark } from "@/components/pages/PracticeEditorial";
import { PatientResourceCard, PatientFaqs, ServiceAccess, PatientUrgent } from "@/components/patients/PatientEditorial";
import { resourceGuides, resourceFaqs } from "@/data/patient-guides";
import { journalArticles } from "@/data/patient-resources";
import { routes } from "@/data/routes";
import { serviceDestination } from "@/lib/patient-services";

export const metadata:Metadata={title:"Patient resources",description:site.isDemo?demoNoticeDescription:"Find appointment information, patient forms, portal and payment access, practical dental guides and common questions."};

export default function PatientResourcesPage(){
  if (site.isDemo) return <DemoNotice title="Patient resources"/>;
  const portal=serviceDestination("patientPortal");
  return <PracticePage className="pt-page pt-resources">
    <section className="practice-hero"><div className="shell"><PracticeBreadcrumb title="Patient resources"/><div className="pt-hero-grid"><div><PracticeLabel>Here to help</PracticeLabel><h1>Good information. <em>Better decisions.</em></h1><p className="practice-lead">Find practical information for your first visit, ongoing dental care, appointments and everyday questions — all in one place.</p><div className="pt-actions"><PracticeLink href="#patient-services" button>Patient services</PracticeLink><PracticeLink href="#helpful-guides">Explore guides</PracticeLink></div></div><div className="pt-resource-art"><SmileMark/><div><PracticeLabel>Care beyond the chair</PracticeLabel><h2>Support at every step.</h2></div></div></div></div></section>
    <section id="patient-services" className="practice-section practice-white"><div className="shell"><div className="practice-heading"><div><PracticeLabel>01 / Patient services</PracticeLabel><h2>Manage the everyday details.</h2></div><p>Find the appropriate process for appointments, registration, records and payments.</p></div><div className="pt-service-grid"><article className="pt-service-card"><div className="pt-resource-icon"><svg aria-hidden="true" viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" strokeWidth="1.5"><rect x="3" y="5" width="18" height="16" rx="2"/><path d="M7 3v5m10-5v5M3 10h18m-13 5 3 3 5-5"/></svg></div><h3>Appointments</h3><p>Find appointment options and discuss changes with the practice.</p><PracticeLink href={routes.book}>Plan your visit</PracticeLink>{portal&&<a className="practice-text-link" href={portal} rel="noreferrer" referrerPolicy="no-referrer">Access patient portal ↗</a>}</article><ServiceAccess kind="forms"/><ServiceAccess kind="patientPortal"/><ServiceAccess kind="payment"/></div><PatientUrgent/></div></section>
    <section id="helpful-guides" className="practice-section"><div className="shell"><div className="practice-heading"><div><PracticeLabel>02 / Helpful information</PracticeLabel><h2>Find what you need.</h2></div><p>Explore the guides that help you prepare, understand your choices and find the next step.</p></div><div className="pt-resource-grid">{resourceGuides.map(guide=><PatientResourceCard key={guide.href} {...guide}/>)}</div></div></section>
    <section className="practice-section practice-sage"><div className="shell"><div className="practice-heading"><div><PracticeLabel>03 / A little reading</PracticeLabel><h2>Knowledge for your next visit.</h2></div><PracticeLink href={routes.journal}>View all articles</PracticeLink></div><div className="pt-article-grid">{journalArticles.map(article=><article key={article.slug}><PracticeLabel>{article.category}</PracticeLabel><h3>{article.title}</h3><p>{article.excerpt}</p><PracticeLink href={routes.journal+"/"+article.slug}>Read guide<span className="fh-visually-hidden">: {article.title}</span></PracticeLink></article>)}</div></div></section>
    <PatientFaqs items={resourceFaqs}/>
    <PracticeClosing title="Still have a question?" description="Find the right way to prepare for your visit or contact the practice about your individual needs." secondary={{label:"Contact & location",href:routes.contact}}/>
  </PracticePage>;
}
