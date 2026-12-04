import Link from "next/link";
import { site } from "@/config/site";
import { routes } from "@/data/routes";

export default function Brand() {
  return <Link className="brand" href={routes.home} aria-label={site.name+" home"}><span className="brand-type"><span className="brand-word">{site.wordmark}<span>.</span></span><span className="brand-label">{site.descriptor}</span></span></Link>;
}
