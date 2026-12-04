// One full service detail is enough to demonstrate the reusable treatment layout.
// The allowlist applies only when site.isDemo is true.
const treatmentPreviews: readonly string[] = ["general-dentistry"];

export function isDemoTreatmentPreview(slug: string): boolean {
  return treatmentPreviews.includes(slug);
}
