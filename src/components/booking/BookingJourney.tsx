"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { patientTypes, visitOptions } from "@/data/booking";
import type { PatientType } from "@/lib/patient-services";
import { routes } from "@/data/routes";

type Step=1|2|3;
export default function BookingJourney(){
  const [step,setStep]=useState<Step>(1);
  const [patient,setPatient]=useState<PatientType|null>(null);
  const [reason,setReason]=useState<(typeof visitOptions)[number]["id"]|null>(null);
  const heading=useRef<HTMLHeadingElement>(null);
  const hasInteracted=useRef(false);
  useEffect(()=>{if(hasInteracted.current)heading.current?.focus();},[step]);
  function move(next:Step){hasInteracted.current=true;setStep(next);}
  const selectedPatient=patientTypes.find(item=>item.id===patient);
  const selectedReason=visitOptions.find(item=>item.id===reason);
  return <section className="bk-journey" aria-labelledby="booking-step-title">
    <div className="bk-journey-top"><span>VISIT PLANNER</span><span>Step {step} of 3</span></div>
    <ol className="bk-progress" aria-label="Visit planning progress">{["Patient type","Visit type","Review"].map((label,i)=><li key={label} aria-current={step===i+1?"step":undefined} className={step>=i+1?"bk-progress-active":""}><span aria-hidden="true">{i+1}</span>{label}</li>)}</ol>
    <h2 id="booking-step-title" ref={heading} tabIndex={-1}>{step===1?"Is this your first visit?":step===2?"What would you like to discuss?":"Your visit preferences."}</h2>
    <div className="bk-step-content" key={step}>
    {step===1&&<fieldset className="bk-options"><legend className="fh-visually-hidden">Choose patient type</legend>{patientTypes.map(item=><label className="bk-option" key={item.id}><input type="radio" name="patient-type" checked={patient===item.id} onChange={()=>setPatient(item.id)}/><span><strong>{item.title}</strong><span>{item.description}</span></span></label>)}</fieldset>}
    {step===2&&<fieldset className="bk-options"><legend className="fh-visually-hidden">Choose visit type</legend>{visitOptions.map(item=><label className="bk-option" key={item.id}><input type="radio" name="visit-type" checked={reason===item.id} onChange={()=>setReason(item.id)}/><span><strong>{item.title}</strong><span>{item.description}</span></span></label>)}</fieldset>}
    {step===3&&<div className="bk-review"><dl><div><dt>Patient type</dt><dd>{selectedPatient?.title}</dd></div><div><dt>Visit type</dt><dd>{selectedReason?.title}</dd></div></dl><p className="bk-status">No appointment has been requested or confirmed. Live scheduling is not available on this website.</p><Link href={routes.newPatients} className="practice-text-link">Prepare for a visit ↗</Link></div>}
    </div>
    {step<3&&<p className="bk-step-hint">Choose one option to continue.</p>}
    <div className="bk-controls">{step>1&&<button className="bk-back" type="button" onClick={()=>move(step===3?2:1)}>Back</button>}{step<3?<button type="button" className="fh-button bk-next" disabled={step===1?!patient:!reason} onClick={()=>move(step===1?2:3)}>{step===1?"Continue":"Review preferences"}<span aria-hidden="true">→</span></button>:<button type="button" className="fh-button bk-next" onClick={()=>{setPatient(null);setReason(null);move(1);}}>Start over <span aria-hidden="true">↗</span></button>}</div>
    <p className="bk-local-note">Selections remain in this page only and are not saved by this website. No personal information or appointment request is sent.</p>
  </section>;
}
