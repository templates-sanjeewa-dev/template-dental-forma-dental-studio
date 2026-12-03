"use client";

import { useEffect, useRef } from "react";
import Brand from "@/components/ui/Brand";
import Arrow from "@/components/ui/Arrow";
import { featuredTreatments } from "@/data/practice";

const practiceLinks = [
  { href: "#approach", label: "About Forma" },
  { href: "#team", label: "Our team" },
  { href: "#studio", label: "The studio" },
];

const patientLinks = [
  { href: "#new-patients", label: "New patients" },
  { href: "#insurance", label: "Insurance & payment" },
  { href: "#faq", label: "Common questions" },
];

function Chevron() {
  return <svg width="12" height="12" viewBox="0 0 16 16" fill="none" aria-hidden="true"><path d="m4 6 4 4 4-4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" /></svg>;
}

export default function Header() {
  const header = useRef<HTMLElement>(null);
  const mobile = useRef<HTMLDetailsElement>(null);

  function closeMenus() {
    header.current?.querySelectorAll<HTMLDetailsElement>("details[open]").forEach((item) => { item.open = false; });
  }

  useEffect(() => {
    const breakpoint = window.matchMedia("(min-width: 1081px)");
    const onResize = () => closeMenus();
    const onPointer = (event: PointerEvent) => {
      if (!(event.target instanceof Node)) return;
      header.current?.querySelectorAll<HTMLDetailsElement>("details[open]").forEach((item) => {
        if (!item.contains(event.target as Node)) item.open = false;
      });
    };
    const onKey = (event: KeyboardEvent) => {
      if (event.key !== "Escape") return;
      const focused = document.activeElement;
      const opened = Array.from(header.current?.querySelectorAll<HTMLDetailsElement>("details[open]") ?? []);
      const active = opened.find((item) => item.contains(focused)) ?? opened[0];
      if (active) {
        closeMenus();
        active.querySelector("summary")?.focus();
      }
    };
    breakpoint.addEventListener("change", onResize);
    document.addEventListener("pointerdown", onPointer);
    document.addEventListener("keydown", onKey);
    return () => {
      breakpoint.removeEventListener("change", onResize);
      document.removeEventListener("pointerdown", onPointer);
      document.removeEventListener("keydown", onKey);
    };
  }, []);

  return (
    <header className="site-header" ref={header}>
      <div className="demo-strip"><div className="shell demo-strip-inner"><span>Website concept · Not a real dental practice</span><a href="#demo-notice">About this demo <span aria-hidden="true">↗</span></a></div></div>
      <div className="shell header-inner">
        <Brand />
        <nav className="desktop-nav" aria-label="Main navigation">
          <details className="treatment-menu" name="forma-desktop"><summary>About <Chevron /></summary>
            <div className="treatment-menu-panel">{practiceLinks.map((item) => <a href={item.href} key={item.href} onClick={closeMenus}>{item.label}</a>)}</div>
          </details>
          <details className="treatment-menu" name="forma-desktop"><summary>Treatments <Chevron /></summary>
            <div className="treatment-menu-panel"><a href="#treatments" onClick={closeMenus}>All treatments</a>{featuredTreatments.map((item) => <a href={`#${item.id}`} key={item.id} onClick={closeMenus}>{item.name}</a>)}</div>
          </details>
          <details className="treatment-menu" name="forma-desktop"><summary>Patients <Chevron /></summary>
            <div className="treatment-menu-panel">{patientLinks.map((item) => <a href={item.href} key={item.href} onClick={closeMenus}>{item.label}</a>)}</div>
          </details>
          <a href="#journal" onClick={closeMenus}>Journal</a>
        </nav>
        <div className="header-actions">
          <a href="#visit" className="button button-primary header-cta" onClick={closeMenus}>Book a visit <Arrow /></a>
          <details className="mobile-menu" ref={mobile}>
            <summary className="menu-toggle" aria-label="Navigation menu"><span className="menu-lines" aria-hidden="true"><i/><i/></span><span className="menu-text">Menu</span></summary>
            <nav className="mobile-navigation" aria-label="Mobile navigation">
              <div className="mobile-group"><p>About</p>{practiceLinks.map((item) => <a href={item.href} key={item.href} onClick={closeMenus}>{item.label}</a>)}</div>
              <div className="mobile-group"><p>Treatments</p><a href="#treatments" onClick={closeMenus}>All treatments</a>{featuredTreatments.map((item) => <a href={`#${item.id}`} key={item.id} onClick={closeMenus}>{item.name}</a>)}</div>
              <div className="mobile-group"><p>Patients</p>{patientLinks.map((item) => <a href={item.href} key={item.href} onClick={closeMenus}>{item.label}</a>)}<a href="#journal" onClick={closeMenus}>Journal</a></div>
              <a href="#visit" className="button button-primary" onClick={closeMenus}>Book a visit <Arrow /></a>
            </nav>
          </details>
        </div>
      </div>
    </header>
  );
}
