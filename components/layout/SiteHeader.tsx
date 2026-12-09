import Image from "next/image";
import Link from "next/link";
import { STUDIO_FULL_NAME } from "@/lib/content";
import pill from "@/components/ui/Pill.module.css";
import styles from "./SiteHeader.module.css";

type Props = {
  /** On the home page the section links scroll in place; on other pages they lead back to the home page sections. */
  home?: boolean;
};

/** Sits over the top of the hero. data-no-drag keeps clicks here from dragging the hero wall. */
export default function SiteHeader({ home = true }: Props) {
  const to = (hash: string) => (home ? hash : `/${hash}`);
  return (
    <header className={styles.top} data-no-drag="">
      <div className={styles.inner}>
        <Link className={styles.logo} href={home ? "#top" : "/"} aria-label={home ? `${STUDIO_FULL_NAME}, back to top` : `${STUDIO_FULL_NAME}, home`}>
          <Image src="/tatva/tatva-logo.png" alt={STUDIO_FULL_NAME} width={2000} height={815} sizes="240px" priority draggable={false} />
        </Link>
        <nav className={styles.nav} aria-label="Main">
          <Link href="/work" scroll={false}>All concepts</Link>
          <Link href="/digital">Digital studio</Link>
          <Link href={to("#studio")}>About</Link>
          <Link href={to("#services")}>Services</Link>
        </nav>
        <Link className={`${pill.pill} ${styles.cta}`} href={to("#brief")}>Start a project</Link>
      </div>
    </header>
  );
}
