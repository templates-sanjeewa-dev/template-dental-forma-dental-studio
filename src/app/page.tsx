import Header from "@/components/layout/Header";
import Hero from "@/components/home/Hero";
import Welcome from "@/components/home/Welcome";
import Treatments from "@/components/home/Treatments";
import Difference from "@/components/home/Difference";
import Team from "@/components/home/Team";
import Studio from "@/components/home/Studio";
import SmileFeature from "@/components/home/SmileFeature";
import Arrow from "@/components/ui/Arrow";
import { practice } from "@/data/practice";
import "@/styles/home.css";
import "@/styles/home-editorial.css";

export default function Home() {
  return (
    <>
      <a className="skip-link" href="#main-content">Skip to content</a>
      <Header />
      <main id="main-content">
        <Hero />
        <Welcome />
        <Treatments />
        <Difference />
        <Team />
        <Studio />
        <SmileFeature />
        <section id="visit" className="shell visit-preview" aria-labelledby="visit-title">
          <div className="visit-panel"><div><p className="eyebrow">YOUR FIRST VISIT</p><h2 id="visit-title">A healthier smile starts <em>with a conversation.</em></h2><p>This fictional practice is a website demonstration. The appointment experience will be added in a later stage; no appointments or patient details are accepted.</p></div><a href="#main-content" className="button button-outline">Back to top <Arrow direction="right" /></a></div>
        </section>
      </main>
      <footer className="shell stage-footer"><span>© {practice.name} · Website concept</span><span>Fictional practice. Illustrative content only.</span></footer>
    </>
  );
}
