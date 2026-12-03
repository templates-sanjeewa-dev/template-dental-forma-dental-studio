// Original diagram-style illustrations, not clinical or anatomical guidance.
type ServiceKind = "general" | "cosmetic" | "restorative";

export default function ServiceIllustration({ kind }: { kind: ServiceKind }) {
  return (
    <svg className="service-illustration" viewBox="0 0 320 220" fill="none" aria-hidden="true" focusable="false">
      <ellipse cx="160" cy="191" rx="82" ry="12" fill="#173451" opacity=".07"/>
      {kind === "general" ? <>
        <rect x="98" y="19" width="124" height="165" rx="62" fill="#DCE5F0" opacity=".65"/>
        <g transform="rotate(-15 160 110)">
          <rect x="150" y="72" width="24" height="118" rx="12" fill="#739AB7"/>
          <rect x="144" y="28" width="36" height="60" rx="15" fill="#173451"/>
          <path d="M151 33v-8m8 8V23m9 10V23m7 10v-8M151 45h22M151 54h22M151 63h22" stroke="#F0F6FA" strokeWidth="4" strokeLinecap="round"/>
          <rect x="155" y="105" width="14" height="48" rx="7" fill="#A8D9EF"/>
        </g>
        <path d="M91 59v18m-9-9h18M233 109v18m-9-9h18" stroke="#789BB7" strokeWidth="2" strokeLinecap="round"/>
      </> : kind === "cosmetic" ? <>
        <circle cx="160" cy="110" r="77" fill="#DCE5F0" opacity=".75"/>
        <path d="M160 62c-23-22-63-9-63 25 0 24 15 40 22 62 5 17 10 30 18 28 9-2 10-22 17-38 3-8 9-8 12 0 7 16 8 36 17 38 8 2 13-11 18-28 7-22 22-38 22-62 0-34-40-47-63-25Z" fill="#FFFFFF" stroke="#9CB4C9" strokeWidth="2"/>
        <path d="M121 77c12-12 28-9 39 0 12-9 28-12 40 0" stroke="#C6D9E7" strokeWidth="3" strokeLinecap="round"/>
        <path d="M236 37c0 17 5 22 22 22-17 0-22 5-22 22 0-17-5-22-22-22 17 0 22-5 22-22ZM83 28c0 10 3 13 13 13-10 0-13 3-13 13 0-10-3-13-13-13 10 0 13-3 13-13Z" fill="#68A6C6"/>
      </> : <>
        <circle cx="160" cy="108" r="75" fill="#DCE5F0" opacity=".65"/>
        <path d="M144 105h32l-5 73c-1 12-21 12-22 0z" fill="#8BA8BF" stroke="#547590" strokeWidth="2"/>
        <path d="M148 122h24m-23 12h22m-21 12h20m-19 12h18m-17 12h16" stroke="#173451" strokeWidth="3" strokeLinecap="round"/>
        <rect x="140" y="89" width="40" height="24" rx="6" fill="#B4CBDC" stroke="#7494B0" strokeWidth="2"/>
        <path d="M160 44c-17-11-47-5-47 19 0 18 11 29 18 39h58c7-10 18-21 18-39 0-24-30-30-47-19Z" fill="#FFFFFF" stroke="#9CB4C9" strokeWidth="2"/>
        <path d="M134 57c9-6 18-5 26 1 8-6 17-7 26-1" stroke="#C6D9E7" strokeWidth="3" strokeLinecap="round"/>
        <path d="M220 119h24m-12-12v24" stroke="#789BB7" strokeWidth="2" strokeLinecap="round"/>
      </>}
    </svg>
  );
}
