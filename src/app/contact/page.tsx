import type { Metadata } from "next";
import { PageLayout, ContentSection, LinkCards } from "@/components/pages/PageLayout";
import { routes } from "@/data/routes";
import { site } from "@/config/site";

export const metadata: Metadata = { title: "Contact & location", description: "Find the information you need to plan a visit or explore your care options." };

export default function Page() {
  return <PageLayout title={"Contact & location"} eyebrow={"Visit us"} description={"Find the information you need to plan a visit or explore your care options."}>
    <ContentSection title="Practice information">{site.contact.phone||site.contact.address||site.contact.hours.length>0?<><p>{site.contact.phone&&<a href={"tel:"+site.contact.phone}>{site.contact.phone}</a>}</p>{site.contact.address&&<p>{site.contact.address}</p>}{site.contact.hours.map(row=><p key={row.day}>{row.day}: {row.hours}</p>)}</>:<p>Contact details and opening hours are not currently available.</p>}</ContentSection><ContentSection title="How can we help?"><LinkCards items={[{label:"Plan your visit",href:routes.book},{label:"New patient information",href:routes.newPatients},{label:"Urgent dental care",href:routes.emergency}]}/></ContentSection>
  </PageLayout>;
}
