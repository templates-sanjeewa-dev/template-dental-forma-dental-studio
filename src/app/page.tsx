import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import Hero from "@/components/home/Hero";
import Welcome from "@/components/home/Welcome";
import Treatments from "@/components/home/Treatments";
import Difference from "@/components/home/Difference";
import Team from "@/components/home/Team";
import Studio from "@/components/home/Studio";
import SmileFeature from "@/components/home/SmileFeature";
import NewPatients from "@/components/home/NewPatients";
import Insurance from "@/components/home/Insurance";
import Journal from "@/components/home/Journal";
import PatientFaq from "@/components/home/PatientFaq";
import Appointment from "@/components/home/Appointment";
import "@/styles/home.css";
import "@/styles/home-editorial.css";
import "@/styles/home-resources.css";

export default function Home() {
  return (
    <>
      <a className="skip-link" href="#main-content">Skip to content</a>
      <Header />
      <main id="main-content" tabIndex={-1}>
        <Hero />
        <Welcome />
        <Treatments />
        <Difference />
        <Team />
        <Studio />
        <SmileFeature />
        <NewPatients />
        <Insurance />
        <Journal />
        <PatientFaq />
        <Appointment />
      </main>
      <Footer />
    </>
  );
}
