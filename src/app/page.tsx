import Header from "@/components/layout/Header";
import Hero from "@/components/home/Hero";
import Arrow from "@/components/ui/Arrow";
import { featuredTreatments, practice } from "@/data/practice";
import "@/styles/home.css";

export default function Home() {
  return (
    <>
      <a className="skip-link" href="#main-content">Skip to content</a>
      <Header />
      <main id="main-content">
        <Hero />
        <section id="approach" className="approach-band" aria-labelledby="approach-title">
          <div className="shell approach-inner">
            <div><p className="eyebrow">01 / OUR APPROACH</p><h2 id="approach-title">Care with intention.</h2></div>
            <p>Thoughtful conversations, clear information and an experience centered on the person behind every smile.</p>
            <span className="approach-note">PERSONALIZED CARE<br/>PATIENT-FIRST DESIGN</span>
          </div>
        </section>
        <section id="treatments" className="shell preview-section" aria-labelledby="treatments-title">
          <div className="section-heading"><div><p className="eyebrow">02 / EXPLORE CARE</p><h2 id="treatments-title">Dentistry designed <em>around you.</em></h2></div><p>A preview of the treatment categories planned for the full Forma concept.</p></div>
          <div className="treatment-preview-grid">
            {featuredTreatments.map((item, index) => <article id={item.id} key={item.id} className="treatment-preview"><p className="eyebrow">0{index + 1} / CARE</p><h3>{item.name}</h3><p>{item.description}</p></article>)}
          </div>
        </section>
        <section id="visit" className="shell visit-preview" aria-labelledby="visit-title">
          <div className="visit-panel"><div><p className="eyebrow">YOUR FIRST VISIT</p><h2 id="visit-title">A healthier smile starts <em>with a conversation.</em></h2><p>This fictional practice is a website demonstration. The appointment experience will be added in a later stage; no appointments or patient details are accepted.</p></div><a href="#main-content" className="button button-outline">Back to top <Arrow direction="right" /></a></div>
        </section>
      </main>
      <footer className="shell stage-footer"><span>© {practice.name} · Website concept</span><span>Fictional practice. Illustrative content only.</span></footer>
    </>
  );
}
