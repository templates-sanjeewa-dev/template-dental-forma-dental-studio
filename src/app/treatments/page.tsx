import type { Metadata } from "next";
import { PracticePage, PracticeBreadcrumb, PracticeLabel, PracticePhoto, PracticeLink, PracticeClosing, SmileMark } from "@/components/pages/PracticeEditorial";
import { TreatmentCategoryBlock, UrgentCareBanner } from "@/components/treatments/TreatmentEditorial";
import { categoryInfo, treatmentCategories } from "@/data/treatments";
import { routes } from "@/data/routes";
import { homePhotos } from "@/data/home-content";

export const metadata: Metadata={title:"Dental treatments",description:"Explore general, cosmetic and restorative dentistry, and learn how to prepare for a dental consultation."};

export default function TreatmentsPage(){
  return <PracticePage className="tx-page tx-overview">
    <section className="practice-hero"><div className="shell">
      <PracticeBreadcrumb title="Treatments"/>
      <div className="tx-hero-grid"><div><PracticeLabel>Our treatments</PracticeLabel><h1>Care for every <em>kind of smile.</em></h1><p className="practice-lead">From everyday oral health to the appearance and function of your smile, explore care options and find out what to discuss with your dental team.</p><div className="tx-actions"><PracticeLink href={routes.book} button>Plan your visit</PracticeLink><PracticeLink href="#care-categories">Explore treatments</PracticeLink></div></div><div className="tx-hero-art"><PracticePhoto photo={homePhotos.experience} className="tx-hero-photo" priority/><SmileMark className="tx-hero-mark"/></div></div>
    </div></section>
    <nav className="tx-category-nav" aria-label="Treatment categories"><div className="shell tx-category-nav-inner">{treatmentCategories.map((category,i)=><a key={category} href={"#"+categoryInfo[category].id}><span>0{i+1}</span><strong>{category} dentistry</strong><span aria-hidden="true">↓</span></a>)}</div></nav>
    <section id="care-categories" className="practice-section practice-white tx-categories" aria-labelledby="care-title"><div className="shell"><div className="practice-heading"><div><PracticeLabel>Find your starting point</PracticeLabel><h2 id="care-title">Explore your care options.</h2></div><p>Choose a treatment to learn more. Suitability depends on an individual dental assessment.</p></div>{treatmentCategories.map(category=><TreatmentCategoryBlock key={category} category={category}/>)}<UrgentCareBanner/></div></section>
    <section className="practice-section practice-sage"><div className="shell practice-split"><div><PracticeLabel>Informed decisions</PracticeLabel><h2>Not sure what you need?</h2><p>You do not have to choose a procedure before speaking with a dentist. A first visit is an opportunity to discuss your needs, understand your options and ask about costs.</p><PracticeLink href={routes.newPatients}>What to expect at your first visit</PracticeLink><PracticeLink href={routes.insurance}>Insurance & financing</PracticeLink></div><PracticePhoto photo={homePhotos.general} className="practice-round-photo"/></div></section>
    <PracticeClosing title="Your smile. Your next step." description="Explore a visit and prepare for a conversation about your care." secondary={{label:"Patient resources",href:routes.resources}}/>
  </PracticePage>;
}
