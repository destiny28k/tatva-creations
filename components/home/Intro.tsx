"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { STUDIO_NAME } from "@/lib/content";
import { hasIntroPlayed, markIntroPlayed } from "@/lib/navigation";
import styles from "./Intro.module.css";

/**
 * The studio name alone on white, marked like the footer: a dot over the last "a" and the Tatva bird,
 * which flies in and lands beside it. Then it fades to reveal the page. Plays once per visit.
 */
export default function Intro() {
  const [show] = useState(() => !hasIntroPlayed());
  useEffect(() => markIntroPlayed(), []);
  if (!show) return null;
  return (
    <div className={styles.intro} aria-hidden="true">
      <b className={styles.name}>
        {STUDIO_NAME}
        <span className={styles.perch}>
          <Image className={styles.bird} src="/tatva/bird.png" alt="" width={385} height={305} sizes="160px" priority draggable={false} />
        </span>
      </b>
    </div>
  );
}
