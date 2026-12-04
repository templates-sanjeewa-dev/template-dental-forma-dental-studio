import type { Metadata } from "next";
import { PageLayout, ContentSection, LinkCards, InfoCards } from "@/components/pages/PageLayout";
import { routes } from "@/data/routes";
import { homePhotos } from "@/data/home-content";


export const metadata: Metadata = { title: "A space to feel at ease", description: "A calmer vision for dental environments, with a focus on comfort, thoughtful details and clear communication." };

export default function Page() {
  return <PageLayout title={"A space to feel at ease"} eyebrow={"The studio"} description={"A calmer vision for dental environments, with a focus on comfort, thoughtful details and clear communication."} photo={homePhotos.studio}>
    <ContentSection title="Your comfort matters"><InfoCards items={[{title:"A welcoming environment",description:"Discuss your comfort needs before your visit."},{title:"Thoughtful care",description:"Ask about the facilities, equipment and accessibility that matter to you."}]}/></ContentSection><ContentSection title="Plan your visit"><LinkCards items={[{label:"New patient information",href:routes.newPatients},{label:"Contact & location",href:routes.contact}]}/></ContentSection>
  </PageLayout>;
}
