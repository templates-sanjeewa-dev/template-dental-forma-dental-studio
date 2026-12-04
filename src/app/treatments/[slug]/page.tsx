import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { PageLayout, ContentSection, LinkCards } from "@/components/pages/PageLayout";
import { getTreatment, treatments, treatmentPath } from "@/data/treatments";
import { routes } from "@/data/routes";

type Props = { params: Promise<{slug:string}> };
export function generateStaticParams(){return treatments.map(t=>({slug:t.slug}));}
export async function generateMetadata({params}:Props):Promise<Metadata>{const {slug}=await params;const treatment=getTreatment(slug);if(!treatment)notFound();return {title:treatment.title,description:treatment.description};}
export default async function TreatmentPage({params}:Props){
  const {slug}=await params;
  const treatment=getTreatment(slug);
  if(!treatment)notFound();
  const related=treatments.filter(t=>t.category===treatment.category&&t.slug!==slug);
  return <PageLayout title={treatment.title} eyebrow={treatment.category+" dentistry"} description={treatment.description} photo={treatment.photo} parent={{label:"Treatments",href:routes.treatments}}><ContentSection title="What to discuss"><ul>{treatment.topics.map(topic=><li key={topic}>{topic}</li>)}</ul></ContentSection><ContentSection title="Your individual care"><p>A dental assessment is needed to understand suitability, alternatives, limitations, risks and expected costs. Ask your dental professional to explain the options before deciding.</p></ContentSection><ContentSection title="Related care"><LinkCards items={related.map(t=>({label:t.title,href:treatmentPath(t.slug),description:t.description}))}/></ContentSection></PageLayout>;
}
