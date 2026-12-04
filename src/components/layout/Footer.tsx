import Brand from "@/components/ui/Brand";

const groups = [{title:"The practice",links:[["Our approach","#approach"],["Our team","#team"],["The studio","#studio"]]},{title:"Explore care",links:[["All treatments","#treatments"],["General dentistry","#general"],["Cosmetic dentistry","#cosmetic"],["Restorative dentistry","#restorative"]]},{title:"Patient resources",links:[["New patients","#new-patients"],["Insurance & payment","#insurance"],["Common questions","#faq"],["Appointments","#visit"]]}];

export default function Footer() {
  return <footer className="fh-footer"><div className="shell">
    <div className="fh-footer-grid"><div className="fh-footer-brand"><Brand/><p>Dentistry, thoughtfully reimagined.</p></div><nav aria-label="Footer navigation">{groups.map(group=><div key={group.title}><h2>{group.title}</h2><ul>{group.links.map(([label,href])=><li key={href}><a href={href}>{label}</a></li>)}</ul></div>)}</nav></div>
    <div id="demo-notice" className="fh-footer-notice"><p>Portfolio demonstration only. Forma Dental Studio is fictional; photography is illustrative. No clinical services, real appointments or patient data collection.</p></div>
    <div className="fh-footer-bottom"><span>© Forma Dental Studio</span><a href="#main-content">Back to top <span aria-hidden="true">↑</span></a></div>
  </div></footer>;
}
