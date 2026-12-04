"use client";

import { useRef, useState } from "react";
import { visitChecklist } from "@/data/patient-guides";

export default function VisitChecklist(){
  const [checked,setChecked]=useState<readonly number[]>([]);
  const tasks=useRef<HTMLFieldSetElement>(null);
  function reset(){
    setChecked([]);
    // Move focus before Reset becomes disabled.
    tasks.current?.querySelector("input")?.focus();
  }
  return <div className="pt-checklist">
    <div className="pt-checklist-head"><h3>Your visit checklist</h3><p aria-live="polite">{checked.length} of {visitChecklist.length} ready</p></div>
    <progress max={visitChecklist.length} value={checked.length} aria-label="Visit preparation progress"/>
    <fieldset ref={tasks}><legend className="fh-visually-hidden">Appointment preparation tasks</legend>{visitChecklist.map((item,i)=><label key={item} className="pt-check-item"><input type="checkbox" checked={checked.includes(i)} onChange={event=>{const selected=event.target.checked;setChecked(previous=>selected?[...previous,i]:previous.filter(value=>value!==i));}}/><span>{item}</span></label>)}</fieldset>
    <div className="pt-checklist-bottom"><p>Only task completion is tracked on this page. No personal details are entered or sent.</p><button type="button" onClick={reset} disabled={checked.length===0}>Reset</button></div>
  </div>;
}
