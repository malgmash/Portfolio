"use client";

import { useEffect, useRef, useState } from "react";
import { useTheme } from "@/lib/theme";

const EXCLUDE_SELECTOR = 'a, button, input, textarea, select, img, [role="button"], .no-spotlight';
const RADIUS = 63;
const LERP = 0.14;
const RECOMPUTE_DEBOUNCE_MS = 120;
const SHUFFLE_INTERVAL_MS = 650;
const GRID_COLS = 7;
const GRID_ROWS = 7;
const TILE_SIZE = 108;

function isEligible() {
  if (typeof window === "undefined") return false;
  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const coarsePointer = window.matchMedia("(pointer: coarse)").matches;
  const tooNarrow = window.innerWidth < 768;
  return !reducedMotion && !coarsePointer && !tooNarrow;
}

export default function CursorSpotlight() {
  const { theme } = useTheme();
  const [enabled, setEnabled] = useState(false);

  const rootRef = useRef<SVGSVGElement | null>(null);
  const circleRef = useRef<SVGCircleElement | null>(null);
  const cutoutGroupRef = useRef<SVGGElement | null>(null);
  const patternRef = useRef<SVGGElement | null>(null);
  const layerRefs = useRef<(SVGRectElement | null)[]>([]);

  const initialDigits = Array.from({ length: GRID_COLS * GRID_ROWS }, (_, i) => (i % 2 === 0 ? "0" : "1"));

  useEffect(() => {
    const update = () => setEnabled(isEligible());
    update();

    const motionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    const pointerQuery = window.matchMedia("(pointer: coarse)");
    motionQuery.addEventListener("change", update);
    pointerQuery.addEventListener("change", update);

    let resizeTimeout: ReturnType<typeof setTimeout>;
    const onResize = () => {
      clearTimeout(resizeTimeout);
      resizeTimeout = setTimeout(update, RECOMPUTE_DEBOUNCE_MS);
    };
    window.addEventListener("resize", onResize);

    return () => {
      motionQuery.removeEventListener("change", update);
      pointerQuery.removeEventListener("change", update);
      window.removeEventListener("resize", onResize);
      clearTimeout(resizeTimeout);
    };
  }, []);

  useEffect(() => {
    if (!enabled) return;

    const target = { x: window.innerWidth / 2, y: window.innerHeight / 2 };
    const current = { ...target };

    // Only the area around the circle is ever visible, so the painted layers
    // are sized to that box instead of the whole viewport.
    const apply = () => {
      const circle = circleRef.current;
      if (circle) {
        circle.setAttribute("cx", String(current.x));
        circle.setAttribute("cy", String(current.y));
      }
      const box = {
        x: String(current.x - RADIUS),
        y: String(current.y - RADIUS),
        width: String(RADIUS * 2),
        height: String(RADIUS * 2),
      };
      for (const layer of layerRefs.current) {
        if (!layer) continue;
        layer.setAttribute("x", box.x);
        layer.setAttribute("y", box.y);
        layer.setAttribute("width", box.width);
        layer.setAttribute("height", box.height);
      }
    };

    // The loop runs only while the circle is catching up to the pointer,
    // and stops once it has arrived.
    let rafId: number | null = null;
    const tick = () => {
      const dx = target.x - current.x;
      const dy = target.y - current.y;
      if (Math.abs(dx) < 0.1 && Math.abs(dy) < 0.1) {
        current.x = target.x;
        current.y = target.y;
        apply();
        rafId = null;
        return;
      }
      current.x += dx * LERP;
      current.y += dy * LERP;
      apply();
      rafId = requestAnimationFrame(tick);
    };

    const onPointerMove = (e: PointerEvent) => {
      target.x = e.clientX;
      target.y = e.clientY;
      if (rafId === null) rafId = requestAnimationFrame(tick);
    };
    window.addEventListener("pointermove", onPointerMove, { passive: true });
    apply();

    return () => {
      window.removeEventListener("pointermove", onPointerMove);
      if (rafId !== null) cancelAnimationFrame(rafId);
    };
  }, [enabled]);

  useEffect(() => {
    if (!enabled) return;

    // The element list only changes when the page's DOM changes, so it is
    // cached and refreshed from the MutationObserver instead of on every scroll.
    let elements = document.querySelectorAll<HTMLElement>(EXCLUDE_SELECTOR);
    let lastMarkup = "";

    const recompute = () => {
      const g = cutoutGroupRef.current;
      if (!g) return;

      const rects: DOMRect[] = [];
      elements.forEach((el) => {
        const rect = el.getBoundingClientRect();
        if (rect.width === 0 || rect.height === 0) return;
        if (rect.bottom < 0 || rect.top > window.innerHeight || rect.right < 0 || rect.left > window.innerWidth) {
          return;
        }
        rects.push(rect);
      });

      const pad = 4;
      const markup = rects
        .map(
          (r) =>
            `<rect x="${r.left - pad}" y="${r.top - pad}" width="${r.width + pad * 2}" height="${r.height + pad * 2}" rx="6" fill="black" />`
        )
        .join("");
      if (markup === lastMarkup) return;
      lastMarkup = markup;
      g.innerHTML = markup;
    };

    let rafId: number | null = null;
    const schedule = () => {
      if (rafId !== null) return;
      rafId = requestAnimationFrame(() => {
        rafId = null;
        recompute();
      });
    };

    recompute();
    window.addEventListener("resize", schedule);
    window.addEventListener("scroll", schedule, { passive: true, capture: true });

    // Ignore changes the spotlight makes to itself (mask rebuilds, digit
    // shuffles) and to elements that opt out, such as the typing headline.
    // Reacting to those re-measured the whole page on every frame.
    const isIgnored = (node: Node) => {
      const el = node instanceof Element ? node : node.parentElement;
      if (!el) return true;
      if (rootRef.current?.contains(el)) return true;
      return el.closest("[data-spotlight-ignore]") !== null;
    };
    const mutationObserver = new MutationObserver((records) => {
      if (records.every((r) => isIgnored(r.target))) return;
      elements = document.querySelectorAll<HTMLElement>(EXCLUDE_SELECTOR);
      schedule();
    });
    mutationObserver.observe(document.body, { childList: true, subtree: true });

    const resizeObserver = new ResizeObserver(schedule);
    resizeObserver.observe(document.body);

    return () => {
      window.removeEventListener("resize", schedule);
      window.removeEventListener("scroll", schedule, { capture: true });
      mutationObserver.disconnect();
      resizeObserver.disconnect();
      if (rafId !== null) cancelAnimationFrame(rafId);
    };
  }, [enabled]);

  useEffect(() => {
    if (!enabled) return;

    const pattern = patternRef.current;
    if (!pattern) return;
    const nodes = pattern.querySelectorAll("text");

    const shuffle = (count: number) => {
      if (nodes.length === 0) return;
      for (let i = 0; i < count; i++) {
        const node = nodes[Math.floor(Math.random() * nodes.length)];
        node.textContent = Math.random() < 0.5 ? "0" : "1";
      }
    };

    shuffle(nodes.length);
    const interval = setInterval(() => shuffle(2 + Math.floor(Math.random() * 2)), SHUFFLE_INTERVAL_MS);

    return () => clearInterval(interval);
  }, [enabled]);

  if (!enabled) return null;

  const isLight = theme === "light";
  const glowColor = isLight ? "#05070d" : "#fff2d9";
  const glowBlend = isLight ? "multiply" : "screen";
  const binaryColor = isLight ? "#1c2028" : "#fdf6e6";

  return (
    <svg
      ref={rootRef}
      aria-hidden="true"
      focusable="false"
      className="pointer-events-none fixed inset-0 z-40"
      width="100%"
      height="100%"
    >
      <defs>
        <radialGradient id="spotlight-gradient">
          <stop offset="0%" stopColor="white" stopOpacity="0.55" />
          <stop offset="45%" stopColor="white" stopOpacity="0.28" />
          <stop offset="100%" stopColor="white" stopOpacity="0" />
        </radialGradient>

        <mask id="spotlight-mask" maskUnits="userSpaceOnUse" x="0" y="0" width="100%" height="100%">
          <rect x="0" y="0" width="100%" height="100%" fill="black" />
          <circle ref={circleRef} cx="-1000" cy="-1000" r={RADIUS} fill="url(#spotlight-gradient)" />
          <g ref={cutoutGroupRef} />
        </mask>

        <pattern id="spotlight-binary" patternUnits="userSpaceOnUse" width={TILE_SIZE} height={TILE_SIZE}>
          <g
            ref={patternRef}
            opacity="0.55"
            fill={binaryColor}
            fontFamily="ui-monospace, SFMono-Regular, Menlo, monospace"
            fontSize="10"
          >
            {initialDigits.map((digit, i) => {
              const col = i % GRID_COLS;
              const row = Math.floor(i / GRID_COLS);
              return (
                <text key={i} x={6 + col * (TILE_SIZE / GRID_COLS)} y={12 + row * (TILE_SIZE / GRID_ROWS)}>
                  {digit}
                </text>
              );
            })}
          </g>
        </pattern>
      </defs>

      <rect
        ref={(el) => {
          layerRefs.current[0] = el;
        }}
        x="-1000"
        y="-1000"
        width="0"
        height="0"
        fill={glowColor}
        mask="url(#spotlight-mask)"
        style={{ mixBlendMode: glowBlend }}
      />
      <rect
        ref={(el) => {
          layerRefs.current[1] = el;
        }}
        x="-1000"
        y="-1000"
        width="0"
        height="0"
        fill="url(#spotlight-binary)"
        mask="url(#spotlight-mask)"
      />
    </svg>
  );
}
