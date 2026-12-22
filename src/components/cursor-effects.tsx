"use client";

import { useEffect, useRef, useState } from "react";

interface TrailSample {
  x: number;
  y: number;
  t: number;
}

interface SignalRipple {
  x: number;
  y: number;
  start: number;
  maxRadius: number;
  duration: number;
}

type ReticleMode = "default" | "interactive" | "text";

const TRAIL_MAX_POINTS = 18;
const TRAIL_MAX_AGE_MS = 260;
const RETICLE_RADIUS: Record<ReticleMode, number> = {
  default: 13,
  interactive: 22,
  text: 6,
};
const PRESSED_RADIUS = 9;
const MAGNETIC_MAX_OFFSET = 5;
const MAGNETIC_SCALE = 0.18;

const CARD_SELECTOR =
  ".project-card--lead, .project-card, .lab-card, .blog-card";
const MAGNETIC_SELECTOR = ".button--primary, .site-nav .button--secondary";
const INTERACTIVE_SELECTOR =
  'a, button, summary, [role="button"], label, input[type="checkbox"], input[type="radio"]';
const TEXT_INPUT_SELECTOR =
  'input[type="search"], input[type="text"], input[type="email"], input[type="url"], input[type="tel"], input[type="password"], input:not([type]), textarea';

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

function parseColorToRgb(value: string): [number, number, number] {
  const trimmed = value.trim();
  const hex = trimmed.match(/^#([0-9a-f]{3}|[0-9a-f]{6})$/i);
  if (hex) {
    const raw = hex[1];
    const full =
      raw.length === 3
        ? raw
            .split("")
            .map((ch) => ch + ch)
            .join("")
        : raw;
    return [
      parseInt(full.slice(0, 2), 16),
      parseInt(full.slice(2, 4), 16),
      parseInt(full.slice(4, 6), 16),
    ];
  }
  const rgb = trimmed.match(/^rgba?\(\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)/i);
  if (rgb) {
    return [Number(rgb[1]), Number(rgb[2]), Number(rgb[3])];
  }
  return [0, 100, 217];
}

function readAccentRgb(): [number, number, number] {
  const accent = getComputedStyle(document.documentElement).getPropertyValue(
    "--color-accent",
  );
  return parseColorToRgb(accent);
}

function resolveReticleMode(target: EventTarget | null): ReticleMode {
  if (!(target instanceof Element)) {
    return "default";
  }
  if (target.closest(TEXT_INPUT_SELECTOR)) {
    return "text";
  }
  if (target.closest(INTERACTIVE_SELECTOR)) {
    return "interactive";
  }
  return "default";
}

function clamp(value: number, min: number, max: number): number {
  return Math.min(max, Math.max(min, value));
}

export function CursorEffects() {
  const [enabled, setEnabled] = useState(false);
  const spotlightRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const finePointerMq = getMediaQuery("(pointer: fine) and (hover: hover)");
    const reducedMotionMq = getMediaQuery("(prefers-reduced-motion: reduce)");

    const syncEnabled = () => {
      setEnabled(Boolean(finePointerMq?.matches) && !reducedMotionMq?.matches);
    };

    syncEnabled();
    const removeFine = addMediaListener(finePointerMq, syncEnabled);
    const removeReduced = addMediaListener(reducedMotionMq, syncEnabled);

    return () => {
      removeFine?.();
      removeReduced?.();
    };
  }, []);

  useEffect(() => {
    if (!enabled) {
      return;
    }

    const spotlight = spotlightRef.current;
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext?.("2d") ?? null;

    let accentRgb = readAccentRgb();
    const schemeMq = getMediaQuery("(prefers-color-scheme: dark)");
    const removeScheme = addMediaListener(schemeMq, () => {
      accentRgb = readAccentRgb();
    });

    let width = window.innerWidth;
    let height = window.innerHeight;
    let dpr = Math.min(window.devicePixelRatio || 1, 2);

    const resizeCanvas = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      if (canvas) {
        canvas.width = Math.max(1, Math.round(width * dpr));
        canvas.height = Math.max(1, Math.round(height * dpr));
        canvas.style.width = `${width}px`;
        canvas.style.height = `${height}px`;
      }
      if (ctx) {
        ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      }
    };

    resizeCanvas();

    let pointerX = width * 0.5;
    let pointerY = height * 0.5;
    let reticleX = pointerX;
    let reticleY = pointerY;
    let coreX = pointerX;
    let coreY = pointerY;
    let currentRadius = RETICLE_RADIUS.default;
    let currentOpacity = 0;
    let pointerActive = false;
    let pointerPressed = false;
    let mode: ReticleMode = "default";
    let tickAngle = 0;

    let lastFrameTime = performance.now();
    let rafId = 0;

    const trail: TrailSample[] = [];
    const ripples: SignalRipple[] = [];

    let activeCard: HTMLElement | null = null;
    let activeMagnet: HTMLElement | null = null;

    const clearActiveCard = () => {
      if (activeCard) {
        delete activeCard.dataset.spotActive;
        activeCard = null;
      }
    };

    const clearActiveMagnet = () => {
      if (activeMagnet) {
        activeMagnet.style.setProperty("--mag-x", "0px");
        activeMagnet.style.setProperty("--mag-y", "0px");
        activeMagnet = null;
      }
    };

    const clearCanvas = () => {
      if (ctx) {
        ctx.clearRect(0, 0, width, height);
      }
    };

    const drawFrame = (now: number) => {
      rafId = 0;
      if (document.hidden) {
        return;
      }

      const dt = Math.min(64, Math.max(4, now - lastFrameTime));
      lastFrameTime = now;
      const followRate = 1 - Math.exp(-dt * 0.018);
      const coreRate = 1 - Math.exp(-dt * 0.032);
      const styleRate = 1 - Math.exp(-dt * 0.016);

      reticleX += (pointerX - reticleX) * followRate;
      reticleY += (pointerY - reticleY) * followRate;
      coreX += (pointerX - coreX) * coreRate;
      coreY += (pointerY - coreY) * coreRate;

      const targetRadius = pointerPressed
        ? PRESSED_RADIUS
        : RETICLE_RADIUS[mode];
      const targetOpacity = pointerActive ? (mode === "text" ? 0.32 : 1) : 0;

      currentRadius += (targetRadius - currentRadius) * styleRate;
      currentOpacity += (targetOpacity - currentOpacity) * styleRate;

      if (mode === "interactive" && pointerActive) {
        tickAngle += dt * 0.0014;
      }

      // Prune expired trail samples
      while (trail.length > 0 && now - trail[0].t > TRAIL_MAX_AGE_MS) {
        trail.shift();
      }

      // Prune finished ripples
      for (let i = ripples.length - 1; i >= 0; i -= 1) {
        if (now - ripples[i].start >= ripples[i].duration) {
          ripples.splice(i, 1);
        }
      }

      const [r, g, b] = accentRgb;

      if (ctx) {
        ctx.clearRect(0, 0, width, height);

        // 1. Tapered signal trail (quadratic ribbon)
        if (trail.length > 1) {
          for (let i = 1; i < trail.length; i += 1) {
            const p0 = trail[i - 1];
            const p1 = trail[i];
            const age = (now - p1.t) / TRAIL_MAX_AGE_MS;
            const life = Math.max(0, 1 - age);
            const progress = i / (trail.length - 1);
            const alpha = life * progress;
            if (alpha <= 0.01) {
              continue;
            }
            const midX = (p0.x + p1.x) * 0.5;
            const midY = (p0.y + p1.y) * 0.5;

            ctx.beginPath();
            ctx.moveTo(p0.x, p0.y);
            ctx.quadraticCurveTo(p0.x, p0.y, midX, midY);
            ctx.lineTo(p1.x, p1.y);
            ctx.lineCap = "round";

            // Soft outer glow stroke
            ctx.strokeStyle = `rgba(${r}, ${g}, ${b}, ${(alpha * 0.2).toFixed(3)})`;
            ctx.lineWidth = 1.5 + progress * 6.5;
            ctx.stroke();

            // Crisp inner signal core
            ctx.strokeStyle = `rgba(${r}, ${g}, ${b}, ${(alpha * 0.52).toFixed(3)})`;
            ctx.lineWidth = 0.75 + progress * 1.75;
            ctx.stroke();
          }
        }

        // 2. Click signal ripples (outer ring + echo ring)
        for (const ripple of ripples) {
          const t = clamp((now - ripple.start) / ripple.duration, 0, 1);
          const eased = 1 - Math.pow(1 - t, 3);
          const radius = 5 + eased * ripple.maxRadius;
          const alpha = (1 - t) * 0.58;

          ctx.beginPath();
          ctx.arc(ripple.x, ripple.y, radius, 0, Math.PI * 2);
          ctx.strokeStyle = `rgba(${r}, ${g}, ${b}, ${alpha.toFixed(3)})`;
          ctx.lineWidth = 1.4 - t * 0.7;
          ctx.stroke();

          if (t > 0.14) {
            const innerT = clamp((t - 0.14) / 0.86, 0, 1);
            const innerEased = 1 - Math.pow(1 - innerT, 3);
            const innerRadius = 3 + innerEased * (ripple.maxRadius * 0.58);
            const innerAlpha = (1 - innerT) * 0.3;
            ctx.beginPath();
            ctx.arc(ripple.x, ripple.y, innerRadius, 0, Math.PI * 2);
            ctx.strokeStyle = `rgba(${r}, ${g}, ${b}, ${innerAlpha.toFixed(3)})`;
            ctx.lineWidth = 1;
            ctx.stroke();
          }
        }

        // 3. Spring-following precision reticle
        if (currentOpacity > 0.015) {
          const isInteractive = mode === "interactive";

          ctx.beginPath();
          ctx.arc(reticleX, reticleY, currentRadius, 0, Math.PI * 2);
          if (isInteractive) {
            ctx.fillStyle = `rgba(${r}, ${g}, ${b}, ${(currentOpacity * 0.09).toFixed(3)})`;
            ctx.fill();
          }
          ctx.strokeStyle = `rgba(${r}, ${g}, ${b}, ${(currentOpacity * (isInteractive ? 0.72 : 0.48)).toFixed(3)})`;
          ctx.lineWidth = isInteractive ? 1.25 : 1;
          ctx.stroke();

          // Four rotating precision crosshair ticks when hovering interactive controls
          if (isInteractive && currentRadius > 15) {
            const tickInner = currentRadius + 2;
            const tickOuter = currentRadius + 5.5;
            ctx.strokeStyle = `rgba(${r}, ${g}, ${b}, ${(currentOpacity * 0.75).toFixed(3)})`;
            ctx.lineWidth = 1.2;
            ctx.lineCap = "round";
            for (let i = 0; i < 4; i += 1) {
              const angle = tickAngle + (i * Math.PI) / 2;
              const cos = Math.cos(angle);
              const sin = Math.sin(angle);
              ctx.beginPath();
              ctx.moveTo(reticleX + cos * tickInner, reticleY + sin * tickInner);
              ctx.lineTo(reticleX + cos * tickOuter, reticleY + sin * tickOuter);
              ctx.stroke();
            }
          }

          // Trailing core dot
          if (mode !== "text") {
            ctx.beginPath();
            ctx.arc(coreX, coreY, pointerPressed ? 3 : 2.2, 0, Math.PI * 2);
            ctx.fillStyle = `rgba(${r}, ${g}, ${b}, ${(currentOpacity * 0.75).toFixed(3)})`;
            ctx.fill();
          }
        }
      }

      const settled =
        Math.abs(pointerX - reticleX) < 0.15 &&
        Math.abs(pointerY - reticleY) < 0.15 &&
        Math.abs(pointerX - coreX) < 0.15 &&
        Math.abs(pointerY - coreY) < 0.15 &&
        Math.abs(targetRadius - currentRadius) < 0.1 &&
        Math.abs(targetOpacity - currentOpacity) < 0.01 &&
        trail.length === 0 &&
        ripples.length === 0 &&
        !(mode === "interactive" && pointerActive);

      if (!settled) {
        rafId = requestAnimationFrame(drawFrame);
      }
    };

    const scheduleFrame = () => {
      if (!rafId && !document.hidden) {
        lastFrameTime = performance.now();
        rafId = requestAnimationFrame(drawFrame);
      }
    };

    const updateSpotlightPosition = (x: number, y: number, active: boolean) => {
      if (!spotlight) {
        return;
      }
      spotlight.style.setProperty("--cursor-x", `${x}px`);
      spotlight.style.setProperty("--cursor-y", `${y}px`);
      spotlight.dataset.active = active ? "true" : "false";
    };

    const handlePointerMove = (event: PointerEvent) => {
      if (event.pointerType && event.pointerType !== "mouse" && event.pointerType !== "pen") {
        return;
      }

      const x = event.clientX;
      const y = event.clientY;
      const now = performance.now();

      if (!pointerActive) {
        reticleX = x;
        reticleY = y;
        coreX = x;
        coreY = y;
      }

      pointerX = x;
      pointerY = y;
      pointerActive = true;
      mode = resolveReticleMode(event.target);

      updateSpotlightPosition(x, y, true);

      const last = trail[trail.length - 1];
      if (!last || Math.hypot(x - last.x, y - last.y) > 2) {
        trail.push({ x, y, t: now });
        if (trail.length > TRAIL_MAX_POINTS) {
          trail.shift();
        }
      }

      // Delegated card spotlight
      const nextCard =
        event.target instanceof Element
          ? event.target.closest<HTMLElement>(CARD_SELECTOR)
          : null;
      if (nextCard !== activeCard) {
        clearActiveCard();
        activeCard = nextCard;
      }
      if (activeCard) {
        const rect = activeCard.getBoundingClientRect();
        activeCard.style.setProperty("--spot-x", `${x - rect.left}px`);
        activeCard.style.setProperty("--spot-y", `${y - rect.top}px`);
        activeCard.dataset.spotActive = "true";
      }

      // Delegated magnetic button offset
      const nextMagnet =
        event.target instanceof Element
          ? event.target.closest<HTMLElement>(MAGNETIC_SELECTOR)
          : null;
      if (nextMagnet !== activeMagnet) {
        clearActiveMagnet();
        activeMagnet = nextMagnet;
      }
      if (activeMagnet) {
        const rect = activeMagnet.getBoundingClientRect();
        const offsetX = clamp(
          (x - (rect.left + rect.width * 0.5)) * MAGNETIC_SCALE,
          -MAGNETIC_MAX_OFFSET,
          MAGNETIC_MAX_OFFSET,
        );
        const offsetY = clamp(
          (y - (rect.top + rect.height * 0.5)) * MAGNETIC_SCALE,
          -MAGNETIC_MAX_OFFSET,
          MAGNETIC_MAX_OFFSET,
        );
        activeMagnet.style.setProperty("--mag-x", `${offsetX.toFixed(2)}px`);
        activeMagnet.style.setProperty("--mag-y", `${offsetY.toFixed(2)}px`);
      }

      scheduleFrame();
    };

    const handlePointerDown = (event: PointerEvent) => {
      if (event.pointerType && event.pointerType !== "mouse" && event.pointerType !== "pen") {
        return;
      }
      pointerPressed = true;
      pointerActive = true;
      pointerX = event.clientX;
      pointerY = event.clientY;
      updateSpotlightPosition(event.clientX, event.clientY, true);

      ripples.push({
        x: event.clientX,
        y: event.clientY,
        start: performance.now(),
        maxRadius: 44,
        duration: 420,
      });
      if (ripples.length > 6) {
        ripples.shift();
      }
      scheduleFrame();
    };

    const handlePointerUp = () => {
      if (!pointerPressed) {
        return;
      }
      pointerPressed = false;
      scheduleFrame();
    };

    const handleDeactivate = () => {
      pointerActive = false;
      pointerPressed = false;
      mode = "default";
      if (spotlight) {
        spotlight.dataset.active = "false";
      }
      clearActiveCard();
      clearActiveMagnet();
      scheduleFrame();
    };

    const handleDocumentMouseLeave = (event: MouseEvent) => {
      if (!event.relatedTarget) {
        handleDeactivate();
      }
    };

    const handleVisibilityChange = () => {
      if (document.hidden) {
        if (rafId) {
          cancelAnimationFrame(rafId);
          rafId = 0;
        }
        clearCanvas();
      } else if (pointerActive) {
        scheduleFrame();
      }
    };

    window.addEventListener("pointermove", handlePointerMove, { passive: true });
    window.addEventListener("pointerdown", handlePointerDown, { passive: true });
    window.addEventListener("pointerup", handlePointerUp, { passive: true });
    window.addEventListener("pointercancel", handleDeactivate);
    window.addEventListener("blur", handleDeactivate);
    window.addEventListener("resize", resizeCanvas);
    document.addEventListener("mouseleave", handleDocumentMouseLeave);
    document.addEventListener("visibilitychange", handleVisibilityChange);

    return () => {
      if (rafId) {
        cancelAnimationFrame(rafId);
      }
      removeScheme?.();
      clearActiveCard();
      clearActiveMagnet();
      clearCanvas();
      window.removeEventListener("pointermove", handlePointerMove);
      window.removeEventListener("pointerdown", handlePointerDown);
      window.removeEventListener("pointerup", handlePointerUp);
      window.removeEventListener("pointercancel", handleDeactivate);
      window.removeEventListener("blur", handleDeactivate);
      window.removeEventListener("resize", resizeCanvas);
      document.removeEventListener("mouseleave", handleDocumentMouseLeave);
      document.removeEventListener("visibilitychange", handleVisibilityChange);
    };
  }, [enabled]);

  if (!enabled) {
    return null;
  }

  return (
    <>
      <div
        ref={spotlightRef}
        className="cursor-spotlight"
        data-active="false"
        aria-hidden="true"
      />
      <canvas ref={canvasRef} className="cursor-canvas" aria-hidden="true" />
    </>
  );
}
