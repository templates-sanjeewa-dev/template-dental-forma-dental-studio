import type { Metadata } from "next";
import { PageLayout, ContentSection, LinkCards, InfoCards } from "@/components/pages/PageLayout";
import { routes } from "@/data/routes";
import { financingTopics } from "@/data/patient-resources";

export const metadata: Metadata = { title: "Clear information about dental costs", description: "Understand how coverage, estimates and payment arrangements can influence your decisions." };

export default function Page() {
  return <PageLayout title={"Clear information about dental costs"} eyebrow={"Insurance & financing"} description={"Understand how coverage, estimates and payment arrangements can influence your decisions."}>
    <ContentSection title="Payment and coverage"><InfoCards items={financingTopics}/></ContentSection><ContentSection title="Before agreeing to treatment"><p>Ask for a written estimate and confirm your coverage and expected out-of-pocket costs with your insurer and dental practice.</p><LinkCards items={[{label:"New patients",href:routes.newPatients},{label:"Patient resources",href:routes.resources}]}/></ContentSection>
  </PageLayout>;
}
