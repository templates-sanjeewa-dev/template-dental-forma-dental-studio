// Fictional practice content and provisional stock imagery. See docs/ASSETS.md.
function photo(id: number, alt: string, sourceSlug: string) {
  return {
    image: `https://images.pexels.com/photos/${id}/pexels-photo-${id}.jpeg?auto=compress&cs=tinysrgb&w=1600`,
    alt,
    source: `https://www.pexels.com/photo/${sourceSlug}-${id}/`,
  };
}

export const homePhotos = {
  welcome: photo(6812453, "A modern dental treatment room with a dental chair and equipment", "a-dental-equipment-in-the-clinic"),
  hero: photo(7622735, "A smiling woman in a beige sweater against a neutral studio background", "photo-of-a-beautiful-woman-smiling"),
  closing: photo(5885674, "A smiling woman looking to the side against a warm beige background", "smiling-young-ethnic-woman-looking-away-in-beige-studio"),
  team: photo(37458081, "Two dental professionals standing in a modern clinic", "friendly-dental-professionals-in-modern-clinic"),
  general: photo(3884101, "A dental professional speaking with a patient during a consultation", "cheerful-young-female-dentist-talking-with-patient-in-modern-clinic"),
  cosmetic: photo(16459028, "A smiling woman in a beige turtleneck against a plain studio background", "portrait-of-a-woman"),
  restorative: photo(4269700, "Dental professional holding a dental model", "a-person-holding-a-teeth-model"),
  experience: photo(3845757, "A dental professional explaining a dental model to a patient", "cheerful-young-female-dentist-discussing-tooth-structure-with-client"),
  dentistOne: photo(6627836, "Illustrative portrait of a dental professional in teal scrubs", "portrait-of-smiling-dentist-in-clinic"),
  dentistTwo: photo(31043312, "Illustrative portrait of a dental professional in dark scrubs", "professional-female-dentist-in-black-scrubs"),
  studio: photo(6812480, "Illustrative modern dental treatment room and equipment", "dental-chair-and-equipment-in-a-clinic"),
  studioDetail: photo(4269264, "Illustrative dental chair and clinic interior", "a-dental-chair-in-a-clinic"),
  smile: photo(4554000, "Natural smiling portrait in soft light; not a treatment result", "close-up-photo-of-a-smiling-woman"),
} as const;

export const treatmentDetails = {
  general: { photo: homePhotos.general, services: ["Exams & cleanings", "Preventive care", "Emergency assessment"] },
  cosmetic: { photo: homePhotos.cosmetic, services: ["Teeth whitening", "Porcelain veneers", "Clear aligners"] },
  restorative: { photo: homePhotos.restorative, services: ["Tooth-colored fillings", "Crowns & bridges", "Dental implants"] },
} as const;

export const carePrinciples = [
  { number: "01", title: "We listen first", text: "Time to discuss your concerns and what matters most to you." },
  { number: "02", title: "Clear information", text: "Understand your options, costs and next steps before deciding." },
  { number: "03", title: "Comfort comes first", text: "Discuss dental anxiety and find an approach that suits you." },
  { number: "04", title: "Personalized care", text: "Treatment decisions based on your individual oral health needs." },
] as const;

// Role-based examples deliberately avoid invented names, credentials or employment claims.
export const sampleTeam = [
  {
    id: "general-care",
    role: "General & preventive care",
    title: "Your everyday dental partner.",
    description: "Sample role focused on routine visits, prevention and long-term oral health.",
    photo: homePhotos.dentistOne,
  },
  {
    id: "cosmetic-care",
    role: "Cosmetic & restorative care",
    title: "A considered approach to your smile.",
    description: "Sample role focused on smile goals, function and suitable treatment options.",
    photo: homePhotos.dentistTwo,
  },
] as const;
