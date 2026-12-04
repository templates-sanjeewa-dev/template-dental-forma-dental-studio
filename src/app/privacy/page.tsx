import type { Metadata } from "next";
import { PageLayout, ContentSection } from "@/components/pages/PageLayout";


export const metadata: Metadata = { title: "Website privacy", description: "Information about the current website and how it handles visit preferences." };

export default function Page() {
  return <PageLayout title={"Website privacy"} eyebrow={"Website information"} description={"Information about the current website and how it handles visit preferences."} cta={false}>
    <ContentSection title="Personal information"><p>This website does not collect medical records, contact details or payment information. The visit planner is local to the page and does not send a request. Where a real practice configures an external scheduling, forms, portal or payment service, you leave this website to use that provider. No visit selections are appended to its destination URL.</p></ContentSection><ContentSection title="External services"><p>Fonts are bundled by the website build, and photography is served through the host’s image delivery service or approved stock sources. Hosting and delivery providers may process routine technical information such as IP addresses and access logs. External providers have their own privacy practices. A real practice deployment requires a separate privacy review, applicable agreements and notices before enabling these services.</p></ContentSection>
  </PageLayout>;
}
