import Link from "next/link";
import type { Treatment, TreatmentCategory, TreatmentSection, TreatmentStep, TreatmentFaq } from "@/data/treatments";
import { categoryInfo, getCategoryTreatments, getRelatedTreatments, treatmentPath, consultationSteps, commonTreatmentFaqs } from "@/data/treatments";
import { routes } from "@/data/routes";
import { PracticePage, PracticeBreadcrumb, PracticeLabel, PracticePhoto, PracticeLink, PracticeClosing, SmileMark } from "@/components/pages/PracticeEditorial";

export function TreatmentCategoryBlock({category}:{category:TreatmentCategory}){
  const info=categoryInfo[category];
  const items=getCategoryTreatments(category);
  return <section id={info.id} className="tx-category" aria-labelledby={info.id+"-title"}>
    <div className="tx-category-visual">
      <PracticePhoto photo={info.photo} className="tx-category-photo" sizes="(max-width: 760px) 90vw, (max-width: 1440px) 45vw, 620px"/>
      <div className="tx-category-caption"><PracticeLabel>{category} dentistry</PracticeLabel><h2 id={info.id+"-title"}>{info.title}.</h2><p>{info.description}</p></div>
    </div>
    <div className="tx-category-links">
      {items.map((item,i)=><Link key={item.slug} href={treatmentPath(item.slug)} className="tx-treatment-row"><span className="tx-row-number">0{i+1}</span><span className="tx-row-copy"><strong>{item.title}</strong><span>{item.description}</span></span><span className="tx-row-arrow" aria-hidden="true">↗</span></Link>)}
    </div>
  </section>;
}

function DetailSection({id,label,content}:{id:string;label:string;content:TreatmentSection}){
  return <section className="tx-detail-section" id={id} aria-labelledby={id+"-title"}>
    <PracticeLabel>{label}</PracticeLabel><h2 id={id+"-title"}>{content.title}</h2>
    {content.paragraphs.map((p,i)=><p key={i}>{p}</p>)}
    {Boolean(content.points?.length)&&<ul className="tx-topic-list">{content.points?.map(point=><li key={point}>{point}</li>)}</ul>}
  </section>;
}
function Steps({steps,custom}:{steps:readonly TreatmentStep[];custom:boolean}){
  return <section id="process" className="tx-detail-section" aria-labelledby="process-title">
    <PracticeLabel>{custom?"Treatment journey":"Planning your care"}</PracticeLabel>
    <h2 id="process-title">{custom?"What to expect.":"Start with a conversation."}</h2>
    <ol className="tx-step-list">{steps.map((step,i)=><li key={step.title}><span>{String(i+1).padStart(2,"0")}</span><div><h3>{step.title}</h3><p>{step.description}</p></div></li>)}</ol>
  </section>;
}
function FAQs({items}:{items:readonly TreatmentFaq[]}){
  return <section id="questions" className="tx-detail-section" aria-labelledby="questions-title">
    <PracticeLabel>Helpful answers</PracticeLabel><h2 id="questions-title">Common questions.</h2>
    <div className="tx-faqs">{items.map(item=><details key={item.question}><summary>{item.question}<span aria-hidden="true" className="tx-plus"/></summary><p>{item.answer}</p></details>)}</div>
  </section>;
}
export function UrgentCareBanner(){
  return <aside className="tx-urgent"><div><p className="tx-urgent-label">Need urgent dental care?</p><p>For pain, injury or sudden dental concerns, find guidance on the next step.</p></div><PracticeLink href={routes.emergency}>Emergency dentistry</PracticeLink></aside>;
}
export function TreatmentDetail({treatment}:{treatment:Treatment}){
  const content=treatment.content;
  const related=getRelatedTreatments(treatment);
  const steps=content?.process?.length?content.process:consultationSteps;
  const faqs=content?.faqs?.length?content.faqs:commonTreatmentFaqs;
  const sections=[
    {id:"overview",label:"Overview"},
    ...(content?.suitability?[{id:"suitability",label:"Suitability"}]:[]),
    {id:"process",label:content?.process?.length?"Treatment process":"Planning your care"},
    ...(content?.benefitsAndLimitations?[{id:"benefits-risks",label:"Benefits & limitations"}]:[]),
    ...(content?.recovery?[{id:"recovery",label:"Recovery & care"}]:[]),
    {id:"costs",label:"Costs & insurance"},
    {id:"questions",label:"Common questions"},
    ...(content?.sources?.length?[{id:"reading",label:"Further reading"}]:[]),
    ...(related.length?[{id:"related",label:"Related care"}]:[]),
  ];
  return <PracticePage className="tx-page tx-detail">
    <section className="practice-hero tx-detail-hero"><div className="shell">
      <PracticeBreadcrumb title={treatment.title} parent={{label:"Treatments",href:routes.treatments}}/>
      <div className="tx-hero-grid"><div><PracticeLabel>{treatment.category} dentistry</PracticeLabel><h1>{treatment.title}.</h1><p className="practice-lead">{treatment.description}</p><div className="tx-actions"><PracticeLink href={routes.book} button>Plan a consultation</PracticeLink><PracticeLink href={routes.treatments}>All treatments</PracticeLink></div></div><div className="tx-hero-art"><PracticePhoto photo={treatment.photo} className="tx-hero-photo" priority/><SmileMark className="tx-hero-mark"/></div></div>
    </div></section>
    <div className="tx-content-bg"><div className="shell tx-detail-grid">
      <aside className="tx-sidebar"><nav aria-label="On this page" className="tx-toc"><p>On this page</p><ul>{sections.map(section=><li key={section.id}><a href={"#"+section.id}>{section.label}</a></li>)}</ul></nav><div className="tx-sidebar-card"><h2>Not sure where to start?</h2><p>Explore what a first visit could involve.</p><PracticeLink href={routes.newPatients}>New patient guide</PracticeLink></div></aside>
      <div className="tx-detail-content">
        <DetailSection id="overview" label="Understand your care" content={content?.overview??{title:"What to discuss.",paragraphs:[treatment.description,"An individual dental assessment helps you understand the options appropriate for your needs."],points:treatment.topics}}/>
        {content?.suitability&&<DetailSection id="suitability" label="Individual assessment" content={content.suitability}/>}
        <Steps steps={steps} custom={Boolean(content?.process?.length)}/>
        {content?.secondaryPhoto&&<PracticePhoto photo={content.secondaryPhoto} className="tx-secondary-photo" sizes="(max-width: 760px) 90vw, (max-width: 1440px) 60vw, 850px"/>}
        {content?.benefitsAndLimitations&&<DetailSection id="benefits-risks" label="Make an informed decision" content={content.benefitsAndLimitations}/>}
        {content?.recovery&&<DetailSection id="recovery" label="After your visit" content={content.recovery}/>}
        <DetailSection id="costs" label="Clear information" content={content?.costs??{title:"Understand the cost of care.",paragraphs:["Ask your dental practice for an estimate of the proposed treatment, what is included, and how your insurance benefits may apply. Discuss alternatives and payment arrangements before making a decision."]}}/>
        <PracticeLink href={routes.insurance}>Explore insurance & financing</PracticeLink>
        <FAQs items={faqs}/>
        {Boolean(content?.sources?.length)&&<section id="reading" className="tx-detail-section tx-reading" aria-labelledby="reading-title"><PracticeLabel>Patient education</PracticeLabel><h2 id="reading-title">Further reading.</h2><p>Explore independent patient information. This page provides general education and is not a substitute for individual dental advice.</p><ul>{content?.sources?.map(source=><li key={source.url}><a href={source.url}>{source.label} <span aria-hidden="true">↗</span></a></li>)}</ul></section>}
      </div>
    </div></div>
    {related.length>0&&<section className="practice-section tx-related" id="related" aria-labelledby="related-title"><div className="shell"><div className="practice-heading"><div><PracticeLabel>Explore your options</PracticeLabel><h2 id="related-title">Related care.</h2></div><p>Find out more about other treatment options to discuss with a dental professional.</p></div><div className="tx-related-grid">{related.map(item=><article key={item.slug}><PracticeLabel>{item.category} dentistry</PracticeLabel><h3>{item.title}</h3><p>{item.description}</p><PracticeLink href={treatmentPath(item.slug)}>Explore treatment<span className="fh-visually-hidden">: {item.title}</span></PracticeLink></article>)}</div></div></section>}
    <div className="shell"><UrgentCareBanner/></div>
    <PracticeClosing title="Find the right care for you." description="Start with your questions and discuss the options available for your individual dental health." secondary={{label:"Explore all treatments",href:routes.treatments}}/>
  </PracticePage>;
}
