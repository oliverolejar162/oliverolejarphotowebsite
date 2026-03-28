import { useEffect, useRef, useCallback } from "react";

/**
 * MobileSceneSnap — v4
 *
 * One-scene-per-swipe snapping for mobile (≤1023px).
 *
 * Architecture:
 *   - preventDefault on vertical touchmove (kills native momentum entirely)
 *   - Finger-tracking during drag (1:1, RAF-batched for smoothness)
 *   - On release: velocity determines direction → advance exactly ONE scene
 *   - Spring-damper animation for natural snap feel
 *
 * Why preventDefault?
 *   Native momentum scrolls through multiple sections uncontrollably.
 *   By owning the scroll ourselves we guarantee one-scene-per-swipe.
 *   RAF batching (one scrollTo per frame) keeps finger-tracking smooth.
 */

interface ScenePoint {
  sectionId: string;
  progress: number;
  label?: string;
}

const SCENE_POINTS: ScenePoint[] = [
  { sectionId: "hero", progress: 0, label: "Hero" },

  { sectionId: "about", progress: 0.12, label: "About: Heading" },
  { sectionId: "about", progress: 0.54, label: "About: Story" },
  { sectionId: "about", progress: 0.90, label: "About: Experience" },

  { sectionId: "portfolio", progress: 0, label: "Portfolio: Heading" },
  { sectionId: "portfolio", progress: 0.30, label: "Portfolio: Gallery" },

  { sectionId: "services", progress: 0, label: "Services: Heading" },
  { sectionId: "services", progress: 0.35, label: "Services: Carousel" },

  { sectionId: "testimonials", progress: 0, label: "Testimonials: Heading" },
  { sectionId: "testimonials", progress: 0.35, label: "Testimonials: Carousel" },

  { sectionId: "contact", progress: 0.20, label: "Contact: Headline" },
  { sectionId: "contact", progress: 0.75, label: "Contact: Info" },

  { sectionId: "footer", progress: 0, label: "Footer" },
];

/* ── Spring-damper animation ──
 * Critically damped spring: fast initial movement, smooth deceleration,
 * no overshoot. Feels natural and iOS-like.
 */
function springTo(
  fromY: number,
  toY: number,
  onFrame: (y: number) => void,
  onDone: () => void,
): () => void {
  let cancelled = false;
  const stiffness = 280;
  const damping = 32;
  const mass = 1;

  let pos = fromY;
  let vel = 0;
  let lastTime: number | null = null;

  function step(now: number) {
    if (cancelled) return;
    if (lastTime === null) { lastTime = now; }
    const dt = Math.min((now - lastTime) / 1000, 0.064);
    lastTime = now;

    const force = -stiffness * (pos - toY) - damping * vel;
    vel += (force / mass) * dt;
    pos += vel * dt;

    const dist = Math.abs(pos - toY);
    const speed = Math.abs(vel);

    if (dist < 0.5 && speed < 10) {
      onFrame(toY);
      onDone();
      return;
    }

    onFrame(pos);
    requestAnimationFrame(step);
  }

  requestAnimationFrame(step);
  return () => { cancelled = true; };
}

/* ── Resolve a ScenePoint to an absolute scroll position ── */
function resolveScrollY(pt: ScenePoint): number {
  const el = document.getElementById(pt.sectionId);
  if (!el) return 0;

  const sectionTop = el.getBoundingClientRect().top + window.scrollY;

  if (pt.progress === 0) return sectionTop;

  // The section's scroll container drives a useScroll offset
  const scrollContainer = el.querySelector<HTMLElement>("div[style*='height']");
  if (!scrollContainer) return sectionTop;

  const containerHeight = scrollContainer.scrollHeight;
  const viewportH = window.innerHeight;
  const scrollableDistance = containerHeight - viewportH;

  return sectionTop + scrollableDistance * pt.progress;
}

/* ── Build a sorted flat list of absolute scroll targets ── */
function buildTargets(): number[] {
  return SCENE_POINTS.map(resolveScrollY);
}

/* ── Find the nearest scene index to current scroll position ── */
function nearestIndex(targets: number[], currentY: number): number {
  let best = 0;
  let bestDist = Infinity;
  for (let i = 0; i < targets.length; i++) {
    const d = Math.abs(targets[i] - currentY);
    if (d < bestDist) { bestDist = d; best = i; }
  }
  return best;
}

/* ════════════════════════════════════════
   EXPORTED COMPONENT
   ════════════════════════════════════════ */
export function MobileSceneSnap() {
  const activeRef    = useRef<number>(-1);   // current scene index
  const animatingRef = useRef(false);
  const cancelAnim   = useRef<(() => void) | null>(null);
  const touchRef     = useRef({ startY: 0, lastY: 0, lastTime: 0, startScrollY: 0 });
  const rafRef       = useRef<number | null>(null);
  const pendingScrollRef = useRef<number | null>(null);
  const directionLocked = useRef<"vertical" | "horizontal" | null>(null);
  const startXRef = useRef(0);

  const isMobile = useCallback(() => window.innerWidth < 1024, []);

  /* ── Commit a pending scroll from RAF ── */
  const flushScroll = useCallback(() => {
    rafRef.current = null;
    if (pendingScrollRef.current !== null) {
      window.scrollTo(0, pendingScrollRef.current);
      pendingScrollRef.current = null;
    }
  }, []);

  /* ── Snap to a specific scene index with spring animation ── */
  const snapTo = useCallback((idx: number) => {
    const targets = buildTargets();
    if (idx < 0) idx = 0;
    if (idx >= targets.length) idx = targets.length - 1;

    activeRef.current = idx;
    animatingRef.current = true;

    if (cancelAnim.current) { cancelAnim.current(); cancelAnim.current = null; }

    const from = window.scrollY;
    const to   = targets[idx];

    cancelAnim.current = springTo(
      from,
      to,
      (y) => window.scrollTo(0, y),
      () => { animatingRef.current = false; },
    );
  }, []);

  /* ── Touch start ── */
  const onTouchStart = useCallback((e: TouchEvent) => {
    if (!isMobile()) return;

    // Cancel any running animation
    if (cancelAnim.current) { cancelAnim.current(); cancelAnim.current = null; }
    animatingRef.current = false;

    const t = e.touches[0];
    startXRef.current = t.clientX;
    directionLocked.current = null;
    touchRef.current = {
      startY: t.clientY,
      lastY:  t.clientY,
      lastTime: Date.now(),
      startScrollY: window.scrollY,
    };

    // Identify current scene
    const targets = buildTargets();
    activeRef.current = nearestIndex(targets, window.scrollY);
  }, [isMobile]);

  /* ── Touch move — 1:1 finger tracking, RAF-batched ── */
  const onTouchMove = useCallback((e: TouchEvent) => {
    if (!isMobile()) return;

    const t = e.touches[0];

    // Lock direction on first significant movement
    if (directionLocked.current === null) {
      const dx = Math.abs(t.clientX - startXRef.current);
      const dy = Math.abs(t.clientY - touchRef.current.startY);
      const threshold = 8;
      if (dx > threshold || dy > threshold) {
        directionLocked.current = dx > dy ? "horizontal" : "vertical";
      } else {
        return; // not enough movement yet
      }
    }

    // Horizontal swipe → let it pass through to carousels
    if (directionLocked.current === "horizontal") return;

    e.preventDefault();

    const dy  = touchRef.current.startY - t.clientY;
    const newY = touchRef.current.startScrollY + dy;

    touchRef.current.lastY    = t.clientY;
    touchRef.current.lastTime = Date.now();

    pendingScrollRef.current = newY;
    if (rafRef.current === null) {
      rafRef.current = requestAnimationFrame(flushScroll);
    }
  }, [isMobile, flushScroll]);

  /* ── Touch end — determine direction from velocity, snap one scene ── */
  const onTouchEnd = useCallback((e: TouchEvent) => {
    if (!isMobile()) return;

    // If it was a horizontal swipe, just reset and bail
    if (directionLocked.current === "horizontal") {
      directionLocked.current = null;
      return;
    }
    directionLocked.current = null;

    if (rafRef.current !== null) {
      cancelAnimationFrame(rafRef.current);
      rafRef.current = null;
      pendingScrollRef.current = null;
    }

    const touch = e.changedTouches[0];
    const elapsed  = Date.now() - touchRef.current.lastTime;
    const deltaY   = touchRef.current.startY - touch.clientY;
    const velocity = elapsed > 0 ? deltaY / elapsed : 0; // px/ms, + = up

    const SWIPE_THRESHOLD_PX  = 12;
    const VELOCITY_THRESHOLD  = 0.2; // px/ms

    const current = activeRef.current;
    let next = current;

    if (Math.abs(deltaY) > SWIPE_THRESHOLD_PX || Math.abs(velocity) > VELOCITY_THRESHOLD) {
      if (deltaY > 0 || velocity > VELOCITY_THRESHOLD) {
        next = current + 1; // swipe up → next scene
      } else {
        next = current - 1; // swipe down → previous scene
      }
    }

    snapTo(next);
  }, [isMobile, snapTo]);

  useEffect(() => {
    if (!isMobile()) return;

    // passive: false so we can preventDefault on touchmove
    const opts = { passive: false } as AddEventListenerOptions;
    document.addEventListener("touchstart", onTouchStart, { passive: true });
    document.addEventListener("touchmove",  onTouchMove,  opts);
    document.addEventListener("touchend",   onTouchEnd,   { passive: true });
    document.addEventListener("touchcancel",onTouchEnd,   { passive: true });

    return () => {
      document.removeEventListener("touchstart", onTouchStart);
      document.removeEventListener("touchmove",  onTouchMove);
      document.removeEventListener("touchend",   onTouchEnd);
      document.removeEventListener("touchcancel",onTouchEnd);
      if (cancelAnim.current) cancelAnim.current();
      if (rafRef.current !== null) cancelAnimationFrame(rafRef.current);
    };
  }, [isMobile, onTouchStart, onTouchMove, onTouchEnd]);

  // No DOM output — this is a behaviour-only component
  return null;
}