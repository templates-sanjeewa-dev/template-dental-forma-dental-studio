import { site } from "@/config/site";
import { bookingDestination } from "@/lib/patient-services";
import { phoneHref } from "@/lib/contact";
import { patientTypes } from "@/data/booking";
import { PracticeLink } from "@/components/pages/PracticeEditorial";
import { routes } from "@/data/routes";

export default function HostedBooking(){
  const phone=phoneHref(site.contact.phone);
  const mode=site.integrations.bookingMode;
  const hasDestination=patientTypes.some(item=>Boolean(bookingDestination(item.id)));
  return <section className="bk-journey bk-hosted" aria-labelledby="hosted-booking-title">
    <div className="bk-journey-top"><span>APPOINTMENTS</span><span>{hasDestination?"Online service":"Contact the practice"}</span></div>
    <h2 id="hosted-booking-title">{hasDestination?"Choose your patient type.":"Arrange your visit directly."}</h2>
    {hasDestination?<><p className="bk-hosted-intro">Continue to {site.integrations.bookingProvider||"the practice's scheduling service"} for appointment {mode==="request"?"requests":"options"} and instructions.</p><div className="bk-hosted-options">{patientTypes.map(item=>{const destination=bookingDestination(item.id);return <article key={item.id}><h3>{item.title}</h3><p>{item.description}</p>{destination?<a className="fh-button" href={destination} referrerPolicy="no-referrer" rel="noreferrer">{mode==="request"?"Open appointment request":"Open scheduling"} <span aria-hidden="true">↗</span><span className="fh-visually-hidden">: {item.title}</span></a>:<p>Online access for this patient type is not configured. Contact the practice directly.</p>}</article>;})}</div><p className="bk-local-note">You will leave this website. Enter patient information only in the approved service. {mode==="request"?"A request is not a confirmed appointment.":"Follow the provider's confirmation instructions."}</p></>:<p className="bk-hosted-intro">Online scheduling is not currently available. Contact the practice to arrange a visit.</p>}
    <div className="bk-hosted-contact">{phone?<a className="practice-text-link" href={phone}>Call {site.contact.phone}</a>:<PracticeLink href={routes.contact}>Contact information</PracticeLink>}</div>
  </section>;
}
