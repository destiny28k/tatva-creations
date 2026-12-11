"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import { createPortal } from "react-dom";
import Image from "next/image";
import type { WallIcon, WallService } from "@/lib/types";
import { STUDIO_NAME } from "@/lib/content";
import { clamp, prefersReducedMotion } from "@/lib/motion";
import { hasIntroPlayed } from "@/lib/navigation";
import { useFrame } from "@/hooks/useFrame";
import { useFinePointer, useReducedMotion } from "@/hooks/useMediaQuery";
import styles from "./ServiceWall.module.css";

type Props = {
  /** Rows of services, each row shown twice so it can loop. */
  rows: WallService[][];
  /** The changing line under the studio name. */
  lines: { text: string; color: string }[];
  header: ReactNode;
};

type Row = { x: number; speed: number; half: number };
type Drag = { x: number; moved: number; tile: HTMLElement | null };

const GROUP_LABEL = { print: "Print & packaging", digital: "Digital" } as const;

/** Small white line icons, drawn in a 120 x 92 box. */
const ICONS: Record<WallIcon, ReactNode> = {
  concept: <path d="M60 16a22 22 0 0 1 12 40v6H48v-6a22 22 0 0 1 12-40zM50 70h20M53 78h14M53 40q7-14 14 0" />,
  packaging: <path d="M20 34l40-18 40 18-40 18zM20 34v38l40 16 40-16V34M60 52v36" />,
  print: <path d="M26 8h68v74H26zM26 26h68M36 38h10M52 38h10M68 38h10M36 50h10M52 50h10M68 50h10M36 62h10M52 62h10" />,
  paper: <path d="M8 76l52-14 52 14M8 76l52 12 52-12M34 69V36l12-6v35M60 62V16l16 10v40" />,
  production: <path d="M60 24a22 22 0 1 1 0 44 22 22 0 0 1 0-44zM60 39a7 7 0 1 1 0 14 7 7 0 0 1 0-14zM60 16v-8M60 84v-8M30 46h-8M98 46h-8" />,
  execution: <path d="M6 30h60v40H6zM66 44h26l16 14v12H66zM26 66a8 8 0 1 1 0 16 8 8 0 0 1 0-16zM88 66a8 8 0 1 1 0 16 8 8 0 0 1 0-16z" />,
  erp: <path d="M8 8h104v72H8zM22 66V48M38 66V38M54 66V52M70 66V32M84 40h18M84 52h18" />,
  web: <path d="M8 8h104v72H8zM8 22h104M20 36h40M20 46h30M70 32h30v36H70z" />,
  shop: <path d="M10 14h14l12 46h56l10-34H30M44 68a6 6 0 1 1 0 12 6 6 0 0 1 0-12zM84 68a6 6 0 1 1 0 12 6 6 0 0 1 0-12z" />,
  marketing: <path d="M18 36h16l44-22v64L34 56H18zM90 30q12 16 0 32M98 22q20 24 0 48" />,
  social: <path d="M44 4h32a8 8 0 0 1 8 8v68a8 8 0 0 1-8 8H44a8 8 0 0 1-8-8V12a8 8 0 0 1 8-8zM60 64s-14-8-14-18a7 7 0 0 1 14-3 7 7 0 0 1 14 3c0 10-14 18-14 18z" />,
  video: <path d="M16 16h64a6 6 0 0 1 6 6v46a6 6 0 0 1-6 6H16a6 6 0 0 1-6-6V22a6 6 0 0 1 6-6zM86 36l24-14v46L86 54zM40 32l20 13-20 13z" />,
};

/**
 * Home hero: rows of service cards, print and packaging alternating with digital, that drift,
 * can be dragged and react to scroll. Tapping a card goes to the services section.
 * Replaces the product wall (Wall.tsx), which made the studio look like a shop.
 */
export default function ServiceWall({ rows, lines, header }: Props) {
  const heroRef = useRef<HTMLElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const mastRef = useRef<HTMLDivElement>(null);
  const rowRefs = useRef<(HTMLDivElement | null)[]>([]);
  const rowState = useRef<Row[]>(rows.map((_, r) => ({ x: r * 140, speed: (r % 2 ? -1 : 1) * (16 + r * 5), half: 1 })));
  const drag = useRef<Drag | null>(null);
  const hovering = useRef(false);
  const still = useRef(false);

  const [entrance] = useState(() => !hasIntroPlayed());
  const [dragging, setDragging] = useState(false);
  const [line, setLine] = useState(0);
  const fine = useFinePointer();
  const reduced = useReducedMotion();
  const [pointer, setPointer] = useState({ over: false, label: "Drag" });
  const cursorEl = useRef<HTMLDivElement>(null);
  const cursorPos = useRef({ x: 0, y: 0, tx: 0, ty: 0 });

  // The custom cursor is for mouse users who allow motion.
  const cursorEnabled = fine && !reduced;
  const cursorShown = cursorEnabled && pointer.over;

  const place = () => {
    rowState.current.forEach((r, i) => {
      r.x = ((r.x % r.half) + r.half) % r.half;
      const el = rowRefs.current[i];
      if (el) el.style.transform = `translate3d(${(-r.x).toFixed(1)}px,0,0)`;
    });
  };

  const goToServices = () => document.getElementById("services")?.scrollIntoView({ behavior: prefersReducedMotion() ? "auto" : "smooth" });

  // Cycle the line under the studio name
  useEffect(() => {
    if (prefersReducedMotion() || lines.length < 2) return;
    const id = window.setInterval(() => setLine((i) => (i + 1) % lines.length), 1900);
    return () => window.clearInterval(id);
  }, [lines.length]);

  // Measure the rows, and wire up dragging.
  useEffect(() => {
    still.current = prefersReducedMotion();
    const measure = () => {
      rowState.current.forEach((r, i) => {
        r.half = Math.max(1, (rowRefs.current[i]?.scrollWidth ?? 2) / 2);
      });
      place();
    };
    measure();
    document.fonts?.ready.then(measure);
    window.addEventListener("resize", measure);

    const onMove = (e: PointerEvent) => {
      const d = drag.current;
      if (!d) return;
      const dx = e.clientX - d.x;
      d.x = e.clientX;
      d.moved += Math.abs(dx);
      rowState.current.forEach((r) => (r.x -= dx));
    };
    const onUp = () => {
      const d = drag.current;
      if (!d) return;
      drag.current = null;
      setDragging(false);
      if (d.moved < 6 && d.tile) goToServices();
    };
    const onCancel = () => {
      drag.current = null;
      setDragging(false);
    };
    window.addEventListener("pointermove", onMove);
    window.addEventListener("pointerup", onUp);
    window.addEventListener("pointercancel", onCancel);
    return () => {
      window.removeEventListener("resize", measure);
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("pointerup", onUp);
      window.removeEventListener("pointercancel", onCancel);
    };
  }, []);

  useFrame((_t, dt, scroll) => {
    const isStill = still.current;
    if (!isStill && !hovering.current && !drag.current) rowState.current.forEach((r) => (r.x += r.speed * dt));
    place();
    if (!isStill) {
      // Lean the wall back and speed it up as the page scrolls.
      const hero = heroRef.current;
      const hp = clamp(scroll.y / (hero?.offsetHeight || 1), 0, 1);
      if (stageRef.current) stageRef.current.style.transform = `perspective(1600px) rotateX(${(5 + hp * 11).toFixed(2)}deg) scale(${(1.06 + hp * 0.1).toFixed(3)})`;
      if (mastRef.current) mastRef.current.style.transform = `translate(-50%, calc(-50% + ${(hp * 70).toFixed(1)}px))`;
      const boost = Math.min(900, Math.abs(scroll.vel) * 0.5);
      rowState.current.forEach((r) => (r.x += Math.sign(r.speed) * boost * dt));
    }
    if (cursorEnabled && cursorEl.current) {
      const c = cursorPos.current;
      const k = Math.min(1, dt * 14);
      c.x += (c.tx - c.x) * k;
      c.y += (c.ty - c.y) * k;
      cursorEl.current.style.translate = `${c.x.toFixed(1)}px ${c.y.toFixed(1)}px`;
    }
  });

  const onPointerMove = (e: React.PointerEvent) => {
    if (!cursorEnabled || e.pointerType !== "mouse") return;
    const target = e.target as Element;
    const over = !target.closest("[data-no-drag]");
    const c = cursorPos.current;
    c.tx = e.clientX;
    c.ty = e.clientY;
    if (over && !cursorShown) {
      c.x = c.tx;
      c.y = c.ty;
    }
    const label = !drag.current && target.closest("[data-service]") ? "Explore" : "Drag";
    if (over !== pointer.over || label !== pointer.label) setPointer({ over, label });
  };

  const classes = [styles.hero, entrance && styles.entrance, dragging && styles.dragging, cursorShown && styles.cursorOn].filter(Boolean).join(" ");
  const current = lines[line];

  return (
    <section
      ref={heroRef}
      className={classes}
      id="top"
      aria-label="What Tatva does"
      onPointerDown={(e) => {
        if ((e.target as Element).closest("[data-no-drag]")) return;
        drag.current = { x: e.clientX, moved: 0, tile: (e.target as Element).closest<HTMLElement>("[data-service]") };
        setDragging(true);
      }}
      onPointerMove={onPointerMove}
      onPointerLeave={() => pointer.over && setPointer((p) => ({ ...p, over: false }))}
    >
      {header}

      <div
        ref={stageRef}
        className={styles.stage}
        onPointerOver={(e) => {
          if (e.pointerType === "mouse" && (e.target as Element).closest("[data-service]")) hovering.current = true;
        }}
        onPointerOut={() => (hovering.current = false)}
      >
        {rows.map((row, r) => (
          <div
            key={r}
            ref={(el) => {
              rowRefs.current[r] = el;
            }}
            className={styles.row}
            style={{ transform: `translate3d(${-r * 140}px,0,0)` }}
          >
            {[0, 1].flatMap((copy) =>
              row.map((s, t) => (
                <button
                  key={`${copy}-${t}`}
                  type="button"
                  className={styles.tile}
                  data-service={s.id}
                  style={{ "--c": s.color, "--i": t + r * 2 } as React.CSSProperties}
                  tabIndex={copy ? -1 : undefined}
                  aria-hidden={copy ? true : undefined}
                  aria-label={copy ? undefined : `${s.title}, ${GROUP_LABEL[s.group]}. See our services`}
                  onKeyDown={(e) => {
                    if (e.key === "Enter" || e.key === " ") {
                      e.preventDefault();
                      goToServices();
                    }
                  }}
                >
                  <span className={styles.card}>
                    <Image src={s.photo} alt="" fill sizes="(max-width: 600px) 200px, 280px" draggable={false} />
                    <span className={styles.shade} aria-hidden="true" />
                    <span className={styles.top}>
                      <span className={`${styles.group} ${s.group === "digital" ? styles.digital : ""}`}>{GROUP_LABEL[s.group]}</span>
                      <svg className={styles.icon} viewBox="0 0 120 92" aria-hidden="true">
                        {ICONS[s.icon]}
                      </svg>
                    </span>
                    <span className={styles.body}>
                      <span className={styles.title}>{s.title}</span>
                      <span className={styles.tags}>
                        {s.tags.map((tag) => (
                          <i key={tag}>{tag}</i>
                        ))}
                      </span>
                    </span>
                  </span>
                  <span className={styles.label}>
                    {GROUP_LABEL[s.group]} <i>&middot; {s.title}</i>
                  </span>
                </button>
              ))
            )}
          </div>
        ))}
      </div>

      <div ref={mastRef} className={styles.mast}>
        <h1 className={styles.name}>
          {/* The name in the logo's own lettering and colour; screen readers and search get "Tatva" */}
          <span aria-hidden="true">tatvä</span>
          <span className={styles.srOnly}>{STUDIO_NAME}</span>
          {/* The bird from the logo, placed beside the name as it is in the logo */}
          <Image className={styles.bird} src="/tatva/bird.png" alt="" width={745} height={525} sizes="120px" priority draggable={false} />
        </h1>
        <p className={`cap ${styles.split}`}>
          <span>Print &amp; packaging</span>
          <i aria-hidden="true" />
          <span>Digital solutions</span>
        </p>
        <p className={styles.line} aria-live="off">
          <span key={current.text} style={{ color: current.color }}>
            {current.text}
          </span>
        </p>
      </div>
      <p className={`cap ${styles.hint}`}>
        <span className={styles.mouseHint}>Drag to explore &middot; Click a service</span>
        <span className={styles.touchHint}>Swipe to explore &middot; Tap a service</span>
      </p>

      {cursorEnabled &&
        createPortal(
          <div ref={cursorEl} className={`${styles.cursor} ${cursorShown ? styles.show : ""}`} aria-hidden="true">
            {pointer.label}
          </div>,
          document.body
        )}
    </section>
  );
}
