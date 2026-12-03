import Arrow from "@/components/ui/Arrow";

export default function VisitBanner() {
  return (
    <section className="shell contemporary-section" aria-labelledby="visit-banner-title">
      <div className="visit-banner">
        <span className="visit-banner-icon" aria-hidden="true">
          <svg width="32" height="32" viewBox="0 0 32 32" fill="none">
            <rect x="4.5" y="7.5" width="23" height="20" rx="4" stroke="currentColor" strokeWidth="1.8"/>
            <path d="M10 4v7m12-7v7M5 15h22m-15 6 3 3 6-7" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/>
          </svg>
        </span>
        <div className="visit-banner-copy">
          <h2 id="visit-banner-title">Ready for your first visit?</h2>
          <p>Explore the appointment experience or see what to expect.</p>
        </div>
        <div className="visit-banner-actions">
          <a href="#new-patients" className="visit-banner-link">New patient guide</a>
          <a href="#visit" className="button button-primary">Book a visit <Arrow /></a>
        </div>
      </div>
    </section>
  );
}
