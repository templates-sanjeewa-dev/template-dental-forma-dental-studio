import { site } from "@/config/site";
import DemoNotice, { demoNoticeDescription } from "@/components/pages/DemoNotice";
import type { Metadata } from "next";
import { PageLayout, ContentSection, LinkCards } from "@/components/pages/PageLayout";
import { journalArticles } from "@/data/patient-resources";
import { routes } from "@/data/routes";

export const metadata: Metadata = {title:"Dental journal",description:site.isDemo?demoNoticeDescription:"Helpful reading on dental visits, treatment options and costs."};
export default function JournalPage(){
  if (site.isDemo) return <DemoNotice title="Dental journal"/>;
  return <PageLayout title="The Forma journal" eyebrow="Dental journal" description="Helpful reading for more confident conversations about dental care."><ContentSection title="Explore our guides"><LinkCards items={journalArticles.map(article=>({label:article.title,description:article.excerpt,href:routes.journal+"/"+article.slug}))}/></ContentSection></PageLayout>;}
