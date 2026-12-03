"use client";

import { useEffect, useRef, useState } from "react";
import Brand from "@/components/ui/Brand";
import Arrow from "@/components/ui/Arrow";
import { featuredTreatments } from "@/data/practice";

export default function Header() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const menu = useRef<HTMLDetailsElement>(null);
  const toggle = useRef<HTMLButtonElement>(null);

  function closeMenus() {
    setMobileOpen(false);
    if (menu.current) menu.current.open = false;
  }

  useEffect(() => {
    const desktop = window.matchMedia("(min-width: 1051px)");
    const onResize = () => {
      if (desktop.matches) setMobileOpen(false);
      else if (menu.current) menu.current.open = false;
    };
    const onPointer = (event: PointerEvent) => {
      if (event.target instanceof Node && menu.current?.open && !menu.current.contains(event.target)) menu.current.open = false;
    };
    const onKey = (event: KeyboardEvent) => {
      if (event.key !== "Escape") return;
      if (menu.current?.open) {
        menu.current.open = false;
        menu.current.querySelector("summary")?.focus();
      }
      if (mobileOpen) {
        setMobileOpen(false);
        toggle.current?.focus();
      }
    };
    desktop.addEventListener("change", onResize);
    document.addEventListener("pointerdown", onPointer);
    document.addEventListener("keydown", onKey);
    return () => {
      desktop.removeEventListener("change", onResize);
      document.removeEventListener("pointerdown", onPointer);
      document.removeEventListener("keydown", onKey);
    };
  }, [mobileOpen]);

  return (
    <header className="site-header">
      <div className="demo-strip"><div className="shell demo-strip-inner"><span>FORMA / A DENTAL WEBSITE CONCEPT</span><span>Illustrative practice · No live appointments</span></div></div>
      <div className="shell header-inner">
        <Brand />
        <nav className="desktop-nav" aria-label="Main navigation">
          <a href="#approach" onClick={closeMenus}>Our approach</a>
          <details ref={menu} className="treatment-menu">
            <summary>Treatments <svg width="12" height="12" viewBox="0 0 16 16" fill="none" aria-hidden="true"><path d="m4 6 4 4 4-4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" /></svg></summary>
            <div className="treatment-menu-panel">
              <a href="#treatments" onClick={closeMenus}>Explore all treatments</a>
              {featuredTreatments.map((item) => <a key={item.id} href={`#${item.id}`} onClick={closeMenus}>{item.name}</a>)}
            </div>
          </details>
          <a href="#team" onClick={closeMenus}>Our team</a>
          <a href="#new-patients" onClick={closeMenus}>Patient information</a>
        </nav>
        <a href="#visit" className="button button-primary header-cta" onClick={closeMenus}>Book a visit <Arrow /></a>
        <button type="button" ref={toggle} className="menu-toggle" aria-label={mobileOpen ? "Close navigation" : "Open navigation"} aria-expanded={mobileOpen} aria-controls="mobile-navigation" onClick={() => setMobileOpen((open) => !open)}><span/><span/></button>
      </div>
      <nav hidden={!mobileOpen} id="mobile-navigation" className="mobile-navigation shell" aria-label="Mobile navigation">
          <a href="#approach" onClick={closeMenus}>Our approach <Arrow /></a>
          <a href="#treatments" onClick={closeMenus}>Treatments <Arrow /></a>
          {featuredTreatments.map((item) => <a className="mobile-sub-link" key={item.id} href={`#${item.id}`} onClick={closeMenus}>{item.name}</a>)}
          <a href="#team" onClick={closeMenus}>Our team <Arrow /></a>
          <a href="#studio" onClick={closeMenus}>Inside the studio <Arrow /></a>
          <a href="#new-patients" onClick={closeMenus}>Patient information <Arrow /></a>
          <a href="#insurance" onClick={closeMenus}>Insurance &amp; payment <Arrow /></a>
          <a href="#journal" onClick={closeMenus}>Journal <Arrow /></a>
          <a href="#faq" onClick={closeMenus}>FAQs <Arrow /></a>
          <a className="button button-primary" href="#visit" onClick={closeMenus}>Book a visit <Arrow /></a>
      </nav>
    </header>
  );
}
