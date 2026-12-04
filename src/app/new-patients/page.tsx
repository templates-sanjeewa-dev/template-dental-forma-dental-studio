import type { Metadata } from "next";
import { PageLayout, ContentSection, LinkCards, InfoCards } from "@/components/pages/PageLayout";
import { routes } from "@/data/routes";
import { homePhotos } from "@/data/home-content";
import { firstVisitSteps } from "@/data/patient-resources";

export const metadata: Metadata = { title: "Your first visit, made simpler", description: "Prepare for a conversation about your oral health, your priorities and the options available to you." };

export default function Page() {
  return <PageLayout title={"Your first visit, made simpler"} eyebrow={"New patients"} description={"Prepare for a conversation about your oral health, your priorities and the options available to you."} photo={homePhotos.general}>
    <ContentSection title="What to expect"><InfoCards items={firstVisitSteps}/></ContentSection><ContentSection title="Helpful information"><LinkCards items={[{label:"Insurance & financing",href:routes.insurance},{label:"Patient resources",href:routes.resources},{label:"Plan your visit",href:routes.book}]}/></ContentSection>
  </PageLayout>;
}
