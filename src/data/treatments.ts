import { homePhotos } from "./home-content";
import { routes } from "./routes";
import { treatmentEditorial } from "./treatment-editorial";

export type TreatmentCategory = "General" | "Cosmetic" | "Restorative";
export type TreatmentPhoto = { image:string; alt:string; position?:string };
export type TreatmentStep = { title:string; description:string };
export type TreatmentFaq = { question:string; answer:string };
export type TreatmentSection = { title:string; paragraphs:readonly string[]; points?:readonly string[] };
export type TreatmentContent = {
  overview?: TreatmentSection;
  suitability?: TreatmentSection;
  process?: readonly TreatmentStep[];
  benefitsAndLimitations?: TreatmentSection;
  recovery?: TreatmentSection;
  costs?: TreatmentSection;
  faqs?: readonly TreatmentFaq[];
  secondaryPhoto?: TreatmentPhoto;
  sources?: readonly {label:string;url:string}[];
};
export type Treatment = {
  slug:string;
  title:string;
  category:TreatmentCategory;
  description:string;
  photo:TreatmentPhoto;
  topics:readonly string[];
  content?:TreatmentContent;
  relatedSlugs?:readonly string[];
};
export type CategoryInfo = {
  id:string;
  title:string;
  description:string;
  featuredSlug:string;
  photo:TreatmentPhoto;
};
export const categoryInfo: Readonly<Record<TreatmentCategory,CategoryInfo>> = {
  General:{id:"general-care",title:"Everyday dental care",description:"Start with your oral health, prevention and regular visits.",featuredSlug:"general-dentistry",photo:homePhotos.general},
  Cosmetic:{id:"cosmetic-care",title:"Care for your confidence",description:"Explore options for the appearance of your smile, with clear information about suitability and expectations.",featuredSlug:"cosmetic-dentistry",photo:homePhotos.cosmetic},
  Restorative:{id:"restorative-care",title:"Care to restore comfort",description:"Explore treatment options for damaged or missing teeth, comfort and everyday function.",featuredSlug:"restorative-dentistry",photo:homePhotos.restorative},
};

const treatmentBase: readonly Treatment[] = [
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
export const treatments: readonly Treatment[] = treatmentBase.map(item=>{
  const editorial=treatmentEditorial[item.slug];
  return editorial?{...item,...editorial,photo:editorial.photo??item.photo}:item;
});
export const treatmentCategories: readonly TreatmentCategory[] = ["General","Cosmetic","Restorative"];
export function getTreatment(slug:string) { return treatments.find(t=>t.slug===slug); }
export function treatmentPath(slug:string) { return routes.treatments + "/" + slug; }

export function getCategoryTreatments(category:TreatmentCategory){
  return treatments.filter(treatment=>treatment.category===category);
}
export function getRelatedTreatments(treatment:Treatment):readonly Treatment[]{
  if(treatment.relatedSlugs){
    return [...new Set(treatment.relatedSlugs)].flatMap(slug=>{
      const related=getTreatment(slug);
      return related&&related.slug!==treatment.slug?[related]:[];
    });
  }
  return getCategoryTreatments(treatment.category).filter(related=>related.slug!==treatment.slug);
}
export const consultationSteps: readonly TreatmentStep[] = [
  {title:"Talk about your needs",description:"Discuss your goals, concerns and dental history with your dental professional."},
  {title:"Understand your options",description:"Ask about the assessment, suitability, alternatives, benefits and limitations of possible treatment."},
  {title:"Decide on the next step",description:"Discuss estimated costs, timing, follow-up and any questions before agreeing to care."},
];
export const commonTreatmentFaqs: readonly TreatmentFaq[] = [
  {question:"How do I know which treatment is right for me?",answer:"An individual dental assessment is needed to understand your needs and suitable options. Ask your clinician to explain alternatives and limitations."},
  {question:"How much will my treatment cost?",answer:"Costs depend on the recommended care and your individual circumstances. Request a written estimate and discuss insurance benefits and payment options."},
  {question:"What if I feel nervous about treatment?",answer:"Tell your dental team about your concerns before treatment. Ask what comfort options are available and how you can communicate during your visit."},
];
