import type { Metadata } from "next";
import { PageLayout, ContentSection, LinkCards } from "@/components/pages/PageLayout";
import { routes } from "@/data/routes";


export const metadata: Metadata = { title: "Urgent dental care", description: "Dental pain or an injury may need prompt attention. Contact a local dental professional directly for urgent concerns." };

export default function Page() {
  return <PageLayout title={"Urgent dental care"} eyebrow={"Emergency dentistry"} description={"Dental pain or an injury may need prompt attention. Contact a local dental professional directly for urgent concerns."} cta={false}>
    <ContentSection title="When to seek help"><p>For dental pain, injury or sudden changes in your oral health, contact a local dental practice to discuss the appropriate next steps. If you have trouble breathing or swallowing, severe facial swelling or uncontrolled bleeding, seek emergency medical care.</p></ContentSection><ContentSection title="Find care"><p>Online visit preferences are not an emergency service and do not send an appointment request.</p><LinkCards items={[{label:"Contact information",href:routes.contact}]}/></ContentSection>
  </PageLayout>;
}
