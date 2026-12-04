// Public content only. Never place secrets or patient information here.
export type PracticeDetails = {
  name: string;
  wordmark: string;
  descriptor: string;
  tagline: string;
  description: string;
  isDemo: boolean;
  contact: {
    phone: string | null;
    email: string | null;
    address: string | null;
    hours: readonly { day: string; hours: string }[];
    hoursNote: string | null;
    directionsUrl: string | null;
    parking: string | null;
    accessibility: string | null;
    arrivalNote: string | null;
    emergencyPhone: string | null;
    afterHours: string | null;
    offersUrgentCare: boolean;
  };
  financial: {
    insuranceNetworks: readonly { name:string; note?:string }[];
    paymentMethods: readonly string[];
    financingOptions: readonly { name:string; description:string; url?:string }[];
  };
  integrations: {
    booking: string | null;
    newPatientBooking: string | null;
    existingPatientBooking: string | null;
    patientPortal: string | null;
    forms: string | null;
    payment: string | null;
    bookingProvider: string | null;
    bookingMode: "scheduling" | "request";
    approvedOrigins: readonly string[];
  };
};

export const site: PracticeDetails = {
  name: "Forma Dental Studio",
  wordmark: "forma",
  descriptor: "DENTAL STUDIO",
  tagline: "Dentistry, thoughtfully reimagined.",
  description: "Thoughtful, patient-centered general and cosmetic dentistry.",
  isDemo: true,
  contact: {
    phone: null, email: null, address: null, hours: [], hoursNote: null,
    directionsUrl: null, parking: null, accessibility: null, arrivalNote: null,
    emergencyPhone: null, afterHours: null, offersUrgentCare: false,
  },
  financial: { insuranceNetworks: [], paymentMethods: [], financingOptions: [] },
  integrations: {
    booking: null, newPatientBooking: null, existingPatientBooking: null,
    patientPortal: null, forms: null, payment: null,
    bookingProvider: null, bookingMode: "scheduling", approvedOrigins: [],
  },
};
