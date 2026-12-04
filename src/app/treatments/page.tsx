import type { Metadata } from "next";
import { PageLayout, ContentSection, LinkCards } from "@/components/pages/PageLayout";
import { treatments, treatmentCategories, treatmentPath } from "@/data/treatments";
import { routes } from "@/data/routes";
import { homePhotos } from "@/data/home-content";

export const metadata: Metadata = {title:"Treatments",description:"Explore general, cosmetic and restorative dental care."};

export default function TreatmentsPage() {
  return <PageLayout title="Care for every kind of smile" eyebrow="Our treatments" description="Explore everyday dental care, cosmetic options and restorative treatments." photo={homePhotos.general}>{treatmentCategories.map(category=><ContentSection key={category} title={category+" dentistry"}><LinkCards items={treatments.filter(t=>t.category===category).map(t=>({label:t.title,description:t.description,href:treatmentPath(t.slug)}))}/></ContentSection>)}<ContentSection title="Urgent concerns"><LinkCards items={[{label:"Emergency dentistry",href:routes.emergency}]}/></ContentSection></PageLayout>;
}
