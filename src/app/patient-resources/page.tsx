import type { Metadata } from "next";
import { PageLayout, ContentSection, LinkCards } from "@/components/pages/PageLayout";
import { routes } from "@/data/routes";


export const metadata: Metadata = { title: "Helpful resources for your care", description: "Find practical information to help prepare for your visit and make informed decisions." };

export default function Page() {
  return <PageLayout title={"Helpful resources for your care"} eyebrow={"Patient resources"} description={"Find practical information to help prepare for your visit and make informed decisions."}>
    <ContentSection title="Find what you need"><LinkCards items={[{label:"First visit",href:routes.newPatients},{label:"Insurance & financing",href:routes.insurance},{label:"Common questions",href:"/#faq"},{label:"Dental journal",href:routes.journal},{label:"Appointments",href:routes.book}]}/></ContentSection>
  </PageLayout>;
}
