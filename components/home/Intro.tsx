"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { hasIntroPlayed, markIntroPlayed } from "@/lib/navigation";
import styles from "./Intro.module.css";

/**
 * The studio name alone on white, in the logo's own lettering and colour ("tatvä"), with the Tatva bird,
 * which flies in and lands to its upper right as in the logo. Then it fades to reveal the page. Plays once per visit.
 */
export default function Intro() {
  const [show] = useState(() => !hasIntroPlayed());
  useEffect(() => markIntroPlayed(), []);
  if (!show) return null;
  return (
    <div className={styles.intro} aria-hidden="true">
      <b className={styles.name}>
        tatvä
        <span className={styles.perch}>
          <Image className={styles.bird} src="/tatva/bird.png" alt="" width={745} height={525} sizes="160px" priority draggable={false} />
        </span>
      </b>
    </div>
  );
}
