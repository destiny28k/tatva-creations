"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import type { ServiceArt as ArtKind } from "@/lib/types";
import { clamp, prefersReducedMotion, subscribeFrame } from "@/lib/motion";
import ServiceArt from "./ServiceArt";
import pill from "@/components/ui/Pill.module.css";
import styles from "./Hero.module.css";

/** The word at the end of the headline, and the colour it is printed in. */
const WORDS: { word: string; color: string }[] = [
  { word: "packaging", color: "#43638D" },
  { word: "pop-ups", color: "#C2185B" },
  { word: "calendars", color: "#7E8C2D" },
  { word: "displays", color: "#EF7D22" },
  { word: "campaigns", color: "#43638D" },
  { word: "websites", color: "#C2185B" },
];

type Face = { label: string; art: ArtKind; color: string };

/** Each side of the box is one thing the studio does. */
const FACES: Record<"front" | "top" | "bottom" | "left" | "right" | "back", Face> = {
  front: { label: "Packaging", art: "packaging", color: "#F5C518" },
  top: { label: "Concept", art: "concept", color: "#43638D" },
  bottom: { label: "Print", art: "print", color: "#EF7D22" },
  left: { label: "Paper engineering", art: "paper", color: "#7E8C2D" },
  right: { label: "Digital", art: "web", color: "#C2185B" },
  back: { label: "Design & production", art: "production", color: "#1F8A8A" },
};

function Panel({ face, flip = false }: { face: Face; flip?: boolean }) {
  return (
    <div className={styles.face} style={{ background: face.color }}>
      <div className={styles.card} style={flip ? { transform: "rotate(180deg)" } : undefined}>
        <div className={styles.art}>
          <ServiceArt kind={face.art} />
        </div>
        <span className={styles.label}>{face.label}</span>
      </div>
    </div>
  );
}

const ease = (t: number) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);

/**
 * Home hero: says what Tatva does, then shows it. A flat die-cut net folds itself into a box,
 * and every side of the box is one of the studio's services. Visitors can spin it by dragging.
 */
export default function Hero({ header }: { header?: ReactNode }) {
  const section = useRef<HTMLElement>(null);
  const stage = useRef<HTMLDivElement>(null);
  const rig = useRef<HTMLDivElement>(null);
  const [wordIndex, setWordIndex] = useState(0);

  // Cycle the headline word
  useEffect(() => {
    if (prefersReducedMotion()) return;
    const id = window.setInterval(() => setWordIndex((i) => (i + 1) % WORDS.length), 2200);
    return () => window.clearInterval(id);
  }, []);

  // Fold, spin and drag the box. Everything lives in this effect so nothing is read during render.
  useEffect(() => {
    const el = rig.current;
    const box = stage.current;
    const root = section.current;
    if (!el || !box || !root) return;

    const reduced = prefersReducedMotion();
    let rx = -22;
    let ry = -35;
    let vx = 0;
    let vy = 0;
    let dragging = false;
    let moved = 0;
    let lastX = 0;
    let lastY = 0;
    let visible = true;
    let unsubscribe: (() => void) | null = null;

    const apply = (f1: number, f2: number, tiltX: number, tiltY: number) => {
      el.style.setProperty("--f1", f1.toFixed(4));
      el.style.setProperty("--f2", f2.toFixed(4));
      el.style.setProperty("--rx", `${tiltX.toFixed(2)}deg`);
      el.style.setProperty("--ry", `${tiltY.toFixed(2)}deg`);
    };

    if (reduced) {
      apply(1, 1, rx, ry);
      root.classList.add("svc-play");
      return;
    }

    // Wait for the intro curtain on a first visit; start almost at once when coming back.
    const start = performance.now() / 1000 + Math.max(0.5, 2.1 - performance.now() / 1000);
    const FOLD = 2.4;

    const frame = (t: number, dt: number) => {
      const time = t / 1000 - start;
      const p = clamp(time / FOLD, 0, 1);
      const f1 = ease(clamp(p / 0.6, 0, 1));
      const f2 = ease(clamp((p - 0.45) / 0.55, 0, 1));
      // Tilt into a three-quarter view while folding
      const settle = ease(clamp(p / 0.9, 0, 1));

      if (p >= 1 && !dragging) {
        // Gentle idle spin plus whatever spin the visitor left it with
        ry += (vy || 0) * dt + 9 * dt;
        rx += vx * dt;
        vx *= Math.pow(0.04, dt);
        vy *= Math.pow(0.04, dt);
        rx += (-22 - rx) * Math.min(1, dt * 1.5);
      }
      const shownX = p < 1 && !dragging ? rx * settle : rx;
      const shownY = p < 1 && !dragging ? ry * settle : ry;
      apply(f1, f2, shownX, shownY);
    };

    const run = () => {
      if (!unsubscribe && visible) unsubscribe = subscribeFrame(frame);
    };
    const stop = () => {
      unsubscribe?.();
      unsubscribe = null;
    };

    const io = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      root.classList.toggle("svc-play", visible);
      if (visible) run();
      else stop();
    });
    io.observe(root);
    run();

    const down = (e: PointerEvent) => {
      dragging = true;
      moved = 0;
      lastX = e.clientX;
      lastY = e.clientY;
      vx = 0;
      vy = 0;
      box.setPointerCapture(e.pointerId);
    };
    const move = (e: PointerEvent) => {
      if (!dragging) return;
      const dx = e.clientX - lastX;
      const dy = e.clientY - lastY;
      lastX = e.clientX;
      lastY = e.clientY;
      moved += Math.abs(dx) + Math.abs(dy);
      ry += dx * 0.45;
      rx = clamp(rx - dy * 0.45, -80, 80);
      vy = dx * 0.45 * 60;
      vx = -dy * 0.45 * 60;
    };
    const up = () => {
      if (!dragging) return;
      dragging = false;
      if (moved < 6) document.getElementById("services")?.scrollIntoView({ behavior: "smooth" });
    };

    box.addEventListener("pointerdown", down);
    box.addEventListener("pointermove", move);
    box.addEventListener("pointerup", up);
    box.addEventListener("pointercancel", up);

    return () => {
      stop();
      io.disconnect();
      box.removeEventListener("pointerdown", down);
      box.removeEventListener("pointermove", move);
      box.removeEventListener("pointerup", up);
      box.removeEventListener("pointercancel", up);
    };
  }, []);

  const current = WORDS[wordIndex];

  return (
    <section id="top" ref={section} className={styles.hero} aria-label="What Tatva does">
      {header}
      <div className={`wrap ${styles.grid}`}>
        <div className={styles.copy}>
          <p className={`cap ${styles.eyebrow}`}>Concept · Packaging · Print · Paper engineering · Digital</p>
          <h1 className={styles.title}>
            We turn ideas into{" "}
            <span className={styles.slot}>
              <span key={current.word} className={styles.word} style={{ color: current.color }}>
                {current.word}
              </span>
            </span>
          </h1>
          <p className={styles.lede}>
            Tatva is a creative studio that takes a brand from the first sketch to the finished piece in your hand: boxes, pop-ups,
            calendars and displays, printed and engineered in paper, plus the websites and campaigns that carry it online.
          </p>
          <div className={styles.ctas}>
            <a className={pill.pill} href="#index">See our work</a>
            <a className={styles.ghost} href="#brief">Start a project</a>
          </div>
        </div>

        <div className={styles.stageWrap}>
          <div
            ref={stage}
            className={styles.stage}
            role="button"
            tabIndex={0}
            aria-label="A folding box showing Tatva's services. Drag to turn it, or press to see all services."
            onKeyDown={(e) => {
              if (e.key === "Enter" || e.key === " ") {
                e.preventDefault();
                document.getElementById("services")?.scrollIntoView({ behavior: "smooth" });
              }
            }}
          >
            <div ref={rig} className={styles.rig}>
              <div className={styles.cube}>
                <div className={`${styles.panel} ${styles.front}`}>
                  <Panel face={FACES.front} />
                  <div className={`${styles.panel} ${styles.top}`}>
                    <Panel face={FACES.top} />
                    <div className={`${styles.panel} ${styles.lid}`}>
                      <Panel face={FACES.back} flip />
                    </div>
                  </div>
                  <div className={`${styles.panel} ${styles.bottom}`}>
                    <Panel face={FACES.bottom} />
                  </div>
                  <div className={`${styles.panel} ${styles.left}`}>
                    <Panel face={FACES.left} />
                  </div>
                  <div className={`${styles.panel} ${styles.right}`}>
                    <Panel face={FACES.right} />
                  </div>
                </div>
              </div>
            </div>
          </div>
          <p className={`note ${styles.hint}`}>Drag the box · every side is something we do</p>
        </div>
      </div>
    </section>
  );
}
