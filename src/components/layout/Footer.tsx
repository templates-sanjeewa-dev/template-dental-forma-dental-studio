import Brand from "@/components/ui/Brand";
import Arrow from "@/components/ui/Arrow";
import { practice } from "@/data/practice";

const footerGroups = [
  { title: "The practice", links: [["Our approach", "#approach"], ["The Forma difference", "#difference"], ["Our team", "#team"], ["Inside the studio", "#studio"]] },
  { title: "Explore care", links: [["All treatments", "#treatments"], ["General dentistry", "#general"], ["Cosmetic dentistry", "#cosmetic"], ["Restorative dentistry", "#restorative"]] },
  { title: "Patient resources", links: [["New patients", "#new-patients"], ["Insurance & payment", "#insurance"], ["Journal", "#journal"], ["FAQs", "#faq"]] },
] as const;

export default function Footer() {
  return (
    <footer className="forma-footer">
      <div className="shell"><div className="footer-inner">
        <div className="footer-top">
          <div className="footer-brand"><Brand/><p>Modern dental care with a personal approach. Explore the Forma website concept.</p><a href="#visit" className="button footer-visit">Explore a visit <Arrow /></a></div>
          <nav className="footer-navigation" aria-label="Footer navigation">
            {footerGroups.map((group) => <div key={group.title}><h2>{group.title}</h2><ul>{group.links.map(([label, href]) => <li key={href}><a href={href}>{label}</a></li>)}</ul></div>)}
          </nav>
        </div>
        <div id="demo-notice" className="footer-notice">
          <div><h2>About this concept</h2><p>Forma Dental Studio is a fictional practice website demonstration, not a healthcare provider. Images and profiles are illustrative. There is no physical clinic, live appointment service or patient information collection on this site.</p></div>
          <div><h2>Privacy & accessibility</h2><p>Do not share personal or medical information here. This demonstration uses third-party hosted photography and is designed with keyboard navigation and responsive layouts in mind. Formal accessibility and privacy review is required before a real practice launch.</p></div>
        </div>
        <div className="footer-bottom"><span>© {practice.name} · Website concept</span><a href="#demo-notice">Demo information</a><a href="#main-content">Back to top <Arrow direction="right" /></a></div>
      </div></div>
    </footer>
  );
}
