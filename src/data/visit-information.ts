import type { PatientQuestion } from "./patient-guides";

export const contactFaqs:readonly PatientQuestion[]=[
  {question:"Do I need an appointment before visiting?",answer:"Confirm the visit with the practice before traveling. Availability and walk-in arrangements vary."},
  {question:"How do I change or cancel a visit?",answer:"Contact the practice directly or use its approved scheduling service. Ask about the cancellation policy."},
  {question:"What if I need help accessing the building?",answer:"Discuss step-free access, parking, communication or other accommodation needs with the practice before your visit."},
  {question:"Can I send medical records by email?",answer:"Ask the practice for its approved secure records-transfer process. Do not send sensitive information to an ordinary contact address."},
];
export const urgentConcerns=[
  {title:"Severe or persistent tooth pain",description:"Contact a dentist promptly for assessment, particularly if pain interferes with normal activities."},
  {title:"A broken or knocked-out tooth",description:"Seek dental help immediately for a knocked-out permanent tooth; contact a dentist promptly for other dental injuries."},
  {title:"Swelling or possible infection",description:"Contact a dentist urgently for swelling, suspected infection or dental pain with fever. Severe or rapidly spreading swelling needs emergency medical assessment."},
  {title:"A damaged filling or crown",description:"Contact a dentist for advice, especially if the damage causes pain, sharp edges or difficulty eating."},
  {title:"Pain or bleeding after treatment",description:"Contact your treating clinician promptly for unexpected pain or bleeding. Bleeding that will not stop requires emergency medical care."},
] as const;
export const emergencyFaqs:readonly PatientQuestion[]=[
  {question:"What if a permanent tooth is knocked out?",answer:"Seek dental care immediately. Hold the tooth by the crown, not the root, and keep it moist in milk or an appropriate tooth-preservation solution if it cannot be safely reinserted. Do not reinsert a baby tooth."},
  {question:"What if I have tooth pain and swelling?",answer:"Contact a dentist urgently. If swelling is severe or spreading rapidly, or you have difficulty breathing or swallowing, seek emergency medical care now."},
  {question:"Can I use routine online booking for urgent care?",answer:"No. Call a dental professional directly for urgent advice and appointment availability. Do not rely on an online request or wait for a reply if you need emergency medical care."},
  {question:"What if the dental office is closed?",answer:"Follow confirmed after-hours instructions if available, or contact another local urgent dental provider. For a medical emergency, call emergency services or go to an emergency department."},
  {question:"Will I receive treatment on the same day?",answer:"Availability and the appropriate treatment depend on the provider and clinical assessment. Confirm directly; same-day care is not guaranteed."},
];
export const emergencyReferences=[
  {label:"American Dental Association — Dental emergencies",url:"https://www.mouthhealthy.org/all-topics-a-z/dental-emergencies/"},
  {label:"MedlinePlus — Recognizing medical emergencies",url:"https://medlineplus.gov/ency/article/001927.htm"},
  {label:"NHS — Dental abscess (clinical information)",url:"https://www.nhs.uk/conditions/dental-abscess/"},
] as const;
