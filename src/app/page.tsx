import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import { Hero, Treatments, Approach, Team, PatientGuide, Studio, Stories, Questions, Appointment } from "@/components/home/EditorialHome";
import "@/styles/forma-home.css";

export default function Home() {
  return (
    <>
      <a className="skip-link" href="#main-content">Skip to content</a>
      <Header />
      <main id="main-content" tabIndex={-1}>
        <Hero />
        <Treatments />
        <Approach />
        <Team />
        <PatientGuide />
        <Studio />
        <Stories />
        <Questions />
        <Appointment />
      </main>
      <Footer />
    </>
  );
}
