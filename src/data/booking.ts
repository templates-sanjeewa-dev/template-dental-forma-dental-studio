import type { PatientQuestion } from "./patient-guides";
import type { PatientType } from "@/lib/patient-services";

export const patientTypes:readonly {id:PatientType;title:string;description:string}[]=[
  {id:"new",title:"I'm a new patient",description:"Explore your first visit and assessment."},
  {id:"existing",title:"I'm an existing patient",description:"Explore your next routine visit or consultation."},
];
export const visitOptions=[
  {id:"routine",title:"Exam & cleaning",description:"Discuss preventive care and routine assessment."},
  {id:"cosmetic",title:"Cosmetic consultation",description:"Explore options for your smile goals."},
  {id:"restorative",title:"Restorative consultation",description:"Discuss comfort, function and damaged or missing teeth."},
  {id:"general",title:"General consultation",description:"Ask questions and explore suitable next steps."},
] as const;
export const bookingFaqs:readonly PatientQuestion[]=[
  {question:"How do I know my appointment is confirmed?",answer:"Follow the scheduling provider's instructions or speak directly with the practice. A visit preference or request alone is not a confirmed appointment."},
  {question:"Can I choose a particular dentist?",answer:"Ask the practice or check its scheduling service for available providers and appointment types."},
  {question:"How do I reschedule or cancel?",answer:"Use the approved scheduling or patient portal service if offered, or contact the practice directly. Check its cancellation policy."},
  {question:"What should I prepare for my first visit?",answer:"Confirm the practice's registration requirements and review the new patient guide. Provide medical information only through an approved process."},
  {question:"What if I need urgent dental care?",answer:"Call a local dental professional directly. For severe swelling, difficulty breathing or swallowing, uncontrolled bleeding or serious facial injuries, seek emergency medical attention."},
];
