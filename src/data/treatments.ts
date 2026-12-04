import { homePhotos } from "./home-content";
import { routes } from "./routes";

export type TreatmentCategory = "General" | "Cosmetic" | "Restorative";
export type Treatment = { slug: string; title: string; category: TreatmentCategory; description: string; photo: {image:string;alt:string}; topics: readonly string[] };

export const treatments: readonly Treatment[] = [
  {slug:"general-dentistry",title:"General dentistry",category:"General",description:"Everyday care for your long-term oral health.",photo:homePhotos.general,topics:["Preventive care","Routine examinations","Discussing oral health concerns"]},
  {slug:"exams-cleanings",title:"Exams & cleanings",category:"General",description:"Regular visits help you discuss your oral health and preventive care needs.",photo:homePhotos.general,topics:["Dental examination","Professional cleaning","Personalized prevention"]},
  {slug:"cosmetic-dentistry",title:"Cosmetic dentistry",category:"Cosmetic",description:"Explore options for the smile you want, with guidance on suitability and expectations.",photo:homePhotos.cosmetic,topics:["Smile consultation","Treatment options","Maintenance and expectations"]},
  {slug:"teeth-whitening",title:"Teeth whitening",category:"Cosmetic",description:"Discuss professional whitening options and whether they are appropriate for your teeth.",photo:homePhotos.cosmetic,topics:["Suitability","Sensitivity","Expected results and maintenance"]},
  {slug:"veneers",title:"Porcelain veneers",category:"Cosmetic",description:"Learn about a cosmetic option for changing the appearance of selected teeth.",photo:homePhotos.cosmetic,topics:["Assessment","Alternatives and limitations","Long-term care"]},
  {slug:"clear-aligners",title:"Clear aligners",category:"Cosmetic",description:"Explore orthodontic assessment and the possibility of treatment with removable aligners.",photo:homePhotos.cosmetic,topics:["Orthodontic assessment","Treatment commitment","Retention"]},
  {slug:"restorative-dentistry",title:"Restorative dentistry",category:"Restorative",description:"Explore ways to restore comfort, function and oral health.",photo:homePhotos.restorative,topics:["Treatment assessment","Restorative options","Ongoing care"]},
  {slug:"crowns-bridges",title:"Dental crowns & bridges",category:"Restorative",description:"Discuss options for restoring damaged teeth or replacing missing teeth.",photo:homePhotos.restorative,topics:["Assessment and alternatives","Materials and treatment planning","Maintenance"]},
  {slug:"dental-implants",title:"Dental implants",category:"Restorative",description:"Learn about implant-supported tooth replacement and the importance of an individual assessment.",photo:homePhotos.restorative,topics:["Suitability assessment","Treatment planning","Risks, recovery and maintenance"]},
];
export const treatmentCategories: readonly TreatmentCategory[] = ["General","Cosmetic","Restorative"];
export function getTreatment(slug:string) { return treatments.find(t=>t.slug===slug); }
export function treatmentPath(slug:string) { return routes.treatments + "/" + slug; }
