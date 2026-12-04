import type { Metadata } from "next";
import { PracticePage, PracticeBreadcrumb, PracticeLabel, PracticeLink } from "@/components/pages/PracticeEditorial";
import { PatientFaqs, PatientResourceCard, PatientUrgent, ServiceAccess } from "@/components/patients/PatientEditorial";
import BookingJourney from "@/components/booking/BookingJourney";
import HostedBooking from "@/components/booking/HostedBooking";
import { site } from "@/config/site";
import { phoneHref } from "@/lib/contact";
import { bookingFaqs } from "@/data/booking";
import { routes } from "@/data/routes";

export const metadata:Metadata={title:"Appointments",description:"Explore appointment options, prepare for your dental visit and access approved patient services."};

export default function BookPage(){
  const phone=phoneHref(site.contact.phone);
  return <PracticePage className="bk-page pt-page">
    <section className="practice-hero"><div className="shell"><PracticeBreadcrumb title="Appointments"/><div className="bk-hero-grid"><div className="bk-intro"><PracticeLabel>Your smile. Your journey.</PracticeLabel><h1>Good things start with a <em>visit.</em></h1><p className="practice-lead">Whether it is your first appointment or your next step in care, find the right way to get started.</p><div className="bk-intro-links"><PracticeLink href={routes.newPatients}>First visit information</PracticeLink>{phone?<a className="practice-text-link" href={phone}>Call {site.contact.phone}</a>:<PracticeLink href={routes.contact}>Contact information</PracticeLink>}</div><aside className="bk-urgent-inline"><strong>Need urgent dental care?</strong><p>Contact a local dentist directly for urgent concerns. Do not use routine booking for emergencies.</p><PracticeLink href={routes.emergency}>Emergency care guidance</PracticeLink></aside></div>{site.isDemo?<BookingJourney/>:<HostedBooking/>}</div></div></section>
    <section className="practice-section practice-white"><div className="shell"><div className="practice-heading"><div><PracticeLabel>Prepare for your visit</PracticeLabel><h2>A little preparation goes a long way.</h2></div><p>Find practical information before you arrange your appointment.</p></div><div className="bk-guide-grid"><PatientResourceCard title="New patients" description="What to expect and what to bring." href={routes.newPatients} icon="calendar"/><PatientResourceCard title="Insurance & financing" description="Questions about benefits and costs." href={routes.insurance} icon="wallet"/><PatientResourceCard title="Contact & location" description="Hours, directions and arrival details." href={routes.contact} icon="pin"/></div></div></section>
    <section className="practice-section practice-sage"><div className="shell"><div className="practice-heading"><div><PracticeLabel>For your ongoing care</PracticeLabel><h2>Patient services, in one place.</h2></div><p>Find the approved process for registration, records and payments.</p></div><div className="bk-service-grid"><ServiceAccess kind="forms"/><ServiceAccess kind="patientPortal"/><ServiceAccess kind="payment"/></div></div></section>
    <PatientFaqs items={bookingFaqs} title="Before your appointment."/>
    <div className="shell bk-bottom"><PatientUrgent/></div>
  </PracticePage>;
}
