import type { Metadata } from "next";
import { Inter, Manrope } from "next/font/google";
import "./globals.css";
import "@/styles/forma-home.css";
import "@/styles/site.css";
import "@/styles/home-final.css";
import "@/styles/practice.css";
import "@/styles/treatments.css";
import "@/styles/patients.css";
import "@/styles/visit.css";
import "@/styles/booking.css";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import { site } from "@/config/site";

const sans = Inter({ variable: "--font-sans", subsets: ["latin"], display: "swap" });
const heading = Manrope({ variable: "--font-heading", subsets: ["latin"], display: "swap" });

export const metadata: Metadata = {
  title: { default: site.name+" | "+site.tagline, template: "%s | "+site.name },
  description: site.description,
  robots: { index: false, follow: false },
  icons: { icon: "/brand/forma-icon.svg" },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return <html lang="en-US" data-scroll-behavior="smooth" className={`${sans.variable} ${heading.variable}`}><body><a className="skip-link" href="#main-content">Skip to content</a><Header/><main id="main-content" tabIndex={-1}>{children}</main><Footer/></body></html>;
}
