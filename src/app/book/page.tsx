import type { Metadata } from "next";
import { PageLayout, ContentSection, LinkCards } from "@/components/pages/PageLayout";
import { routes } from "@/data/routes";
import BookingPreview from "@/components/home/BookingPreview";
import { site } from "@/config/site";

export const metadata: Metadata = { title: "Plan your visit", description: "Choose the type of care you would like to discuss." };

export default function Page() {
  return <PageLayout title={"Plan your visit"} eyebrow={"Appointments"} description={"Choose the type of care you would like to discuss."} cta={false}>
    <ContentSection title="What brings you in?">{site.integrations.booking?<a className="fh-button" href={site.integrations.booking}>Open scheduling service ↗</a>:<BookingPreview/>}</ContentSection><ContentSection title="Prepare for your appointment"><LinkCards items={[{label:"New patients",href:routes.newPatients},{label:"Insurance & financing",href:routes.insurance},{label:"Urgent dental care",href:routes.emergency}]}/></ContentSection>
  </PageLayout>;
}
