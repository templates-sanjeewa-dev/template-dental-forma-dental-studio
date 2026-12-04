import Brand from "@/components/ui/Brand";

const groups = [{title:"The practice",links:[["Our approach","#approach"],["Our team","#team"],["The studio","#studio"]]},{title:"Explore care",links:[["All treatments","#treatments"],["General dentistry","#general"],["Cosmetic dentistry","#cosmetic"],["Restorative dentistry","#restorative"]]},{title:"Patient resources",links:[["New patients","#new-patients"],["Insurance & payment","#insurance"],["Common questions","#faq"],["Appointment preview","#visit"]]}];

export default function Footer() {
  return <footer className="fh-footer"><div className="shell">
    <div className="fh-footer-grid"><div className="fh-footer-brand"><Brand/><p>Dentistry, thoughtfully reimagined.</p></div><nav aria-label="Footer navigation">{groups.map(group=><div key={group.title}><h2>{group.title}</h2><ul>{group.links.map(([label,href])=><li key={href}><a href={href}>{label}</a></li>)}</ul></div>)}</nav></div>
    <div id="demo-notice" className="fh-footer-notice"><h2>About this concept</h2><p>Forma Dental Studio is a fictional portfolio website, not a healthcare provider. All images and profiles are illustrative. No physical clinic, real appointments or patient data collection. Photography is hosted by a third party; a real practice requires appropriate rights, privacy and accessibility review.</p></div>
    <div className="fh-footer-bottom"><span>© Forma Dental Studio · Website concept</span><a href="#main-content">Back to top <span aria-hidden="true">↑</span></a></div>
  </div></footer>;
}
