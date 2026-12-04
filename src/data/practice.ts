// Legacy homepage fields; public site identity lives in config/site.
import { site } from "@/config/site";
export const practice = {
  name: site.name,
  tagline: site.tagline,
  isDemo: site.isDemo,
  hero: {
    image: "https://images.pexels.com/photos/3762102/pexels-photo-3762102.jpeg?auto=compress&cs=tinysrgb&w=1600",
    alt: "Illustrative studio portrait of a smiling woman against a blue background",
    source: "https://www.pexels.com/photo/smiling-woman-with-both-hands-on-her-face-3762102/",
  },
} as const;

export const featuredTreatments = [
  { id: "general", name: "General dentistry", description: "Everyday care for your long-term oral health." },
  { id: "cosmetic", name: "Cosmetic dentistry", description: "A considered approach to the smile you want." },
  { id: "restorative", name: "Restorative dentistry", description: "Explore ways to restore comfort and function." },
] as const;
