import type { Metadata } from "next";
import { PageLayout, ContentSection, LinkCards, InfoCards } from "@/components/pages/PageLayout";
import { routes } from "@/data/routes";
import { homePhotos } from "@/data/home-content";
import { carePrinciples } from "@/data/home-content";

export const metadata: Metadata = { title: "About Forma", description: "A thoughtful approach to dental care, built around comfort, clarity and individual needs." };

export default function Page() {
  return <PageLayout title={"About Forma"} eyebrow={"The practice"} description={"A thoughtful approach to dental care, built around comfort, clarity and individual needs."} photo={homePhotos.experience}>
    <ContentSection title="Our approach"><InfoCards items={carePrinciples.map(item=>({title:item.title,description:item.text}))}/></ContentSection><ContentSection title="Explore the practice"><LinkCards items={[{label:"Our team",href:routes.team},{label:"The studio",href:routes.studio},{label:"Treatments",href:routes.treatments}]}/></ContentSection>
  </PageLayout>;
}
