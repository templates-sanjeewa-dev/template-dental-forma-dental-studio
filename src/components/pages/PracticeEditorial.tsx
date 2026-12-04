import type { ReactNode } from "react";
import Image from "next/image";
import Link from "next/link";
import { routes } from "@/data/routes";

type Photo = { image:string; alt:string };
type Crumb = { label:string; href:string };

export function PracticePage({children,className=""}:{children:ReactNode;className?:string}) {
  return <div className={`practice-page ${className}`}>{children}</div>;
}
export function PracticeBreadcrumb({title,parent}:{title:string;parent?:Crumb}) {
  return <nav className="site-breadcrumb practice-breadcrumb" aria-label="Breadcrumb"><Link href={routes.home}>Home</Link><span aria-hidden="true">/</span>{parent&&<><Link href={parent.href}>{parent.label}</Link><span aria-hidden="true">/</span></>}<span aria-current="page">{title}</span></nav>;
}
export function PracticeLabel({children}:{children:ReactNode}) {
  return <p className="practice-label"><span aria-hidden="true"/>{children}</p>;
}
export function PracticePhoto({photo,className="",sizes="(max-width: 760px) 90vw, (max-width: 1440px) 48vw, 680px",priority=false}:{photo:Photo;className?:string;sizes?:string;priority?:boolean}) {
  return <div className={`practice-photo ${className}`}><Image src={photo.image} alt={photo.alt} fill sizes={sizes} preload={priority}/></div>;
}
export function PracticeLink({href,children,button=false,light=false}:{href:string;children:ReactNode;button?:boolean;light?:boolean}) {
  return <Link href={href} className={button?`fh-button ${light?"fh-button-light":""}`:"practice-text-link"}>{children}<svg aria-hidden="true" viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"><path d="M6 18 18 6M6 6h12v12"/></svg></Link>;
}
export function SmileMark({className=""}:{className?:string}) {
  return <svg aria-hidden="true" className={className} viewBox="0 0 160 160" fill="none"><path d="M12 65a68 68 0 0 1 136 0v8H12Z" fill="#DFE8DE"/><path d="M12 87h136a68 68 0 0 1-136 0Z" fill="#193C32"/><path d="M48 101q32 32 64 0" stroke="#F8F7F3" strokeWidth="4" strokeLinecap="round"/></svg>;
}
export function PracticeClosing({title,description,secondary}:{title:string;description:string;secondary:Crumb}) {
  return <section className="practice-closing"><div className="shell"><div className="practice-closing-inner"><div><PracticeLabel>Your smile. Your journey.</PracticeLabel><h2>{title}</h2><p>{description}</p></div><div className="practice-closing-actions"><PracticeLink href={routes.book} button light>Plan your visit</PracticeLink><PracticeLink href={secondary.href}>{secondary.label}</PracticeLink></div></div></div></section>;
}
