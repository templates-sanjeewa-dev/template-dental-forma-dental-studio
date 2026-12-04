import type { ReactNode } from "react";
import Image from "next/image";
import Link from "next/link";
import { routes } from "@/data/routes";

export type PageLink = { label: string; href: string; description?: string };
type PageProps = { title:string; description:string; eyebrow:string; photo?:{image:string;alt:string}; parent?:PageLink; children:ReactNode; cta?:boolean };

export function PageLayout({title,description,eyebrow,photo,parent,children,cta=true}:PageProps) {
  return <div className="site-page">
    <section className="site-page-hero"><div className="shell">
      <nav aria-label="Breadcrumb" className="site-breadcrumb"><Link href={routes.home}>Home</Link><span aria-hidden="true">/</span>{parent&&<><Link href={parent.href}>{parent.label}</Link><span aria-hidden="true">/</span></>}<span aria-current="page">{title}</span></nav>
      <div className={photo?"site-hero-columns":"site-hero-columns site-hero-text"}><div><p className="site-eyebrow">{eyebrow}</p><h1>{title}</h1><p className="site-lead">{description}</p></div>{photo&&<div className="site-hero-photo"><Image src={photo.image} alt={photo.alt} fill sizes="(max-width: 760px) 90vw, 45vw"/></div>}</div>
    </div></section>
    <div className="shell site-page-content">{children}</div>
    {cta&&<section className="site-page-cta"><div className="shell"><div><p className="site-eyebrow">Your smile. Your journey.</p><h2>Start with a conversation.</h2></div><Link className="fh-button fh-button-light" href={routes.book}>Plan your visit <span aria-hidden="true">↗</span></Link></div></section>}
  </div>;
}

export function ContentSection({title,children}: {title:string;children:ReactNode}) {
  return <section className="site-content-section"><h2>{title}</h2><div>{children}</div></section>;
}

export function LinkCards({items}:{items:readonly PageLink[]}) {
  return <div className="site-link-grid">{items.map(item=><Link className="site-link-card" href={item.href} key={item.href}><span><strong>{item.label}</strong>{item.description&&<span>{item.description}</span>}</span><span aria-hidden="true">↗</span></Link>)}</div>;
}

export function InfoCards({items}:{items:readonly {title:string;description:string}[]}) {
  return <div className="site-info-grid">{items.map(item=><article key={item.title}><h3>{item.title}</h3><p>{item.description}</p></article>)}</div>;
}
