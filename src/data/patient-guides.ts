import { routes } from "./routes";

export type PatientQuestion={question:string;answer:string};
export const visitChecklist=[
  "Confirm your appointment time and location.",
  "Ask which identification and insurance documents to bring.",
  "Prepare an up-to-date medication list and relevant medical history for your clinician.",
  "Ask whether previous dental records or X-rays are needed.",
  "Write down your questions, comfort concerns and accessibility needs.",
] as const;

export const visitJourney=[
  {title:"Before your visit",description:"Confirm your appointment, ask about registration and records, and let the practice know if you need accommodations."},
  {title:"Meet your care team",description:"Discuss your goals, previous dental experiences, medical history and any concerns in a private conversation."},
  {title:"Understand your oral health",description:"Your clinician assesses your teeth and gums and recommends additional examination or imaging if needed."},
  {title:"Make a plan together",description:"Review findings, suitable options, estimated costs and follow-up. You can ask for clarification before making decisions."},
] as const;

export const firstVisitFaqs:readonly PatientQuestion[]=[
  {question:"Do I need to complete forms before arriving?",answer:"Ask your practice whether registration can be completed in advance through its approved patient forms service or at the office."},
  {question:"Should I bring previous X-rays or dental records?",answer:"Ask whether existing records would be helpful and arrange a secure transfer with your previous dental practice if requested."},
  {question:"What if I feel anxious about dental care?",answer:"Tell the team before your visit. Ask about comfort options, breaks and how to signal that you need a pause."},
  {question:"Will I receive treatment at my first appointment?",answer:"That depends on your appointment type, assessment and clinical needs. Ask what is planned before arriving."},
  {question:"How long will my first appointment take?",answer:"Appointment duration varies. Confirm the expected time with the practice when booking."},
  {question:"What if I need urgent care instead?",answer:"Contact a local dental practice directly for urgent dental concerns. Seek emergency medical care for difficulty breathing or swallowing, severe facial swelling or uncontrolled bleeding."},
];

export const insuranceTerms=[
  {title:"In-network care",description:"A dentist or practice may have an agreement with a specific plan. Confirm the exact provider, location and plan with your insurer."},
  {title:"Deductible",description:"An amount you may need to pay before benefits apply to certain covered services."},
  {title:"Copayment & coinsurance",description:"Your share of covered costs may be a fixed amount or a percentage, depending on the plan."},
  {title:"Annual maximum",description:"The limit on benefits a dental plan pays over its defined benefit year, when applicable."},
  {title:"Exclusions & limits",description:"Some services may be excluded, limited by frequency or subject to waiting periods or other conditions."},
  {title:"Estimated benefits",description:"An estimate is not a promise of payment. The insurer determines benefits under your plan and claim details."},
] as const;

export const costQuestions=[
  "What is included in the written estimate?",
  "What are the alternatives and their expected costs?",
  "Which benefits may apply, and what might I pay myself?",
  "Could additional treatment change the estimate?",
  "What payment methods or financing arrangements are available?",
] as const;

export const insuranceFaqs:readonly PatientQuestion[]=[
  {question:"Does accepting my insurance mean the dentist is in network?",answer:"Not necessarily. A practice may work with a plan without being in network. Confirm the exact plan and treating provider with your insurer and practice."},
  {question:"Can I visit without dental insurance?",answer:"Ask about self-pay arrangements and request an estimate for the proposed care before agreeing to treatment."},
  {question:"Will insurance cover cosmetic treatment?",answer:"Elective cosmetic procedures may be excluded. Coverage depends on the plan and the reason for treatment."},
  {question:"Can the practice guarantee my insurance payment?",answer:"No estimate guarantees payment. Final benefits depend on your plan, eligibility and the claim determination."},
  {question:"How should I compare financing options?",answer:"Review the total repayment amount, interest rate, fees, eligibility and repayment schedule. Some deferred-interest promotions may charge interest from the original purchase date if the balance is not cleared under the terms."},
  {question:"What if the treatment plan changes?",answer:"Ask for an updated estimate and discuss how the change may affect your insurance benefits and out-of-pocket costs."},
];

export const resourceGuides=[
  {title:"Your first visit",description:"Prepare for your appointment and know what to expect.",href:routes.newPatients,icon:"calendar"},
  {title:"Insurance & financing",description:"Understand estimates, coverage and payment choices.",href:routes.insurance,icon:"wallet"},
  {title:"Treatment information",description:"Explore general, cosmetic and restorative dental care.",href:routes.treatments,icon:"heart"},
  {title:"Dental journal",description:"Read practical guides and questions to discuss with your dentist.",href:routes.journal,icon:"book"},
  {title:"Comfort & accessibility",description:"Find out what to ask before visiting a dental practice.",href:routes.studio,icon:"access"},
  {title:"Contact & location",description:"Find practice information and contact options.",href:routes.contact,icon:"pin"},
] as const;

export const resourceFaqs:readonly PatientQuestion[]=[
  {question:"How can I change or cancel an appointment?",answer:"Use the practice's approved scheduling service if available, or contact the practice directly. Ask about its cancellation policy."},
  {question:"How can I access my dental records?",answer:"Contact the practice or use its approved patient portal if available. Do not send medical records through ordinary website forms or email without an approved secure process."},
  {question:"Where can I find instructions after treatment?",answer:"Follow the instructions provided by your treating clinician. If you are unsure about aftercare or develop unexpected symptoms, contact the treating practice."},
  {question:"How can I pay a dental bill?",answer:"Use the practice's confirmed payment method or approved payment service. Verify the destination before entering financial information."},
  {question:"Can I use the website to get emergency help?",answer:"No. Contact a local dental professional for urgent dental concerns and emergency medical services for serious symptoms such as difficulty breathing or swallowing."},
];

export const insuranceReferences=[
  {label:"ADA MouthHealthy — Choosing a dental plan",url:"https://www.mouthhealthy.org/dental-care/choosing-the-right-dental-plan-for-you"},
  {label:"Consumer Financial Protection Bureau — Medical credit cards and payment plans",url:"https://www.consumerfinance.gov/ask-cfpb/what-should-i-know-about-medical-credit-cards-and-payment-plans-for-medical-bills-en-1827/"},
] as const;
