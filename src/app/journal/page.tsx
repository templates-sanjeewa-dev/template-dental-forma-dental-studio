import type { Metadata } from "next";
import { PageLayout, ContentSection, LinkCards } from "@/components/pages/PageLayout";
import { journalArticles } from "@/data/patient-resources";
import { routes } from "@/data/routes";

export const metadata: Metadata = {title:"Dental journal",description:"Helpful reading on dental visits, treatment options and costs."};
export default function JournalPage(){return <PageLayout title="The Forma journal" eyebrow="Dental journal" description="Helpful reading for more confident conversations about dental care."><ContentSection title="Explore our guides"><LinkCards items={journalArticles.map(article=>({label:article.title,description:article.excerpt,href:routes.journal+"/"+article.slug}))}/></ContentSection></PageLayout>;}
