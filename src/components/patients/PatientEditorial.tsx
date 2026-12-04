import type { ReactNode } from "react";
import Link from "next/link";
import { site } from "@/config/site";
import { routes } from "@/data/routes";
import type { PatientQuestion } from "@/data/patient-guides";
import { PracticeLabel, PracticeLink } from "@/components/pages/PracticeEditorial";

type PatientIconName="calendar"|"wallet"|"heart"|"book"|"access"|"pin"|"file"|"user"|"card"|"arrow";
export function PatientIcon({name}:{name:PatientIconName}){
  const paths:Record<PatientIconName,ReactNode>={
    calendar:<><rect x="3" y="5" width="18" height="16" rx="2"/><path d="M7 3v4m10-4v4M3 10h18m-13 5 3 3 5-5"/></>,
    wallet:<><rect x="3" y="6" width="18" height="14" rx="2"/><path d="m3 7 14-4v3m4 5h-6v4h6"/></>,
    heart:<path d="M12 20 4.5 12.5a5 5 0 0 1 7.5-6.5 5 5 0 0 1 7.5 6.5Z"/>,
    book:<><path d="M12 6C9 3 5 3 3 4v15c3-1 6-1 9 2 3-3 6-3 9-2V4c-3-1-6-1-9 2v15"/></>,
    access:<><circle cx="12" cy="4" r="2"/><path d="M4 9h16m-8-2v7m0 0-5 7m5-7 5 7"/></>,
    pin:<><path d="M20 10c0 5-8 11-8 11S4 15 4 10a8 8 0 1 1 16 0Z"/><circle cx="12" cy="10" r="2.5"/></>,
    file:<><path d="M6 3h8l4 4v14H6zM14 3v5h4M9 12h6m-6 4h6"/></>,
    user:<><circle cx="12" cy="8" r="4"/><path d="M4 21v-2a8 8 0 0 1 16 0v2"/></>,
    card:<><rect x="3" y="5" width="18" height="14" rx="2"/><path d="M3 10h18M7 15h4"/></>,
    arrow:<path d="M6 18 18 6M6 6h12v12"/>,
  };
  return <svg aria-hidden="true" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">{paths[name]}</svg>;
}
export function PatientFaqs({items,title="Good questions. Clear answers."}:{items:readonly PatientQuestion[];title?:string}){
  return <section className="practice-section pt-faq-section" id="questions" aria-labelledby="pt-faq-title"><div className="shell pt-faq-grid"><div><PracticeLabel>Frequently asked questions</PracticeLabel><h2 id="pt-faq-title">{title}</h2><p>For individual advice or practice-specific information, contact your dental team directly.</p><PracticeLink href={routes.contact}>Contact & location</PracticeLink></div><div className="pt-faq-list">{items.map(item=><details key={item.question}><summary>{item.question}<span className="pt-plus" aria-hidden="true"/></summary><p>{item.answer}</p></details>)}</div></div></section>;
}
export function PatientResourceCard({title,description,href,icon}:{title:string;description:string;href:string;icon:PatientIconName}){
  return <Link className="pt-resource-card" href={href}><span className="pt-resource-icon"><PatientIcon name={icon}/></span><span><strong>{title}</strong><span>{description}</span></span><PatientIcon name="arrow"/></Link>;
}
// A configured service is still subject to client privacy/vendor approval.
// Do not forward identifiers, query parameters or patient information from this site.
export function approvedServiceUrl(value:string|null|undefined):string|null{
  if(!value)return null;
  try{const url=new URL(value);return url.protocol==="https:"&&!url.username&&!url.password?url.href:null;}catch{return null;}
}
export function ServiceAccess({kind}:{kind:"forms"|"patientPortal"|"payment"}){
  const details={
    forms:{title:"Patient forms",description:"Complete requested registration through the practice's approved process.",icon:"file",label:"Open patient forms"},
    patientPortal:{title:"Patient portal",description:"Access appointments or records through your practice's approved patient service.",icon:"user",label:"Open patient portal"},
    payment:{title:"Pay a bill",description:"Use the confirmed payment method for your dental account.",icon:"card",label:"Open payment service"},
  } as const;
  const item=details[kind];
  const href=approvedServiceUrl(site.integrations[kind]);
  return <article className="pt-service-card"><span className="pt-resource-icon"><PatientIcon name={item.icon}/></span><h3>{item.title}</h3><p>{item.description}</p>{href?<a className="practice-text-link" href={href}>{item.label}<PatientIcon name="arrow"/></a>:<><p className="pt-service-note">Contact the practice for access instructions.</p><PracticeLink href={routes.contact}>Contact information</PracticeLink></>}</article>;
}
export function PatientUrgent(){
  return <aside className="pt-urgent"><div><h3>Need urgent dental care?</h3><p>Contact a local dentist directly for urgent dental concerns. Do not use routine booking for emergencies.</p></div><PracticeLink href={routes.emergency}>Emergency care guidance</PracticeLink></aside>;
}
