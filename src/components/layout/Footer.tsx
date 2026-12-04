import Link from "next/link";
import Brand from "@/components/ui/Brand";
import { site } from "@/config/site";
import { phoneHref } from "@/lib/contact";
import { footerGroups, routes } from "@/data/routes";

export default function Footer() {
  const phone=phoneHref(site.contact.phone);
  return <footer className="fh-footer"><div className="shell">
    <div className="fh-footer-grid"><div className="fh-footer-brand"><Brand/><p>{site.tagline}</p>{phone&&<a href={phone}>{site.contact.phone}</a>}{site.contact.address&&<p className="vt-footer-address">{site.contact.address}</p>}</div><nav aria-label="Footer navigation">{footerGroups.map(group=><div key={group.title}><h2>{group.title}</h2><ul>{group.links.map(link=><li key={link.href}><Link href={link.href}>{link.label}</Link></li>)}</ul></div>)}</nav></div>
    {site.isDemo&&<div id="demo-notice" className="fh-footer-notice"><p>Portfolio demonstration only. {site.name} is fictional; photography is illustrative. No clinical services, real appointments or patient data collection.</p></div>}
    <div className="fh-footer-bottom"><span>© {site.name}</span><div className="site-footer-legal"><Link href={routes.privacy}>Privacy</Link><Link href={routes.accessibility}>Accessibility</Link><a href="#main-content">Back to top <span aria-hidden="true">↑</span></a></div></div>
  </div></footer>;
}
