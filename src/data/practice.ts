// Fictional practice content for the portfolio demonstration.
export const practice = {
  name: "Forma Dental Studio",
  tagline: "Dentistry, thoughtfully reimagined.",
  isDemo: true,
  hero: {
    image: "https://images.pexels.com/photos/3884101/pexels-photo-3884101.jpeg?auto=compress&cs=tinysrgb&w=1600",
    alt: "Illustrative photograph of a dentist talking with a patient in a dental clinic",
    source: "https://www.pexels.com/photo/cheerful-young-female-dentist-talking-with-patient-in-modern-clinic-3884101/",
  },
} as const;

export const featuredTreatments = [
  { id: "general", name: "General dentistry", description: "Everyday care for your long-term oral health." },
  { id: "cosmetic", name: "Cosmetic dentistry", description: "A considered approach to the smile you want." },
  { id: "restorative", name: "Restorative dentistry", description: "Explore ways to restore comfort and function." },
] as const;
