import Image from "next/image";
import Link from "next/link";
import { BRAND, CONTACT, STUDIO_FULL_NAME, STUDIO_NAME, TAGLINE } from "@/lib/content";
import styles from "./SiteFooter.module.css";

export default function SiteFooter() {
  return (
    <footer>
      <div className={styles.mega} aria-hidden="true" data-reveal="">
        {STUDIO_NAME.slice(0, -1)}
        {STUDIO_NAME.slice(-1)}
        {/* Two dots over the last "a", and a small Tatva bird in the space to its upper right */}
        <span className={styles.perch}>
          <Image className={styles.bird} src="/tatva/bird.png" alt="" width={745} height={525} sizes="(max-width: 600px) 40px, 110px" draggable={false} />
        </span>
      </div>
      {/* The five colours of the Tatva bird, as on the company profile */}
      <div className={styles.stripe} aria-hidden="true">
        {Object.values(BRAND).map((c) => (
          <i key={c} style={{ background: c }} />
        ))}
      </div>
      <div className={`wrap ${styles.bottom}`}>
        <span>
          &copy; {STUDIO_FULL_NAME}, {CONTACT.location}. {TAGLINE}.
        </span>
        <span className={styles.links}>
          <a href={CONTACT.phoneHref}>{CONTACT.phone}</a>
          <a href={`mailto:${CONTACT.email}`}>{CONTACT.email}</a>
          <a href={CONTACT.instagram} target="_blank" rel="noopener">Instagram</a>
          <a href={CONTACT.linkedin} target="_blank" rel="noopener">LinkedIn</a>
          <Link href="/privacy">Privacy</Link>
          <Link href="/terms">Terms</Link>
        </span>
      </div>
    </footer>
  );
}
