import type { Metadata } from "next";
import { DM_Sans, Instrument_Serif } from "next/font/google";
import "./globals.css";

const sans = DM_Sans({ variable: "--font-sans", subsets: ["latin"], display: "swap" });
const serif = Instrument_Serif({ variable: "--font-serif", weight: "400", style: ["normal", "italic"], subsets: ["latin"], display: "swap" });

export const metadata: Metadata = {
  title: { default: "Forma Dental Studio | Dentistry, thoughtfully reimagined", template: "%s | Forma Dental Studio" },
  description: "A fictional premium dental practice website concept, exploring a thoughtful, patient-centered approach to general and cosmetic dentistry.",
  robots: { index: false, follow: false },
  icons: { icon: "/brand/forma-icon.svg" },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return <html lang="en-US" className={`${sans.variable} ${serif.variable}`}><body>{children}</body></html>;
}
