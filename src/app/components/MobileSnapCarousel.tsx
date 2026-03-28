import { useRef, useState, useEffect, useCallback, type ReactNode } from "react";

/* ════════════════════════════════════════════════════════════════
   MobileSnapCarousel — one-card-at-a-time horizontal snap carousel

   Feels like iOS: 1:1 finger tracking via direct DOM transforms,
   rubber-band at edges, velocity+distance snap decisions, and a
   critically-damped spring settle. No React re-renders during
   drag or animation — only the dot indicator updates via state.
   ════════════════════════════════════════════════════════════════ */

interface MobileSnapCarouselProps {
  children: ReactNode[];
  className?: string;
}

/* ── Critically-damped spring ── */
const STIFFNESS = 260;
const DAMPING = 2 * Math.sqrt(STIFFNESS); // ζ = 1
const DT = 1 / 60;

function springStep(pos: number, vel: number, target: number): [number, number] {
  const d = pos - target;
  const a = -STIFFNESS * d - DAMPING * vel;
  const nv = vel + a * DT;
  const np = pos + nv * DT;
  return [np, nv];
}

export function MobileSnapCarousel({ children, className = "" }: MobileSnapCarouselProps) {
  const viewportRef = useRef<HTMLDivElement>(null);
  const stripRef = useRef<HTMLDivElement>(null);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [containerWidth, setContainerWidth] = useState(0);
  const count = children.length;

  /* ── Mutable refs for imperative animation ── */
  const pos = useRef(0);            // current translateX (px)
  const raf = useRef(0);
  const wRef = useRef(0);           // container width cache (always in sync with state)
  const idxRef = useRef(0);         // mirrors currentIndex without re-render lag

  const applyTransform = () => {
    if (stripRef.current) {
      stripRef.current.style.transform = `translate3d(${pos.current}px, 0, 0)`;
    }
  };

  /* ── Measure ── */
  const measure = useCallback(() => {
    if (viewportRef.current) {
      const w = viewportRef.current.clientWidth;
      wRef.current = w;
      setContainerWidth(w);
      // Re-snap after resize
      pos.current = -idxRef.current * w;
      applyTransform();
    }
  }, []);

  useEffect(() => {
    measure();
    window.addEventListener("resize", measure);
    const t = setTimeout(measure, 100);
    return () => {
      window.removeEventListener("resize", measure);
      clearTimeout(t);
    };
  }, [measure]);

  /* ── Touch handling ── */
  useEffect(() => {
    const el = viewportRef.current;
    if (!el) return;

    let startX = 0;
    let startY = 0;
    let lastX = 0;
    let lastTime = 0;
    let velocity = 0; // px/ms
    let decided = false;
    let isHorizontal = false;
    let dragStart = 0;

    const cancelAnim = () => {
      if (raf.current) { cancelAnimationFrame(raf.current); raf.current = 0; }
    };

    const onTouchStart = (e: TouchEvent) => {
      cancelAnim();
      const t = e.touches[0];
      startX = t.clientX;
      startY = t.clientY;
      lastX = startX;
      lastTime = performance.now();
      velocity = 0;
      decided = false;
      isHorizontal = false;
      dragStart = pos.current;
    };

    const onTouchMove = (e: TouchEvent) => {
      const t = e.touches[0];
      const cx = t.clientX;
      const cy = t.clientY;

      if (!decided) {
        const dx = Math.abs(cx - startX);
        const dy = Math.abs(cy - startY);
        if (dx > 6 || dy > 6) {
          decided = true;
          isHorizontal = dx > dy;
        }
        if (!decided) return;
      }

      if (!isHorizontal) return;
      e.preventDefault();

      // Velocity
      const now = performance.now();
      const dt = now - lastTime;
      if (dt > 0) {
        const iv = (cx - lastX) / dt;
        velocity = 0.6 * velocity + 0.4 * iv;
      }
      lastX = cx;
      lastTime = now;

      // 1:1 drag + rubber-band
      const w = wRef.current;
      const totalDx = cx - startX;
      let raw = dragStart + totalDx;
      const minX = -(count - 1) * w;

      if (raw > 0) {
        raw = raw * 0.22;
      } else if (raw < minX) {
        raw = minX + (raw - minX) * 0.22;
      }

      pos.current = raw;
      applyTransform();
    };

    const onTouchEnd = () => {
      if (!isHorizontal) return;

      const w = wRef.current;
      if (w === 0) return;
      const activeIdx = idxRef.current;
      const displacement = pos.current - (-activeIdx * w);

      const VEL_THRESH = 0.25;  // px/ms
      const DIST_THRESH = w * 0.2;

      let targetIdx = activeIdx;

      if (velocity < -VEL_THRESH || displacement < -DIST_THRESH) {
        targetIdx = Math.min(activeIdx + 1, count - 1);
      } else if (velocity > VEL_THRESH || displacement > DIST_THRESH) {
        targetIdx = Math.max(activeIdx - 1, 0);
      }

      idxRef.current = targetIdx;
      setCurrentIndex(targetIdx);

      // Spring animate to target
      const target = -targetIdx * w;
      let p = pos.current;
      let v = velocity * 16.67; // px/ms → ~px/frame

      cancelAnim();

      const step = () => {
        [p, v] = springStep(p, v, target);

        if (Math.abs(p - target) < 0.3 && Math.abs(v) < 0.3) {
          pos.current = target;
          applyTransform();
          raf.current = 0;
          return;
        }

        pos.current = p;
        applyTransform();
        raf.current = requestAnimationFrame(step);
      };

      raf.current = requestAnimationFrame(step);
    };

    const onTouchCancel = () => {
      if (!isHorizontal) return;
      // Snap back
      const target = -idxRef.current * wRef.current;
      pos.current = target;
      applyTransform();
    };

    el.addEventListener("touchstart", onTouchStart, { passive: true });
    el.addEventListener("touchmove", onTouchMove, { passive: false });
    el.addEventListener("touchend", onTouchEnd, { passive: true });
    el.addEventListener("touchcancel", onTouchCancel, { passive: true });

    return () => {
      cancelAnim();
      el.removeEventListener("touchstart", onTouchStart);
      el.removeEventListener("touchmove", onTouchMove);
      el.removeEventListener("touchend", onTouchEnd);
      el.removeEventListener("touchcancel", onTouchCancel);
    };
  }, [count]);

  return (
    <div className={`relative ${className}`}>
      {/* Carousel viewport */}
      <div ref={viewportRef} className="w-full overflow-hidden">
        <div
          ref={stripRef}
          className="flex will-change-transform"
          style={{ transform: "translate3d(0px, 0, 0)" }}
        >
          {children.map((child, i) => (
            <div
              key={i}
              className="shrink-0 px-4 sm:px-6"
              style={{ width: containerWidth > 0 ? `${containerWidth}px` : "100vw" }}
            >
              {child}
            </div>
          ))}
        </div>
      </div>

      {/* Dot indicators */}
      <div className="flex items-center justify-center gap-3 mt-4 landscape:mt-2">
        {children.map((_, i) => (
          <div
            key={i}
            className="w-2 h-2 rounded-full bg-[#C9A96E] transition-all duration-300"
            style={{
              opacity: i === currentIndex ? 0.9 : 0.2,
              transform: `scale(${i === currentIndex ? 1 : 0.6})`,
            }}
          />
        ))}
      </div>
    </div>
  );
}