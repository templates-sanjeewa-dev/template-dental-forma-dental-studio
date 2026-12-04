import type { Metadata } from "next";
import { PageLayout, ContentSection, LinkCards, InfoCards } from "@/components/pages/PageLayout";
import { routes } from "@/data/routes";
import { homePhotos } from "@/data/home-content";
import { dentistProfiles } from "@/data/team";

export const metadata: Metadata = { title: "The people behind the care", description: "A good dental relationship begins with listening, clear communication and a shared understanding of your goals." };

export default function Page() {
  return <PageLayout title={"The people behind the care"} eyebrow={"Our team"} description={"A good dental relationship begins with listening, clear communication and a shared understanding of your goals."} photo={homePhotos.team}>
    <ContentSection title="Areas of care"><InfoCards items={[{title:"General & preventive care",description:"Support for everyday oral health."},{title:"Cosmetic & restorative care",description:"A considered approach to comfort, function and appearance."}]}/></ContentSection>{dentistProfiles.length>0&&<ContentSection title="Meet the dentists"><LinkCards items={dentistProfiles.map(p=>({label:p.name,description:p.role,href:routes.team+"/"+p.slug}))}/></ContentSection>}<ContentSection title="Get to know our approach"><LinkCards items={[{label:"About the practice",href:routes.about},{label:"Your first visit",href:routes.newPatients}]}/></ContentSection>
  </PageLayout>;
}
