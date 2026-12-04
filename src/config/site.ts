// Public content only. Never place secrets or patient information here.
export type PracticeDetails = {
  name: string;
  wordmark: string;
  descriptor: string;
  tagline: string;
  description: string;
  isDemo: boolean;
  contact: { phone: string | null; address: string | null; hours: readonly { day: string; hours: string }[] };
  financial: {
    insuranceNetworks: readonly { name:string; note?:string }[];
    paymentMethods: readonly string[];
    financingOptions: readonly { name:string; description:string; url?:string }[];
  };
  integrations: { booking: string | null; patientPortal: string | null; forms: string | null; payment: string | null };
};

export const site: PracticeDetails = {
  name: "Forma Dental Studio",
  wordmark: "forma",
  descriptor: "DENTAL STUDIO",
  tagline: "Dentistry, thoughtfully reimagined.",
  description: "Thoughtful, patient-centered general and cosmetic dentistry.",
  isDemo: true,
  contact: { phone: null, address: null, hours: [] },
  financial: { insuranceNetworks: [], paymentMethods: [], financingOptions: [] },
  integrations: { booking: null, patientPortal: null, forms: null, payment: null },
};
