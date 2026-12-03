// Fictional practice content for the portfolio demonstration.
export const practice = {
  name: "Forma Dental Studio",
  tagline: "Dentistry, thoughtfully reimagined.",
  isDemo: true,
  hero: {
    image: "https://images.pexels.com/photos/6812479/pexels-photo-6812479.jpeg?auto=compress&cs=tinysrgb&w=1600",
    alt: "Illustrative photograph of a contemporary dental treatment room with a dental chair and equipment",
    source: "https://www.pexels.com/photo/photo-of-a-dental-chair-6812479/",
  },
} as const;

export const featuredTreatments = [
  { id: "general", name: "General dentistry", description: "Everyday care for your long-term oral health." },
  { id: "cosmetic", name: "Cosmetic dentistry", description: "A considered approach to the smile you want." },
  { id: "restorative", name: "Restorative dentistry", description: "Explore ways to restore comfort and function." },
] as const;
