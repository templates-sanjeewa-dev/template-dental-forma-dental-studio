import type { Metadata } from "next";
import { PageLayout, ContentSection, LinkCards } from "@/components/pages/PageLayout";
import { routes } from "@/data/routes";


export const metadata: Metadata = { title: "Website accessibility", description: "A design approach that aims to make information available and usable across devices." };

export default function Page() {
  return <PageLayout title={"Website accessibility"} eyebrow={"Website information"} description={"A design approach that aims to make information available and usable across devices."} cta={false}>
    <ContentSection title="Our approach"><p>The website uses semantic headings, keyboard-operable navigation, visible focus indicators, responsive layouts and reduced-motion preferences. Formal accessibility testing is still required before a production launch.</p></ContentSection><ContentSection title="Find information"><LinkCards items={[{label:"Patient resources",href:routes.resources},{label:"Contact & location",href:routes.contact}]}/></ContentSection>
  </PageLayout>;
}
