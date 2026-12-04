import type { Metadata } from "next";
import { PracticePage, PracticeBreadcrumb, PracticeLabel, PracticePhoto, PracticeLink, PracticeClosing } from "@/components/pages/PracticeEditorial";
import { routes } from "@/data/routes";
import { homePhotos } from "@/data/home-content";

export const metadata: Metadata = {title:"Our studio",description:"Explore a thoughtful vision for comfortable, welcoming dental environments."};

export default function StudioPage(){
  return <PracticePage className="practice-studio">
    <section className="practice-hero"><div className="shell">
      <PracticeBreadcrumb title="The studio"/>
      <div className="practice-heading practice-studio-heading"><div><PracticeLabel>Spaces designed around care</PracticeLabel><h1>Room to <em>feel at ease.</em></h1></div><p className="practice-lead">Calmer surroundings, considered details and space for a more comfortable dental experience.</p></div>
      <PracticePhoto photo={homePhotos.welcome} className="practice-studio-banner" sizes="(max-width: 760px) 90vw, (max-width: 1440px) 89vw, 1280px" priority/>
      <div className="practice-caption-line"><span>01 / The treatment environment</span><span>Comfort · Clarity · Care</span></div>
    </div></section>
    <section className="practice-section practice-sage"><div className="shell practice-split practice-studio-story"><div><PracticeLabel>The experience</PracticeLabel><h2>Comfort is part of the conversation.</h2><p>Small details can make a big difference to how a dental visit feels. From the moment you arrive, you should be able to ask questions and discuss what would make your visit easier.</p><PracticeLink href={routes.newPatients}>Prepare for your first visit</PracticeLink></div><PracticePhoto photo={homePhotos.studio} className="practice-round-photo"/></div></section>
    <section className="practice-section" aria-labelledby="studio-gallery-title"><div className="shell"><div className="practice-heading"><div><PracticeLabel>Inside the studio</PracticeLabel><h2 id="studio-gallery-title">Thoughtful in every detail.</h2></div><p>Explore the visual direction of a contemporary dental environment, from treatment spaces to equipment.</p></div><div className="practice-studio-gallery"><figure><PracticePhoto photo={homePhotos.studio} sizes="(max-width: 760px) 90vw, 48vw"/><figcaption><strong>Modern treatment spaces</strong><span>Considered environments for dental care.</span></figcaption></figure><figure><PracticePhoto photo={homePhotos.studioDetail} sizes="(max-width: 760px) 90vw, 38vw"/><figcaption><strong>Attention to detail</strong><span>Ask your dental professional about the equipment used for your care.</span></figcaption></figure></div></div></section>
    <section className="practice-section practice-white"><div className="shell practice-split"><div><PracticeLabel>Before you arrive</PracticeLabel><h2>A little preparation goes a long way.</h2><p>Let your dental practice know if you have specific access, communication or comfort needs. Confirm arrangements directly before traveling.</p></div><div className="practice-visit-list"><article><h3>Accessibility & comfort</h3><p>Ask about step-free access, seating, assistance and other accommodations you may need.</p></article><article><h3>Getting here</h3><p>Confirm the address, opening hours, parking and arrival instructions with your chosen practice.</p><PracticeLink href={routes.contact}>Contact & location</PracticeLink></article><article><h3>Your appointment</h3><p>Find out what to bring and how to prepare for your visit.</p><PracticeLink href={routes.newPatients}>New patient guide</PracticeLink></article></div></div></section>
    <PracticeClosing title="Take the first step." description="Explore appointment options and prepare for a more informed dental visit." secondary={{label:"Contact & location",href:routes.contact}}/>
  </PracticePage>;
}
