import { site } from "@/config/site";
import DemoNotice, { demoNoticeDescription } from "@/components/pages/DemoNotice";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { PageLayout, ContentSection, LinkCards } from "@/components/pages/PageLayout";
import { journalArticles } from "@/data/patient-resources";
import { routes } from "@/data/routes";

// Resolve the slug before rendering its content or notFound(). Known slugs
// remain prerendered via generateStaticParams; unknown ones may block navigation.
// Opt out of instant-shell validation for this segment only.
export const instant = false;

type Props = {params:Promise<{slug:string}>};
function getArticle(slug:string){return journalArticles.find(article=>article.slug===slug);}
export function generateStaticParams(){return journalArticles.map(article=>({slug:article.slug}));}
export async function generateMetadata({params}:Props):Promise<Metadata>{const {slug}=await params;const article=getArticle(slug);if(!article)notFound();return {title:article.title,description:site.isDemo?demoNoticeDescription:article.excerpt};}
export default async function ArticlePage({params}:Props){const {slug}=await params;const article=getArticle(slug);if(!article)notFound();
  if (site.isDemo) return <DemoNotice title={article.title} parent={{label:"Dental journal",href:routes.journal}}/>;
  return <PageLayout title={article.title} description={article.excerpt} eyebrow={article.category} parent={{label:"Journal",href:routes.journal}}><ContentSection title="Patient guide">{article.paragraphs.map((paragraph,i)=><p key={i}>{paragraph}</p>)}</ContentSection><ContentSection title="More to explore"><LinkCards items={journalArticles.filter(a=>a.slug!==slug).map(a=>({label:a.title,href:routes.journal+"/"+a.slug}))}/></ContentSection></PageLayout>;}
