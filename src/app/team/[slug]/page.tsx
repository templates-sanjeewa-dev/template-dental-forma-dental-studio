import { site } from "@/config/site";
import DemoNotice, { demoNoticeDescription } from "@/components/pages/DemoNotice";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { PracticePage, PracticeBreadcrumb, PracticeLabel, PracticePhoto, PracticeLink, PracticeClosing, SmileMark } from "@/components/pages/PracticeEditorial";
import { LinkCards } from "@/components/pages/PageLayout";
import { getDentist, getCareRole, teamSlugs } from "@/data/team";
import { routes } from "@/data/routes";

// Resolve the slug before rendering its content or notFound(). Known slugs
// remain prerendered via generateStaticParams; unknown ones may block navigation.
// Opt out of instant-shell validation for this segment only.
export const instant = false;

type Props={params:Promise<{slug:string}>};
export function generateStaticParams(){return teamSlugs().map(slug=>({slug}));}
export async function generateMetadata({params}:Props):Promise<Metadata>{
  const {slug}=await params;
  const provider=getDentist(slug);
  if(provider)return {title:provider.name,description:site.isDemo?demoNoticeDescription:provider.role};
  const role=getCareRole(slug);
  if(!role)notFound();
  return {title:role.title,description:site.isDemo?demoNoticeDescription:role.shortDescription};
}

export default async function TeamDetail({params}:Props){
  const {slug}=await params;
  const provider=getDentist(slug);
  const role=getCareRole(slug);
  if (site.isDemo) {
    const title = provider?.name ?? role?.title;
    if (!title) notFound();
    return <DemoNotice title={title} parent={{label:"Our team",href:routes.team}}/>;
  }
  if(provider)return <PracticePage className="practice-profile"><section className="practice-hero"><div className="shell"><PracticeBreadcrumb title={provider.name} parent={{label:"Our team",href:routes.team}}/><div className={provider.photo?"practice-split":"practice-profile-text"}><div><PracticeLabel>{provider.role}</PracticeLabel><h1>{provider.name}</h1><p className="practice-lead">{provider.biography}</p><PracticeLink href={routes.book} button>Plan a visit</PracticeLink></div>{provider.photo&&<PracticePhoto photo={provider.photo} className="practice-provider-photo" priority/>}</div></div></section>{(provider.credentials.length>0||Boolean(provider.interests?.length))&&<section className="practice-section practice-white"><div className="shell practice-split"><div><PracticeLabel>Professional background</PracticeLabel><h2>Experience and interests.</h2></div><div>{provider.credentials.length>0&&<div className="practice-profile-block"><h3>Qualifications</h3><ul>{provider.credentials.map(item=><li key={item}>{item}</li>)}</ul></div>}{provider.interests&&provider.interests.length>0&&<div className="practice-profile-block"><h3>Areas of interest</h3><ul>{provider.interests.map(item=><li key={item}>{item}</li>)}</ul></div>}</div></div></section>}<PracticeClosing title="Start with a conversation." description="Discuss your individual care needs and the options available to you." secondary={{label:"Back to our team",href:routes.team}}/></PracticePage>;
  if(!role)notFound();
  return <PracticePage className="practice-profile"><section className="practice-hero"><div className="shell"><PracticeBreadcrumb title={role.title} parent={{label:"Our team",href:routes.team}}/><div className="practice-split"><div><PracticeLabel>Area of care</PracticeLabel><h1>{role.title}</h1><p className="practice-lead">{role.description}</p><PracticeLink href={routes.book} button>Explore a visit</PracticeLink></div><div className="practice-role-feature"><SmileMark/></div></div></div></section><section className="practice-section practice-white"><div className="shell"><div className="practice-heading"><div><PracticeLabel>What matters</PracticeLabel><h2>Care with a purpose.</h2></div></div><div className="practice-principles practice-principles-three">{role.priorities.map((item,i)=><article key={item.title}><span>0{i+1} /</span><h3>{item.title}</h3><p>{item.description}</p></article>)}</div></div></section><section className="practice-section"><div className="shell"><div className="practice-heading"><div><PracticeLabel>Related treatments</PracticeLabel><h2>Explore your options.</h2></div></div><LinkCards items={role.treatments}/></div></section><PracticeClosing title="Find the next step for you." description="Prepare your questions and explore what your first appointment could involve." secondary={{label:"Back to our team",href:routes.team}}/></PracticePage>;
}
