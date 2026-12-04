import type { Metadata } from "next";
import { PageLayout, ContentSection } from "@/components/pages/PageLayout";


export const metadata: Metadata = { title: "Website privacy", description: "Information about the current website and how it handles visit preferences." };

export default function Page() {
  return <PageLayout title={"Website privacy"} eyebrow={"Website information"} description={"Information about the current website and how it handles visit preferences."} cta={false}>
    <ContentSection title="Personal information"><p>This website does not collect medical records, contact details or payment information. The appointment interaction is local to the page and does not send a request.</p></ContentSection><ContentSection title="External services"><p>Fonts and photography may be delivered through external services or the website host. A real practice deployment requires a separate privacy review and applicable notices before collecting patient information.</p></ContentSection>
  </PageLayout>;
}
