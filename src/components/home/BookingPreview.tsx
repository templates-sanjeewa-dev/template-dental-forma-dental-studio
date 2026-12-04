"use client";

import { useState } from "react";

const options = ["New patient visit", "Routine dental care", "Cosmetic consultation", "Restorative consultation"] as const;

export default function BookingPreview() {
  const [reason, setReason] = useState<string>(options[0]);
  const [review, setReview] = useState(false);
  return <div id="booking-preview" className="fh-booking" aria-labelledby="booking-heading">
    <div className="fh-booking-top"><span>APPOINTMENT PREVIEW</span><span className="fh-demo-label">Demo only</span></div>
    <h3 id="booking-heading">{review ? "Your visit preference." : "What brings you in?"}</h3>
    {review ? <div className="fh-booking-review">
      <p aria-live="polite"><strong>{reason}</strong><br/>In a live practice, the next step would be choosing an available time. This preview does not check availability or send a request.</p>
      <button type="button" className="fh-booking-button" onClick={()=>setReview(false)}>Change selection <span aria-hidden="true">↗</span></button>
    </div> : <form onSubmit={event=>{event.preventDefault();setReview(true);}}>
      <fieldset><legend className="fh-visually-hidden">Select the purpose of a visit</legend>{options.map(option=><label className="fh-booking-option" key={option}><input type="radio" name="visit-type" value={option} checked={reason===option} onChange={()=>setReason(option)}/><span>{option}</span></label>)}</fieldset>
      <button className="fh-booking-button" type="submit">Continue to preview <span aria-hidden="true">↗</span></button>
    </form>}
    <p className="fh-booking-note">No personal information, payment or real booking.</p>
  </div>;
}
