import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { TreatmentDetail } from "@/components/treatments/TreatmentEditorial";
import { getTreatment, treatments } from "@/data/treatments";

type Props={params:Promise<{slug:string}>};
export function generateStaticParams(){return treatments.map(treatment=>({slug:treatment.slug}));}
export async function generateMetadata({params}:Props):Promise<Metadata>{
  const {slug}=await params;
  const treatment=getTreatment(slug);
  if(!treatment)notFound();
  return {title:treatment.title,description:treatment.description};
}
export default async function TreatmentPage({params}:Props){
  const {slug}=await params;
  const treatment=getTreatment(slug);
  if(!treatment)notFound();
  return <TreatmentDetail treatment={treatment}/>;
}
