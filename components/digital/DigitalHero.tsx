import type { ReactNode } from "react";
import Link from "next/link";
import pill from "@/components/ui/Pill.module.css";
import styles from "./DigitalHero.module.css";

/** The same box, drawn as a flat die-cut net: solid lines are cuts, dashed lines are folds. */
function BoxNet() {
  return (
    <svg className={styles.net} viewBox="0 0 200 250" aria-hidden="true">
      <path className={styles.cut} pathLength={1} d="M60 30h80v-14q0-8-8-8H68q-8 0-8 8zM60 30v55H20v80h40v55h80v-55h40V85h-40V30" />
      <path className={styles.fold} pathLength={1} d="M60 30h80M60 85h80M60 165h80M60 85v80M140 85v80" />
      <text x="100" y="130" textAnchor="middle" className={styles.netLabel}>
        Your brand
      </text>
    </svg>
  );
}

/**
 * /digital hero: "From paper to pixels". A print proof (a die-cut sheet with crop marks) overlaps
 * a website built for the same brand, so the page opens on what Tatva already does and what it now adds.
 */
export default function DigitalHero({ header }: { header: ReactNode }) {
  return (
    <section className={styles.hero} id="top" aria-labelledby="digital-title">
      {header}
      <div className={`wrap ${styles.grid}`}>
        <div className={styles.copy}>
          <h1 id="digital-title" className={styles.title}>
            From paper
            <br />
            to <em>pixels.</em>
          </h1>
          <p className={styles.lede}>
            We have spent years folding ideas into boxes, pop-ups and calendars. Now we build them for screens too: ERP systems, websites,
            online stores and campaigns, made with the same care as print.
          </p>
          <div className={styles.ctas}>
            <Link className={pill.pill} href="/#brief">Start a digital project</Link>
            <a className={styles.ghost} href="#build">See what we build</a>
          </div>
          <ul className={`cap ${styles.list}`}>
            <li>ERP</li>
            <li>Websites</li>
            <li>E-commerce</li>
            <li>Marketing</li>
            <li>Social</li>
          </ul>
        </div>

        <div className={styles.visual} aria-hidden="true">
          {/* Print proof */}
          <figure className={styles.sheet}>
            <span className={`${styles.crop} ${styles.tl}`} />
            <span className={`${styles.crop} ${styles.tr}`} />
            <span className={`${styles.crop} ${styles.bl}`} />
            <span className={`${styles.crop} ${styles.br}`} />
            <BoxNet />
            <figcaption className={styles.note}>Print &middot; 300 gsm &middot; die-cut</figcaption>
          </figure>

          {/* The same brand, on screen */}
          <figure className={styles.screen}>
            <div className={styles.bar}>
              <i />
              <i />
              <i />
              <b>yourbrand.com</b>
            </div>
            <div className={styles.page}>
              <div className={styles.nav}>
                <span />
                <span />
                <span />
              </div>
              <div className={styles.lines}>
                <span className={styles.h1} />
                <span className={styles.h1short} />
                <span />
                <span className={styles.short} />
                <span className={styles.btn} />
              </div>
              <div className={styles.product}>
                <svg viewBox="0 0 100 100">
                  <polygon points="50,18 82,33 50,48 18,33" fill="#F5C518" />
                  <polygon points="18,33 50,48 50,84 18,69" fill="#23356B" />
                  <polygon points="82,33 50,48 50,84 82,69" fill="#EF7D22" />
                </svg>
              </div>
              <div className={styles.cards}>
                <span />
                <span />
                <span />
              </div>
            </div>
            <figcaption className={styles.note}>Screen &middot; responsive &middot; live</figcaption>
          </figure>
        </div>
      </div>
    </section>
  );
}
