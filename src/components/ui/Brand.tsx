import Link from "next/link";

export default function Brand() {
  return (
    <Link className="brand" href="/" aria-label="Forma Dental Studio home">
      <span className="brand-type">
        <span className="brand-word">forma<span>.</span></span>
        <span className="brand-label">DENTAL STUDIO</span>
      </span>
    </Link>
  );
}
