import { site } from "@/config/site";
import { routes } from "@/data/routes";
import { phoneHref } from "@/lib/contact";
import { PracticeLink } from "@/components/pages/PracticeEditorial";

export function MedicalEmergencyNotice(){
  return <aside className="vt-emergency-notice" aria-labelledby="medical-emergency-title"><span className="vt-warning-icon" aria-hidden="true">!</span><div><h2 id="medical-emergency-title">When to seek emergency medical care</h2><p>Difficulty breathing or swallowing, severe or rapidly spreading swelling of the face or neck, bleeding that will not stop, or serious facial injuries require immediate medical attention. Do not wait for a dental appointment.</p><p><strong>In the United States, call 911 for a medical emergency.</strong> Elsewhere, contact your local emergency services.</p></div></aside>;
}
export function UrgentContact(){
  const contact=site.contact;
  const dedicated=phoneHref(contact.emergencyPhone);
  const general=phoneHref(contact.phone);
  const href=contact.offersUrgentCare?(dedicated??general):null;
  return <section className="vt-urgent-contact" aria-labelledby="urgent-contact-title"><h2 id="urgent-contact-title">Contact a dentist directly.</h2>{href?<><p>Call to discuss urgent symptoms and availability before traveling.</p><a className="fh-button fh-button-light" href={href}>Call {dedicated?contact.emergencyPhone:contact.phone} <span aria-hidden="true">↗</span></a>{contact.afterHours&&<p className="vt-after-hours">{contact.afterHours}</p>}</>:<p>Call your regular dentist or another local urgent dental provider for advice and availability. A routine appointment request is not monitored for emergencies.</p>}<p className="vt-urgent-note">Do not delay emergency medical care while trying to reach a dental office.</p></section>;
}
export function VisitHelp(){
  return <aside className="vt-help"><div><h3>Need to prepare for your visit?</h3><p>Find patient information, appointment guidance and insurance questions.</p></div><PracticeLink href={routes.resources}>Patient resources</PracticeLink></aside>;
}
