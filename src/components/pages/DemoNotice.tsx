import Link from "next/link";
import { routes } from "@/data/routes";
import { PracticeBreadcrumb, PracticeLabel, PracticePage, SmileMark } from "./PracticeEditorial";
import styles from "./DemoNotice.module.css";

export const demoNoticeDescription = "This page is not included in the Forma Dental Studio portfolio demonstration.";

type DemoNoticeProps = {
  title: string;
  parent?: { label: string; href: string };
};

export default function DemoNotice({ title, parent }: DemoNoticeProps) {
  return (
    <PracticePage className={styles.page}>
      <div className="shell">
        <PracticeBreadcrumb title={title} parent={parent} />
        <section className={styles.panel} aria-labelledby="demo-notice-title">
          <SmileMark className={styles.mark} />
          <PracticeLabel>Portfolio demonstration</PracticeLabel>
          <h1 id="demo-notice-title">This is a <em>demo website.</em></h1>
          <p className={styles.context}>{title}</p>
          <p className={styles.description}>
            This page is not included in the public preview. Forma Dental Studio is a
            fictional practice created to demonstrate the design and experience of a
            professional dental website. Full content can be enabled for a real practice.
          </p>
          <div className={styles.actions}>
            <Link href={routes.home} className="fh-button">Back to homepage <span aria-hidden="true">↗</span></Link>
            <Link href={routes.treatments} className="practice-text-link">Explore treatments <span aria-hidden="true">↗</span></Link>
          </div>
        </section>
      </div>
    </PracticePage>
  );
}
