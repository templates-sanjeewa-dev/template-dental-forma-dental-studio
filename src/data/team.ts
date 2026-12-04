// Only add named providers after verifying identity, qualifications and publication consent.
// Use approved local images under public/ for real provider portraits.
import { routes } from "./routes";

export type DentistProfile = {
  slug: string;
  name: string;
  role: string;
  biography: string;
  credentials: readonly string[];
  interests?: readonly string[];
  photo?: {image:string;alt:string};
};
export const dentistProfiles: readonly DentistProfile[] = [];
export function getDentist(slug: string) { return dentistProfiles.find(profile=>profile.slug===slug); }

export type CareRole = {
  slug:string;
  title:string;
  shortDescription:string;
  description:string;
  priorities:readonly {title:string;description:string}[];
  treatments:readonly {label:string;href:string}[];
};
export const careRoles: readonly CareRole[] = [
  {
    slug:"general-care", title:"General & preventive care",
    shortDescription:"A focus on everyday oral health and prevention.",
    description:"Explore the role of a general dental care team in supporting your oral health, understanding concerns and planning ongoing care.",
    priorities:[
      {title:"Listen and assess",description:"Discuss oral health history, symptoms, concerns and comfort needs with a qualified clinician."},
      {title:"Focus on prevention",description:"Ask about routine examinations, cleaning and practical ways to maintain oral health."},
      {title:"Plan the next steps",description:"Understand recommendations, alternatives, costs and appropriate follow-up."},
    ],
    treatments:[{label:"General dentistry",href:routes.general},{label:"Exams & cleanings",href:routes.exams}],
  },
  {
    slug:"cosmetic-restorative-care",title:"Cosmetic & restorative care",
    shortDescription:"A considered approach to appearance, function and comfort.",
    description:"Learn how a dental care team may help you explore options for the appearance and function of your smile, based on individual assessment.",
    priorities:[
      {title:"Understand your goals",description:"Start with a conversation about comfort, function, appearance and what you would like to change."},
      {title:"Consider suitable options",description:"Discuss the benefits, limitations, risks and alternatives of any proposed treatment."},
      {title:"Think long term",description:"Ask about maintenance, expected costs and follow-up before making a decision."},
    ],
    treatments:[{label:"Cosmetic dentistry",href:routes.cosmetic},{label:"Restorative dentistry",href:routes.restorative},{label:"Dental implants",href:routes.implants}],
  },
];
export function getCareRole(slug:string){return careRoles.find(role=>role.slug===slug);}
export function teamPath(slug:string){return routes.team+"/"+slug;}
export function teamSlugs(){return [...new Set([...careRoles.map(role=>role.slug),...dentistProfiles.map(profile=>profile.slug)])];}
