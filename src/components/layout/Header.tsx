"use client";

import Link from "next/link";
import { useEffect, useRef } from "react";
import Brand from "@/components/ui/Brand";
import { navGroups, routes } from "@/data/routes";
import { site } from "@/config/site";
import { phoneHref } from "@/lib/contact";

export default function Header() {
  const header = useRef<HTMLElement>(null);
  const phone=phoneHref(site.contact.phone);
  function closeMenus() { header.current?.querySelectorAll<HTMLDetailsElement>("details[open]").forEach(item=>{item.open=false;}); }
  useEffect(()=>{
    const closeOutside=(event:PointerEvent)=>{
      if(!(event.target instanceof Node))return;
      header.current?.querySelectorAll<HTMLDetailsElement>("details[open]").forEach(item=>{if(!item.contains(event.target as Node))item.open=false;});
    };
    const closeEscape=(event:KeyboardEvent)=>{
      if(event.key!=="Escape")return;
      const open=Array.from(header.current?.querySelectorAll<HTMLDetailsElement>("details[open]")??[]);
      const active=open.find(item=>item.contains(document.activeElement))??open[0];
      if(active){closeMenus();active.querySelector("summary")?.focus();}
    };
    const breakpoint=window.matchMedia("(min-width: 901px)");
    breakpoint.addEventListener("change",closeMenus);
    document.addEventListener("pointerdown",closeOutside);
    document.addEventListener("keydown",closeEscape);
    return ()=>{breakpoint.removeEventListener("change",closeMenus);document.removeEventListener("pointerdown",closeOutside);document.removeEventListener("keydown",closeEscape);};
  },[]);
  return <header className="fh-header" ref={header}>
    <div className="shell fh-header-inner"><Brand/>
      <nav className="fh-desktop-nav" aria-label="Main navigation">
        {navGroups.map(group=><details className={`site-nav-group ${group.columns.length>1?"site-nav-wide":""}`} name="forma-nav" key={group.label}><summary>{group.label}<span className="site-chevron" aria-hidden="true"/></summary><div className="site-nav-panel">{group.columns.map(column=><div key={column.title}><p>{column.title}</p>{column.links.map(link=><Link href={link.href} key={link.href} onClick={closeMenus}>{link.label}</Link>)}</div>)}</div></details>)}
        <Link href={routes.contact} onClick={closeMenus}>Contact</Link>
      </nav>
      {phone&&<a className="site-contact-link" href={phone}>{site.contact.phone}</a>}
      <Link className="fh-button fh-header-cta" href={routes.book} onClick={closeMenus}>Book a visit <span aria-hidden="true">↗</span></Link>
      <details className="fh-mobile-menu"><summary aria-label="Toggle navigation"><span>Menu</span><span className="fh-menu-icon" aria-hidden="true"/></summary><nav aria-label="Mobile navigation">{navGroups.map(group=><div className="site-mobile-group" key={group.label}><p>{group.label}</p>{group.columns.flatMap(column=>column.links).map(link=><Link key={link.href} href={link.href} onClick={closeMenus}>{link.label}</Link>)}</div>)}<Link href={routes.contact} onClick={closeMenus}>Contact</Link>{phone&&<a href={phone} onClick={closeMenus}>Call {site.contact.phone}</a>}<Link href={routes.book} className="fh-button" onClick={closeMenus}>Book a visit <span aria-hidden="true">↗</span></Link></nav></details>
    </div>
  </header>;
}
