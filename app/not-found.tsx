import Image from "next/image";
import Link from "next/link";
import SiteHeader from "@/components/layout/SiteHeader";
import pill from "@/components/ui/Pill.module.css";
import styles from "./not-found.module.css";

/** Branded 404 for any address that doesn't exist. Next.js adds noindex to this page. */
export default function NotFound() {
  return (
    <main className={styles.page}>
      <SiteHeader home={false} />
      <div className={`wrap ${styles.inner}`}>
        <p className={styles.code} aria-hidden="true">
          404
          <span className={styles.perch}>
            <Image className={styles.bird} src="/tatva/bird.png" alt="" width={745} height={525} sizes="120px" draggable={false} />
          </span>
        </p>
        <h1>This page has been folded away.</h1>
        <p className={styles.text}>The link may be old, or the address may have a typo. Everything else is still where we left it.</p>
        <div className={styles.ctas}>
          <Link className={pill.pill} href="/">Back to home</Link>
          <Link className={styles.ghost} href="/work">See all concepts</Link>
        </div>
      </div>
    </main>
  );
}
