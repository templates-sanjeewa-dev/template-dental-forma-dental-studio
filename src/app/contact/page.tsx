import type { Metadata } from "next";
import { PracticePage, PracticeBreadcrumb, PracticeLabel, PracticePhoto, PracticeLink, PracticeClosing } from "@/components/pages/PracticeEditorial";
import { PatientIcon, PatientFaqs } from "@/components/patients/PatientEditorial";
import { VisitHelp } from "@/components/visit/VisitEditorial";
import { contactFaqs } from "@/data/visit-information";
import { homePhotos } from "@/data/home-content";
import { site } from "@/config/site";
import { routes } from "@/data/routes";
import { phoneHref, emailHref, directionsHref } from "@/lib/contact";

export const metadata:Metadata={title:"Contact & location",description:"Find practice contact information, opening hours, directions and practical information for planning a dental visit."};

export default function ContactPage(){
  const contact=site.contact;
  const phone=phoneHref(contact.phone);
  const email=emailHref(contact.email);
  const directions=directionsHref(contact.address,contact.directionsUrl);
  return <PracticePage className="vt-page vt-contact">
    <section className="practice-hero"><div className="shell"><PracticeBreadcrumb title="Contact & location"/><div className="vt-hero-grid"><div><PracticeLabel>Visit us</PracticeLabel><h1>Good care starts with a <em>conversation.</em></h1><p className="practice-lead">Find the details you need to prepare for a visit, ask a practical question or explore your appointment options.</p><div className="vt-actions">{phone&&<a href={phone} className="fh-button">Call {contact.phone}</a>}<PracticeLink href={routes.book} button={!phone}>Plan your visit</PracticeLink><PracticeLink href="#practice-details">Practice details</PracticeLink></div></div><PracticePhoto photo={homePhotos.studio} className="vt-contact-photo" priority/></div></div></section>
    <section className="practice-section practice-white" id="practice-details"><div className="shell"><div className="practice-heading"><div><PracticeLabel>01 / Get in touch</PracticeLabel><h2>Find the practical details.</h2></div><p>Confirm your appointment, opening hours and arrival information before traveling.</p></div><div className="vt-details-grid">
      <article className="vt-detail-card"><span className="vt-icon"><PatientIcon name="user"/></span><h3>Contact the practice</h3>{phone?<a className="vt-contact-value" href={phone}>{contact.phone}</a>:<p>Telephone information is not available.</p>}{email&&<a className="vt-email" href={email}>{contact.email}</a>}{email&&<p>For general inquiries only. Do not email medical, insurance or payment information.</p>}<PracticeLink href={routes.book}>Appointment options</PracticeLink></article>
      <article className="vt-detail-card"><span className="vt-icon"><PatientIcon name="pin"/></span><h3>Find the location</h3>{contact.address?<address>{contact.address}</address>:<p>Location information is not available.</p>}{directions&&<a className="practice-text-link" href={directions}>Open directions <span aria-hidden="true">↗</span></a>}<p>Confirm the location and arrival instructions before your visit.</p></article>
      <article className="vt-detail-card"><span className="vt-icon"><PatientIcon name="calendar"/></span><h3>Opening hours</h3>{contact.hours.length>0?<dl className="vt-hours">{contact.hours.map((row,i)=><div key={row.day+"-"+i}><dt>{row.day}</dt><dd>{row.hours}</dd></div>)}</dl>:<p>Opening hours are not available.</p>}{contact.hoursNote&&<p>{contact.hoursNote}</p>}<p>Holiday hours and appointment availability may differ.</p></article>
    </div></div></section>
    <section className="practice-section practice-sage"><div className="shell vt-arrival-grid"><div><PracticeLabel>02 / Getting here</PracticeLabel><h2>Plan a comfortable arrival.</h2><p>Ask about access and travel arrangements so you can arrive prepared.</p><div className="vt-arrival-list"><article><h3>Parking & transportation</h3><p>{contact.parking??"Confirm parking and transport options with the practice before traveling."}</p></article><article><h3>Accessibility</h3><p>{contact.accessibility??"Ask about step-free access, assistance and communication accommodations before your visit."}</p></article><article><h3>Arrival information</h3><p>{contact.arrivalNote??"Confirm your appointment time, arrival instructions and any documents you need to bring."}</p></article></div><PracticeLink href={routes.newPatients}>First visit guide</PracticeLink></div><div className="vt-location-art"><div className="vt-location-symbol"><PatientIcon name="pin"/></div><PracticeLabel>Location & directions</PracticeLabel><h3>{contact.address?site.name:"Make your arrival easier."}</h3>{contact.address&&<address>{contact.address}</address>}{directions?<a href={directions} className="fh-button">Open map & directions <span aria-hidden="true">↗</span></a>:<p>Confirm the address before planning your journey.</p>}<p className="vt-map-note">Map services open only when you choose to visit them.</p></div></div></section>
    <section className="practice-section practice-white"><div className="shell"><div className="vt-help vt-contact-urgent"><div><h3>Dental pain or an injury?</h3><p>For urgent dental concerns, contact a dental professional directly. Do not use routine booking for an emergency.</p></div><PracticeLink href={routes.emergency}>Emergency care guidance</PracticeLink></div><VisitHelp/></div></section>
    <PatientFaqs items={contactFaqs} title="Before you get in touch."/>
    <PracticeClosing title="Find your next step." description="Explore appointment options and prepare for a conversation about your dental health." secondary={{label:"New patient information",href:routes.newPatients}}/>
  </PracticePage>;
}
