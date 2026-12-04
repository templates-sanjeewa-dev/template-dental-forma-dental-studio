// Verified provider profiles belong here after client onboarding.
// No stock portrait is presented as a named dentist or licensed provider.
export type DentistProfile = {
  slug: string;
  name: string;
  role: string;
  biography: string;
  credentials: readonly string[];
  photo?: {image:string;alt:string};
};
export const dentistProfiles: readonly DentistProfile[] = [];
export function getDentist(slug: string) { return dentistProfiles.find(profile=>profile.slug===slug); }
