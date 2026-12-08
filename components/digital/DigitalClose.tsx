import Link from "next/link";
import { WHATSAPP_URL } from "@/lib/content";
import pill from "@/components/ui/Pill.module.css";
import styles from "./DigitalClose.module.css";

/** Why one studio for print and digital, then the call to start a project. */
export default function DigitalClose() {
  return (
    <>
      <section className={styles.section} aria-labelledby="duo-title">
        <div className="wrap">
          <div className={styles.head} data-reveal="">
            <p className={`cap ${styles.kicker}`}>03 &mdash; Why one studio</p>
            <h2 id="duo-title">
              Your box and your website, <em>made by the same hands.</em>
            </h2>
            <p>The colours on your carton match the colours on your checkout. One brand, one team and no hand-offs between agencies.</p>
          </div>
          <div className={styles.duo}>
            <div className={`${styles.side} ${styles.paper}`} data-reveal="">
              <span className={styles.box} aria-hidden="true">
                <i>Your brand</i>
              </span>
              <p className="cap">On the shelf</p>
              <h3>
                Packaging, print <br />
                &amp; paper engineering
              </h3>
            </div>
            <span className={styles.plus} aria-hidden="true">
              +
            </span>
            <div className={`${styles.side} ${styles.pixels}`} data-reveal="">
              <span className={styles.site} aria-hidden="true">
                <i />
                <i />
                <i />
                <i />
              </span>
              <p className="cap">On the screen</p>
              <h3>
                Websites, ERP <br />
                &amp; marketing
              </h3>
            </div>
          </div>
        </div>
      </section>

      <section className={styles.cta} aria-labelledby="cta-title">
        <div className="wrap">
          <p className={`cap ${styles.kicker}`}>Let&rsquo;s build</p>
          <h2 id="cta-title">
            Got an idea? <br />
            Let&rsquo;s put it <em>online.</em>
          </h2>
          <div className={styles.ctas}>
            <Link className={`${pill.pill} ${styles.light}`} href="/#brief">Start a digital project</Link>
            <a className={styles.ghost} href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer">Chat on WhatsApp</a>
          </div>
        </div>
      </section>
    </>
  );
}
