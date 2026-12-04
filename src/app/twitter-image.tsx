import { shareImage } from "@/lib/share-image";
import { site } from "@/config/site";

export const alt = site.name + (site.isDemo ? " — fictional dental practice website concept" : "");
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function Image() {
  return shareImage();
}
