// Fictional practice content and provisional stock imagery. See docs/ASSETS.md.
function photo(id: number, alt: string, sourceSlug: string) {
  return {
    image: `https://images.pexels.com/photos/${id}/pexels-photo-${id}.jpeg?auto=compress&cs=tinysrgb&w=1600`,
    alt,
    source: `https://www.pexels.com/photo/${sourceSlug}-${id}/`,
  };
}

export const homePhotos = {
  welcome: photo(6809645, "Illustrative modern dental clinic reception area", "a-dental-clinic-reception-desk"),
  general: photo(5622240, "A dental consultation with a patient looking in a mirror", "patient-and-dentist"),
  cosmetic: photo(20262732, "A woman smiling in soft indoor daylight; illustrative portrait", "portrait-of-a-woman-smiling"),
  restorative: photo(4269700, "Dental professional holding a dental model", "a-person-holding-a-teeth-model"),
  experience: photo(4269353, "Dental professional explaining a model during a consultation", "a-dentist-pointing-at-a-dental-model-while-talking-to-a-patient"),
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
  { number: "01", title: "Time to listen", text: "A conversation about your priorities, concerns and expectations before discussing treatment." },
  { number: "02", title: "Clarity at every step", text: "An understandable explanation of options, possible benefits, limitations and anticipated costs." },
  { number: "03", title: "Comfort comes first", text: "Space to ask questions, discuss dental anxiety and agree on an approach that works for you." },
  { number: "04", title: "Care with a long view", text: "A focus on prevention, oral health and treatment decisions suited to your individual needs." },
] as const;

// Role-based examples deliberately avoid invented names, credentials or employment claims.
export const sampleTeam = [
  {
    id: "general-care",
    role: "General & preventive care",
    title: "Your everyday dental partner.",
    description: "A sample clinician profile focused on routine visits, prevention and long-term oral health.",
    photo: homePhotos.dentistOne,
  },
  {
    id: "cosmetic-care",
    role: "Cosmetic & restorative care",
    title: "A considered approach to your smile.",
    description: "A sample clinician profile focused on discussing smile goals, function and suitable treatment options.",
    photo: homePhotos.dentistTwo,
  },
] as const;
