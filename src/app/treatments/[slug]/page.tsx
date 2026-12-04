import { isDemoTreatmentPreview } from "@/config/demo";
import { routes } from "@/data/routes";
import { site } from "@/config/site";
import DemoNotice, { demoNoticeDescription } from "@/components/pages/DemoNotice";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { TreatmentDetail } from "@/components/treatments/TreatmentEditorial";
import { getTreatment, treatments } from "@/data/treatments";

// Resolve the slug before rendering its content or notFound(). Known slugs
// remain prerendered via generateStaticParams; unknown ones may block navigation.
// Opt out of instant-shell validation for this segment only.
export const instant = false;

type Props={params:Promise<{slug:string}>};
export function generateStaticParams(){return treatments.map(treatment=>({slug:treatment.slug}));}
export async function generateMetadata({params}:Props):Promise<Metadata>{
  const {slug}=await params;
  const treatment=getTreatment(slug);
  if(!treatment)notFound();
  return {title:treatment.title,description:site.isDemo&&!isDemoTreatmentPreview(slug)?demoNoticeDescription:treatment.description};
}
export default async function TreatmentPage({params}:Props){
  const {slug}=await params;
  const treatment=getTreatment(slug);
  if(!treatment)notFound();
  if (site.isDemo && !isDemoTreatmentPreview(slug)) {
    return <DemoNotice title={treatment.title} parent={{label:"Treatments",href:routes.treatments}}/>;
  }
  return <TreatmentDetail treatment={treatment}/>;
}
