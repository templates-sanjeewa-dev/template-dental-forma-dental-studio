"use client";

import { useEffect, useRef } from "react";
import Brand from "@/components/ui/Brand";

const links = [{href:"#approach",label:"About"},{href:"#treatments",label:"Treatments"},{href:"#new-patients",label:"New patients"},{href:"#studio",label:"The studio"},{href:"#faq",label:"FAQs"}];

export default function Header() {
  const menu = useRef<HTMLDetailsElement>(null);
  function closeMenu() { if(menu.current) menu.current.open = false; }
  useEffect(()=>{
    const closeOutside = (e: PointerEvent) => { if(e.target instanceof Node && menu.current && !menu.current.contains(e.target)) menu.current.open=false; };
    const closeEscape = (e: KeyboardEvent) => { if(e.key==="Escape" && menu.current?.open) { menu.current.open=false; menu.current.querySelector("summary")?.focus(); } };
    const breakpoint=window.matchMedia("(min-width: 901px)");
    breakpoint.addEventListener("change",closeMenu);
    document.addEventListener("pointerdown",closeOutside);
    document.addEventListener("keydown",closeEscape);
    return ()=>{breakpoint.removeEventListener("change",closeMenu);document.removeEventListener("pointerdown",closeOutside);document.removeEventListener("keydown",closeEscape);};
  },[]);
  return <header className="fh-header">
    <div className="fh-topbar"><div className="shell"><span>Dental website concept · Not a real practice</span><a href="#demo-notice">About this demo <span aria-hidden="true">↗</span></a></div></div>
    <div className="shell fh-header-inner"><Brand/>
      <nav className="fh-desktop-nav" aria-label="Main navigation">{links.map(link=><a key={link.href} href={link.href}>{link.label}</a>)}</nav>
      <a className="fh-button fh-header-cta" href="#visit">Book a visit <span aria-hidden="true">↗</span></a>
      <details ref={menu} className="fh-mobile-menu"><summary aria-label="Toggle navigation"><span>Menu</span><span className="fh-menu-icon" aria-hidden="true"/></summary><nav aria-label="Mobile navigation">{links.map(link=><a key={link.href} href={link.href} onClick={closeMenu}>{link.label}</a>)}<a href="#visit" className="fh-button" onClick={closeMenu}>Book a visit <span aria-hidden="true">↗</span></a></nav></details>
    </div>
  </header>;
}
