import { site, type PracticeDetails } from "@/config/site";
import { approvedServiceUrl } from "./service-url";

export type PatientType="new"|"existing";
export type PatientService="booking"|"newPatientBooking"|"existingPatientBooking"|"forms"|"patientPortal"|"payment";

export function serviceDestination(kind:PatientService,practice:PracticeDetails=site):string|null {
  if(practice.isDemo)return null;
  return approvedServiceUrl(practice.integrations[kind],practice.integrations.approvedOrigins);
}
export function bookingDestination(type:PatientType,practice:PracticeDetails=site):string|null {
  const kind=type==="new"?"newPatientBooking":"existingPatientBooking";
  return serviceDestination(kind,practice)??serviceDestination("booking",practice);
}
export function financingDestination(value:string|null|undefined,practice:PracticeDetails=site):string|null {
  return practice.isDemo?null:approvedServiceUrl(value,practice.integrations.approvedOrigins);
}
