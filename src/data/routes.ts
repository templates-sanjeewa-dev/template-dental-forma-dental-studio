// Stable public URLs shared by navigation, pages and future CMS content.
export const routes = {
  home: "/", about: "/about", team: "/team", studio: "/studio", treatments: "/treatments",
  general: "/treatments/general-dentistry", exams: "/treatments/exams-cleanings",
  cosmetic: "/treatments/cosmetic-dentistry", whitening: "/treatments/teeth-whitening",
  veneers: "/treatments/veneers", aligners: "/treatments/clear-aligners",
  restorative: "/treatments/restorative-dentistry", crowns: "/treatments/crowns-bridges",
  implants: "/treatments/dental-implants", emergency: "/emergency",
  newPatients: "/new-patients", insurance: "/insurance-financing", resources: "/patient-resources",
  contact: "/contact", book: "/book", journal: "/journal", privacy: "/privacy", accessibility: "/accessibility",
} as const;

export type NavLink = { label: string; href: string };
export type NavGroup = { label: string; columns: readonly { title: string; links: readonly NavLink[] }[] };
export const navGroups: readonly NavGroup[] = [
  { label: "About", columns: [{ title: "The practice", links: [{label:"About Forma",href:routes.about},{label:"Our team",href:routes.team},{label:"The studio",href:routes.studio}] }] },
  { label: "Treatments", columns: [
    { title: "General care", links: [{label:"All treatments",href:routes.treatments},{label:"General dentistry",href:routes.general},{label:"Exams & cleanings",href:routes.exams},{label:"Emergency care",href:routes.emergency}] },
    { title: "Cosmetic care", links: [{label:"Cosmetic dentistry",href:routes.cosmetic},{label:"Teeth whitening",href:routes.whitening},{label:"Porcelain veneers",href:routes.veneers},{label:"Clear aligners",href:routes.aligners}] },
    { title: "Restorative care", links: [{label:"Restorative dentistry",href:routes.restorative},{label:"Crowns & bridges",href:routes.crowns},{label:"Dental implants",href:routes.implants}] },
  ] },
  { label: "Patients", columns: [{ title: "Patient information", links: [{label:"New patients",href:routes.newPatients},{label:"Insurance & financing",href:routes.insurance},{label:"Patient resources",href:routes.resources},{label:"Dental journal",href:routes.journal},{label:"Common questions",href:"/#faq"}] }] },
];
export const footerGroups = [
  { title:"The practice", links:[{label:"About Forma",href:routes.about},{label:"Our team",href:routes.team},{label:"The studio",href:routes.studio},{label:"Contact",href:routes.contact}] },
  { title:"Explore care", links:[{label:"All treatments",href:routes.treatments},{label:"General dentistry",href:routes.general},{label:"Cosmetic dentistry",href:routes.cosmetic},{label:"Restorative dentistry",href:routes.restorative},{label:"Emergency care",href:routes.emergency}] },
  { title:"Patient resources", links:[{label:"New patients",href:routes.newPatients},{label:"Insurance & financing",href:routes.insurance},{label:"Patient resources",href:routes.resources},{label:"Dental journal",href:routes.journal},{label:"Appointments",href:routes.book}] },
] as const;

export const treatmentHref = { general: routes.general, cosmetic: routes.cosmetic, restorative: routes.restorative } as const;
