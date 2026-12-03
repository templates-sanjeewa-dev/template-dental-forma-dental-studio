import { journalArticles } from "@/data/patient-resources";

function JournalArt({ index }: { index: number }) {
  return (
    <svg viewBox="0 0 320 190" fill="none" aria-hidden="true" className="journal-art">
      {index === 0 ? <>
        <rect x="90" y="28" width="140" height="134" rx="4" stroke="currentColor" strokeWidth="1.2"/>
        <path d="M110 48h100M110 69h65M110 101h100M110 121h100M110 141h62" stroke="currentColor" strokeWidth="1.3" opacity=".65"/>
        <circle cx="207" cy="70" r="15" stroke="currentColor" strokeWidth="1.2"/><path d="m201 70 4 4 8-9" stroke="currentColor" strokeWidth="1.5"/>
      </> : index === 1 ? <>
        <circle cx="160" cy="95" r="66" stroke="currentColor" strokeWidth="1.2" opacity=".35"/>
        <path d="M160 59c-17-13-40-5-40 16 0 15 10 23 15 43 4 15 12 15 16 0l9-28 9 28c4 15 12 15 16 0 5-20 15-28 15-43 0-21-23-29-40-16Z" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round"/>
        <path d="M144 69c10 6 22 6 32 0M224 37v20m-10-10h20" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round"/>
      </> : <>
        <rect x="93" y="33" width="134" height="125" rx="4" stroke="currentColor" strokeWidth="1.2"/>
        <path d="M113 58h93M113 79h44M113 100h44M113 121h44M182 79h24M182 100h24M182 121h24M113 141h93" stroke="currentColor" strokeWidth="1.3" opacity=".7"/>
        <circle cx="228" cy="137" r="24" stroke="currentColor" strokeWidth="1.2" className="journal-coin"/>
        <path d="M228 124v26m8-20c-5-5-17-3-17 3s17 3 17 9-12 8-17 3" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round"/>
      </>}
    </svg>
  );
}

export default function Journal() {
  return (
    <section id="journal" className="journal-section editorial-section" aria-labelledby="journal-title">
      <div className="shell">
        <div className="editorial-heading">
          <div><p className="eyebrow section-kicker">09 / THE FORMA JOURNAL</p><h2 id="journal-title" className="editorial-title">A little more<em>understanding.</em></h2></div>
          <p>Thoughtful reading for the questions that come up before and between dental visits.</p>
        </div>
        <div className="journal-grid">
          {journalArticles.map((article, index) => (
            <article id={article.slug} className={`journal-entry journal-entry-${index + 1}`} key={article.slug}>
              <div className="journal-cover"><span>FORMA JOURNAL / 0{index + 1}</span><JournalArt index={index}/><span>FIELD NOTES ON DENTAL CARE</span></div>
              <div className="journal-copy">
                <p className="eyebrow">{article.category}</p><h3>{article.title}</h3><p>{article.excerpt}</p>
                <details className="journal-details">
                  <summary><span className="journal-read">Read article</span><span className="journal-close">Close article</span><span aria-hidden="true" className="disclosure-plus">+</span></summary>
                  <div className="journal-body">{article.paragraphs.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}</div>
                </details>
              </div>
            </article>
          ))}
        </div>
        <p className="resource-note">Sample educational content, not individual dental advice. A real practice should review and approve its published articles.</p>
      </div>
    </section>
  );
}
