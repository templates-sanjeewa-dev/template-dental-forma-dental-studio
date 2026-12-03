import { carePrinciples } from "@/data/home-content";

function BenefitIcon({ index }: { index: number }) {
  return (
    <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      {index === 0 ? <><path d="M20 11a8 8 0 0 1-8 8H5l2-4a8 8 0 1 1 13-4Z"/><path d="M9 11h6m-6 3h3"/></> :
       index === 1 ? <><rect x="5" y="4" width="14" height="16" rx="2"/><path d="M9 8h6m-6 4h6m-6 4h3"/></> :
       index === 2 ? <path d="M12 20 5 13C.5 8.5 7 3 12 8c5-5 11.5.5 7 5l-7 7Z"/> :
       <><path d="M12 3 5 6v6c0 4 3 7 7 9 4-2 7-5 7-9V6l-7-3Z"/><path d="m9 12 2 2 4-4"/></>}
    </svg>
  );
}

export default function Difference() {
  return (
    <div id="difference" className="benefit-grid" aria-label="Our approach to care">
      {carePrinciples.map((item, index) => (
        <article key={item.number} className={`benefit-card${index === 2 ? " benefit-featured" : ""}`}>
          <span className="benefit-icon"><BenefitIcon index={index} /></span>
          <div><h3>{item.title}</h3><p>{item.text}</p></div>
        </article>
      ))}
    </div>
  );
}
