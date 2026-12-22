"use client";

import { useEffect, useRef } from "react";

const RIBBON_COUNT = 36;
const VIEWBOX_WIDTH = 480;
const VIEWBOX_HEIGHT = 280;

function getMediaQuery(query: string): MediaQueryList | null {
  if (
    typeof window === "undefined" ||
    typeof window.matchMedia !== "function"
  ) {
    return null;
  }
  const mq = window.matchMedia(query);
  return mq && typeof mq === "object" ? mq : null;
}

function addMediaListener(
  mq: MediaQueryList | null,
  listener: () => void,
): (() => void) | undefined {
  if (!mq || typeof mq.addEventListener !== "function") {
    return undefined;
  }
  mq.addEventListener("change", listener);
  return () => {
    if (typeof mq.removeEventListener === "function") {
      mq.removeEventListener("change", listener);
    }
  };
}

function fmt(value: number): string {
  return value.toFixed(2);
}

export function buildSignalPath(
  index: number,
  phase = 0,
  cursorX = VIEWBOX_WIDTH * 0.5,
  cursorY = VIEWBOX_HEIGHT * 0.5,
  influence = 0,
): string {
  if (phase === 0 && influence === 0) {
    return `M0 140 C90 140 95 ${60 + 4 * index} 155 ${106 + 3 * index}
              S${230 - index} ${305 - 7 * index} ${270 - index} ${140 - 3 * index}
              S${355 - index} ${40 + 6 * index} 383 ${112 + 2 * index} S450 140 480 140`;
  }

  const sigmaSq2 = 2 * 115 * 115;
  const ribbonNorm = (index - (RIBBON_COUNT - 1) / 2) / ((RIBBON_COUNT - 1) / 2);

  const deflect = (px: number, py: number, weight: number): [number, number] => {
    if (influence <= 0.001) {
      return [px, py];
    }
    const dx = px - cursorX;
    const dy = py - cursorY;
    const gauss = Math.exp(-(dx * dx + dy * dy) / sigmaSq2) * influence;
    const ripple = Math.sin(phase * 2.1 + index * 0.22 - px * 0.025) * 10 * gauss;
    const fan = ribbonNorm * 22 * gauss;
    const pullY = (cursorY - py) * 0.42 * gauss;
    const pullX = (cursorX - px) * 0.08 * gauss;
    return [px + pullX * weight, py + (pullY + fan + ripple) * weight];
  };

  const b1 = Math.sin(phase + index * 0.14) * 5.5;
  const b2 = Math.cos(phase * 0.85 - index * 0.11) * 7.5;
  const b3 = Math.sin(phase * 1.1 + index * 0.09) * 5.0;

  const [c1x, c1y] = deflect(90, 140 + b1 * 0.3, 0.35);
  const [c2x, c2y] = deflect(95, 60 + 4 * index + b1, 0.75);
  const [p1x, p1y] = deflect(155, 106 + 3 * index + b2 * 0.6, 1.0);
  const [c3x, c3y] = deflect(230 - index, 305 - 7 * index + b2, 1.0);
  const [p2x, p2y] = deflect(270 - index, 140 - 3 * index + b3 * 0.8, 1.0);
  const [c4x, c4y] = deflect(355 - index, 40 + 6 * index - b2 * 0.8, 0.9);
  const [p3x, p3y] = deflect(383, 112 + 2 * index + b3 * 0.6, 0.7);
  const [c5x, c5y] = deflect(450, 140 + b1 * 0.25, 0.25);

  return `M0 140 C${fmt(c1x)} ${fmt(c1y)} ${fmt(c2x)} ${fmt(c2y)} ${fmt(p1x)} ${fmt(p1y)} S${fmt(c3x)} ${fmt(c3y)} ${fmt(p2x)} ${fmt(p2y)} S${fmt(c4x)} ${fmt(c4y)} ${fmt(p3x)} ${fmt(p3y)} S${fmt(c5x)} ${fmt(c5y)} 480 140`;
}

export function SignalTrace() {
  const svgRef = useRef<SVGSVGElement>(null);
  const pathRefs = useRef<(SVGPathElement | null)[]>([]);
  const probeRef = useRef<SVGCircleElement>(null);

  useEffect(() => {
    const svg = svgRef.current;
    if (!svg) {
      return;
    }

    const finePointerMq = getMediaQuery("(pointer: fine) and (hover: hover)");
    const reducedMotionMq = getMediaQuery("(prefers-reduced-motion: reduce)");

    let isVisible = true;
    let rafId = 0;
    let phase = 0;
    let lastTime = performance.now();

    let targetCursorX = VIEWBOX_WIDTH * 0.5;
    let targetCursorY = VIEWBOX_HEIGHT * 0.5;
    let cursorX = targetCursorX;
    let cursorY = targetCursorY;
    let targetInfluence = 0;
    let influence = 0;

    const canAnimate = () => !reducedMotionMq?.matches && isVisible && !document.hidden;
    const isInteractivePointer = () => Boolean(finePointerMq?.matches) && !reducedMotionMq?.matches;

    const updateDom = () => {
      for (let i = 0; i < RIBBON_COUNT; i += 1) {
        const pathEl = pathRefs.current[i];
        if (pathEl) {
          pathEl.setAttribute(
            "d",
            buildSignalPath(i, phase, cursorX, cursorY, influence),
          );
        }
      }
      const probe = probeRef.current;
      if (probe) {
        probe.setAttribute("cx", fmt(cursorX));
        probe.setAttribute("cy", fmt(cursorY));
        probe.setAttribute("opacity", fmt(influence * 0.72));
      }
    };

    const tick = (now: number) => {
      rafId = 0;
      if (!canAnimate()) {
        return;
      }

      const dt = Math.min(64, Math.max(4, now - lastTime));
      lastTime = now;
      phase += dt * 0.0011;

      const cursorRate = 1 - Math.exp(-dt * 0.014);
      const influenceRate = 1 - Math.exp(-dt * 0.009);
      cursorX += (targetCursorX - cursorX) * cursorRate;
      cursorY += (targetCursorY - cursorY) * cursorRate;
      influence += (targetInfluence - influence) * influenceRate;

      updateDom();
      rafId = requestAnimationFrame(tick);
    };

    const start = () => {
      if (!rafId && canAnimate()) {
        lastTime = performance.now();
        rafId = requestAnimationFrame(tick);
      }
    };

    const stop = () => {
      if (rafId) {
        cancelAnimationFrame(rafId);
        rafId = 0;
      }
    };

    const handlePointerMove = (event: PointerEvent) => {
      if (!isInteractivePointer()) {
        return;
      }
      if (event.pointerType && event.pointerType !== "mouse" && event.pointerType !== "pen") {
        return;
      }
      const rect = svg.getBoundingClientRect();
      if (rect.width <= 0 || rect.height <= 0) {
        return;
      }

      const localX = ((event.clientX - rect.left) / rect.width) * VIEWBOX_WIDTH;
      const localY = ((event.clientY - rect.top) / rect.height) * VIEWBOX_HEIGHT;

      const padX = 140;
      const padY = 120;
      const inside =
        localX >= -padX &&
        localX <= VIEWBOX_WIDTH + padX &&
        localY >= -padY &&
        localY <= VIEWBOX_HEIGHT + padY;

      if (inside) {
        targetCursorX = Math.max(0, Math.min(VIEWBOX_WIDTH, localX));
        targetCursorY = Math.max(0, Math.min(VIEWBOX_HEIGHT, localY));
        const dxOutside =
          localX < 0 ? -localX : localX > VIEWBOX_WIDTH ? localX - VIEWBOX_WIDTH : 0;
        const dyOutside =
          localY < 0 ? -localY : localY > VIEWBOX_HEIGHT ? localY - VIEWBOX_HEIGHT : 0;
        const distOutside = Math.hypot(dxOutside, dyOutside);
        targetInfluence = Math.max(0, 1 - distOutside / 150);
      } else {
        targetInfluence = 0;
      }
    };

    const handleDeactivate = () => {
      targetInfluence = 0;
    };

    const handleVisibilityChange = () => {
      if (document.hidden) {
        stop();
      } else {
        start();
      }
    };

    const handleMotionChange = () => {
      if (reducedMotionMq?.matches) {
        stop();
        phase = 0;
        influence = 0;
        targetInfluence = 0;
        updateDom();
      } else {
        start();
      }
    };

    let observer: IntersectionObserver | null = null;
    if (typeof IntersectionObserver === "function") {
      observer = new IntersectionObserver(
        (entries) => {
          const entry = entries[0];
          isVisible = entry ? entry.isIntersecting : true;
          if (isVisible) {
            start();
          } else {
            stop();
          }
        },
        { threshold: 0.05 },
      );
      observer.observe(svg);
    }

    const removeReduced = addMediaListener(reducedMotionMq, handleMotionChange);
    window.addEventListener("pointermove", handlePointerMove, { passive: true });
    window.addEventListener("blur", handleDeactivate);
    document.addEventListener("mouseleave", handleDeactivate);
    document.addEventListener("visibilitychange", handleVisibilityChange);

    start();

    return () => {
      stop();
      observer?.disconnect();
      removeReduced?.();
      window.removeEventListener("pointermove", handlePointerMove);
      window.removeEventListener("blur", handleDeactivate);
      document.removeEventListener("mouseleave", handleDeactivate);
      document.removeEventListener("visibilitychange", handleVisibilityChange);
    };
  }, []);

  return (
    <svg
      ref={svgRef}
      className="signal-trace"
      viewBox={`0 0 ${VIEWBOX_WIDTH} ${VIEWBOX_HEIGHT}`}
      aria-hidden="true"
    >
      <defs>
        <pattern id="dots" width="16" height="16" patternUnits="userSpaceOnUse">
          <circle cx="8" cy="8" r="1" fill="currentColor" opacity=".22" />
        </pattern>
        <linearGradient id="signal" x1="0%" x2="100%">
          <stop stopColor="currentColor" stopOpacity="0" />
          <stop offset=".25" stopColor="currentColor" stopOpacity=".55" />
          <stop offset=".58" stopColor="currentColor" />
          <stop offset=".82" stopColor="currentColor" stopOpacity=".65" />
          <stop offset="1" stopColor="currentColor" stopOpacity="0" />
        </linearGradient>
        <radialGradient id="signal-probe">
          <stop offset="0%" stopColor="currentColor" stopOpacity="0.95" />
          <stop offset="35%" stopColor="currentColor" stopOpacity="0.35" />
          <stop offset="100%" stopColor="currentColor" stopOpacity="0" />
        </radialGradient>
      </defs>
      <rect width={VIEWBOX_WIDTH} height={VIEWBOX_HEIGHT} fill="url(#dots)" />
      <g fill="none" stroke="url(#signal)" strokeWidth="1.2">
        {Array.from({ length: RIBBON_COUNT }, (_, i) => (
          <path
            key={i}
            ref={(el) => {
              pathRefs.current[i] = el;
            }}
            d={buildSignalPath(i)}
          />
        ))}
      </g>
      <circle
        ref={probeRef}
        cx={VIEWBOX_WIDTH * 0.5}
        cy={VIEWBOX_HEIGHT * 0.5}
        r="26"
        fill="url(#signal-probe)"
        opacity="0"
      />
    </svg>
  );
}
