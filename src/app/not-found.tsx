import Link from "next/link";
import { routes } from "@/data/routes";
export default function NotFound(){return <div className="shell site-not-found"><p className="site-eyebrow">404 / Page not found</p><h1>Let’s get you back on track.</h1><p>This page could not be found. Explore our treatments or return home.</p><Link href={routes.home} className="fh-button">Back to home ↗</Link></div>;}
