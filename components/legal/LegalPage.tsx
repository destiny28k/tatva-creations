import Link from "next/link";
import type { LegalDoc } from "@/lib/legal";
import SiteHeader from "@/components/layout/SiteHeader";
import SiteFooter from "@/components/layout/SiteFooter";
import styles from "./LegalPage.module.css";

type Props = {
  doc: LegalDoc;
  /** The other legal page, linked at the bottom. */
  other: { href: string; label: string };
};

/** Privacy policy and terms of use: a contents list on the side, the numbered sections beside it. */
export default function LegalPage({ doc, other }: Props) {
  return (
    <>
      <main className={styles.page}>
        <div className={styles.top}>
          <SiteHeader home={false} />
          <div className={`wrap ${styles.head}`}>
            <p className="cap">Legal</p>
            <h1>{doc.title}</h1>
            <p className={styles.intro}>{doc.intro}</p>
            <p className={`cap ${styles.updated}`}>Last updated {doc.updated}</p>
          </div>
        </div>

        <div className={`wrap ${styles.body}`}>
          <nav className={styles.toc} aria-label="On this page">
            <p className="cap">On this page</p>
            <ol>
              {doc.sections.map((s) => (
                <li key={s.id}>
                  <a href={`#${s.id}`}>{s.title}</a>
                </li>
              ))}
            </ol>
          </nav>

          <article className={styles.article}>
            {doc.sections.map((s, i) => (
              <section key={s.id} id={s.id} className={styles.section}>
                <h2>
                  <span className={styles.num}>{String(i + 1).padStart(2, "0")}</span>
                  {s.title}
                </h2>
                {s.body.map((p) => (
                  <p key={p.slice(0, 40)}>{p}</p>
                ))}
                {s.list && (
                  <ul>
                    {s.list.map((item) => (
                      <li key={item.slice(0, 40)}>{item}</li>
                    ))}
                  </ul>
                )}
              </section>
            ))}
            <p className={styles.other}>
              Also see our <Link href={other.href}>{other.label}</Link>.
            </p>
          </article>
        </div>
      </main>
      <SiteFooter />
    </>
  );
}
