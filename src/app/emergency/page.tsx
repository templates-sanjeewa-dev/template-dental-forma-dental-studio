import type { Metadata } from "next";
import { PracticePage, PracticeBreadcrumb, PracticeLabel } from "@/components/pages/PracticeEditorial";
import { MedicalEmergencyNotice, UrgentContact } from "@/components/visit/VisitEditorial";
import { PatientFaqs } from "@/components/patients/PatientEditorial";
import { urgentConcerns, emergencyFaqs, emergencyReferences } from "@/data/visit-information";

export const metadata:Metadata={title:"Emergency dentistry",description:"Understand when to seek urgent dental care or emergency medical attention, and how to contact a dental professional."};

export default function EmergencyPage(){
  return <PracticePage className="vt-page vt-emergency">
    <section className="practice-hero"><div className="shell"><PracticeBreadcrumb title="Emergency dentistry"/><div className="vt-emergency-intro"><PracticeLabel>Urgent dental care</PracticeLabel><h1>When dental care <em>can’t wait.</em></h1><p className="practice-lead">Dental pain, injury or swelling may need prompt attention. Find the appropriate next step without waiting for a routine appointment.</p></div><MedicalEmergencyNotice/><UrgentContact/></div></section>
    <section className="practice-section practice-white" aria-labelledby="urgent-concerns-title"><div className="shell"><div className="practice-heading"><div><PracticeLabel>Understand your concerns</PracticeLabel><h2 id="urgent-concerns-title">When to contact a dentist urgently.</h2></div><p>These are examples, not a diagnosis or a complete list. A clinician should assess your individual situation.</p></div><div className="vt-concern-grid">{urgentConcerns.map((item,i)=><article key={item.title}><span className="vt-concern-number">0{i+1}</span><div><h3>{item.title}</h3><p>{item.description}</p></div></article>)}</div></div></section>
    <section className="practice-section practice-sage"><div className="shell vt-arrival-grid"><div><PracticeLabel>While arranging help</PracticeLabel><h2>Take the next step safely.</h2><p>Contact a dental professional promptly. If symptoms are severe or worsening, seek urgent medical advice rather than relying on information from a website.</p></div><div className="vt-arrival-list"><article><h3>Explain what happened</h3><p>Tell the clinician when symptoms started, whether there was an injury, and if you have swelling, fever or bleeding.</p></article><article><h3>Follow professional guidance</h3><p>Ask what to do before arrival. Do not attempt to drain an infection, repair a tooth or place aspirin against the gums.</p></article><article><h3>Confirm where to go</h3><p>Ask the provider about availability and location. If the practice cannot help, contact another urgent dental provider; medical emergencies require emergency services.</p></article></div></div></section>
    <PatientFaqs items={emergencyFaqs} title="Urgent care questions."/>
    <section className="practice-section practice-white vt-reading"><div className="shell"><PracticeLabel>Independent patient information</PracticeLabel><h2>Further reading.</h2><p>General education cannot replace individual assessment or emergency care.</p><ul>{emergencyReferences.map(item=><li key={item.url}><a href={item.url}>{item.label} <span aria-hidden="true">↗</span></a></li>)}</ul></div></section>
    <div className="shell vt-emergency-bottom"><p className="vt-bottom-reminder">For urgent dental care, call a local dental provider directly. For a medical emergency, seek immediate emergency medical care.</p></div>
  </PracticePage>;
}
