"use client";

import { useEffect, useState } from "react";
import type { DigitalDemo, DigitalService } from "@/lib/types";
import { pad2, prefersReducedMotion } from "@/lib/motion";
import styles from "./DigitalServices.module.css";

/** Numbers that tick on the ERP and marketing previews. */
function useTicker() {
  const [tick, setTick] = useState(0);
  useEffect(() => {
    if (prefersReducedMotion()) return;
    const id = window.setInterval(() => setTick((t) => t + 1), 900);
    return () => window.clearInterval(id);
  }, []);
  return tick;
}

function Demo({ kind, tick }: { kind: DigitalDemo; tick: number }) {
  switch (kind) {
    case "erp":
      return (
        <div className={styles.erp}>
          <p className={styles.kpi}>
            Stock value <b>&#8377; {(1248300 + ((tick * 7919) % 41000)).toLocaleString("en-IN")}</b>
          </p>
          <div className={styles.bars}>
            {[0, 1, 2, 3, 4, 5].map((i) => (
              <i key={i} style={{ animationDelay: `${i * 0.3}s` }} />
            ))}
          </div>
        </div>
      );
    case "web":
      return (
        <div className={styles.web}>
          <i className={styles.wide} />
          <i />
          <i />
          <i className={styles.tall} />
          <i className={`${styles.tall} ${styles.alt}`} />
          <i />
        </div>
      );
    case "shop":
      return (
        <div className={styles.shop}>
          <span style={{ "--p": "#F5C518" } as React.CSSProperties} />
          <span className={styles.fly} style={{ "--p": "#C2185B" } as React.CSSProperties} />
          <span style={{ "--p": "#7E8C2D" } as React.CSSProperties} />
          <b className={styles.cart}>
            Cart &middot; <em>3</em>
          </b>
        </div>
      );
    case "marketing":
      return (
        <div className={styles.marketing}>
          <p className={styles.kpi}>
            Google rank <b>#{14 - (tick % 14)}</b>
          </p>
          <svg viewBox="0 0 300 200" preserveAspectRatio="none">
            <path className={styles.base} d="M0 172H300" />
            <path className={styles.trend} pathLength={1} d="M10 165 C60 160 80 140 120 130 S190 90 220 70 S270 30 295 22" />
          </svg>
        </div>
      );
    case "social":
      return (
        <div className={styles.social}>
          <div className={styles.phone}>
            <div className={styles.feed}>
              {[0, 1].flatMap((copy) =>
                ["#C2185B", "#F5C518", "#7E8C2D", "#5B3E96"].map((c) => <span key={`${copy}${c}`} style={{ background: c }} />)
              )}
            </div>
          </div>
          {[0, 1, 2].map((i) => (
            <i key={i} className={styles.heart} style={{ left: `${56 + i * 6}%`, animationDelay: `${i * 0.8}s` }}>
              &hearts;
            </i>
          ))}
        </div>
      );
    case "reels":
      return (
        <div className={styles.reels}>
          <div className={styles.view} />
          <div className={styles.timeline}>
            {[
              [3, "#C2185B"],
              [2, "#F5C518"],
              [4, "#7E8C2D"],
              [2, "#EF7D22"],
            ].map(([flex, c]) => (
              <i key={c} style={{ flex, background: c as string }} />
            ))}
            <b />
          </div>
        </div>
      );
  }
}

/** "Six screens, one studio": every digital service as a card with a small live preview of the work. */
export default function DigitalServices({ services }: { services: DigitalService[] }) {
  const tick = useTicker();
  return (
    <section className={styles.section} id="build" aria-labelledby="build-title">
      <div className="wrap">
        <div className={styles.head} data-reveal="">
          <div>
            <p className={`cap ${styles.kicker}`}>01 &mdash; What we build</p>
            <h2 id="build-title">
              Six screens, <em>one studio.</em>
            </h2>
          </div>
          <p>Each card is a small live preview of the work. Everything here is designed, built and looked after by the same Tatva team.</p>
        </div>
        <ul className={styles.grid}>
          {services.map((s, i) => (
            <li key={s.title} className={styles.card} style={{ "--c": s.color } as React.CSSProperties} data-reveal="">
              <div className={styles.demo} aria-hidden="true">
                <Demo kind={s.demo} tick={tick} />
              </div>
              <div className={styles.meta}>
                <span className={`cap ${styles.num}`}>{pad2(i + 1)}</span>
                <h3>{s.title}</h3>
              </div>
              <p className={styles.text}>{s.text}</p>
              <p className={styles.tags}>
                {s.tags.map((t) => (
                  <span key={t}>{t}</span>
                ))}
              </p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
