export default function Arrow({ direction = "diagonal" }: { direction?: "diagonal" | "down" | "right" }) {
  return <svg width="19" height="19" viewBox="0 0 24 24" fill="none" aria-hidden="true">
    <path d={direction === "down" ? "M12 4v15m-6-6 6 6 6-6" : direction === "right" ? "M4 12h15m-6-6 6 6-6 6" : "M6 18 18 6M7 6h11v11"} stroke="currentColor" strokeWidth="1.55" strokeLinecap="round" strokeLinejoin="round"/>
  </svg>;
}
