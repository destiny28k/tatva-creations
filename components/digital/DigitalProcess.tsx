"use client";

import { useEffect, useState } from "react";
import type { ListItem } from "@/lib/types";
import { pad2, prefersReducedMotion } from "@/lib/motion";
import styles from "./DigitalProcess.module.css";

/** "How we ship": the steps light up one after another, like a build running. */
export default function DigitalProcess({ steps }: { steps: ListItem[] }) {
  // -1 shows every step finished (the static state without motion)
  const [active, setActive] = useState(-1);

  useEffect(() => {
    if (prefersReducedMotion()) return;
    let i = 0;
    let id = 0;
    const next = () => {
      setActive(i);
      i = (i + 1) % (steps.length + 1);
      id = window.setTimeout(next, i === 0 ? 2600 : 1900);
    };
    id = window.setTimeout(next, 600);
    return () => window.clearTimeout(id);
  }, [steps.length]);

  return (
    <section className={styles.section} aria-labelledby="ship-title">
      <div className="wrap">
        <div className={styles.head} data-reveal="">
          <div>
            <p className={`cap ${styles.kicker}`}>02 &mdash; How we ship</p>
            <h2 id="ship-title">
              Five steps, <em>no guesswork.</em>
            </h2>
          </div>
          <p>The same discipline as a print run: brief, proof, approve, produce and deliver.</p>
        </div>
        <ol className={styles.steps} data-reveal="">
          {steps.map((s, i) => {
            const state = active === -1 || i < active ? styles.done : i === active ? styles.on : "";
            return (
              <li key={s.title} className={`${styles.step} ${state}`}>
                <span className={`cap ${styles.code}`}>
                  {pad2(i + 1)} &middot; {s.title.toLowerCase()}
                </span>
                <h3>{s.title}</h3>
                <p>{s.text}</p>
                <span className={styles.progress} aria-hidden="true" />
              </li>
            );
          })}
        </ol>
      </div>
    </section>
  );
}
