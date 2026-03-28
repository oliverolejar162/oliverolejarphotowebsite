import { useRef, useState, useEffect, useCallback } from "react";
import { motion, useScroll, useTransform, MotionValue } from "motion/react";
import { ImageWithFallback } from "./figma/ImageWithFallback";
import { Link } from "react-router";
import { ScrollIndicator } from "./ScrollIndicator";

/* ────────────────────────────────────────
   Showcase items for horizontal gallery
   ──────────────────────────────────────── */
const showcaseItems = [
  {
    id: 1,
    category: "Svatby",
    image: "https://ik.imagekit.io/pga8unuc3/Deanna%20website%20images/weddings/WEBP/Wedding%20(44).webp",
    title: "Posvátný začátek",
    subtitle: "Svatba",
  },
  {
    id: 20,
    category: "Svatby",
    image: "https://ik.imagekit.io/pga8unuc3/Deanna%20website%20images/weddings/WEBP/Wedding%20(2).webp",
    title: "Zlatý závoj",
    subtitle: "Svatba",
  },
  {
    id: 10,
    category: "Zásnuby",
    image: "https://ik.imagekit.io/pga8unuc3/Deanna%20website%20images/engagement/Webp/Engagement%20(41).webp?updatedAt=1773848269552",
    title: "Okouzlena",
    subtitle: "Zásnubní focení",
  },
  {
    id: 3,
    category: "Svatby",
    image: "https://ik.imagekit.io/pga8unuc3/Deanna%20website%20images/weddings/WEBP/Wedding%20(7).jpg?updatedAt=1774125556089",
    title: "Zlatý svazek",
    subtitle: "Svatba",
  },
  {
    id: 21,
    category: "Svatby",
    image: "https://ik.imagekit.io/pga8unuc3/Deanna%20website%20images/weddings/WEBP/Wedding%20(5).jpg?updatedAt=1774125556063",
    title: "Hedvábí a svíčky",
    subtitle: "Svatba",
  },
  {
    id: 13,
    category: "Těhotenství",
    image: "https://ik.imagekit.io/pga8unuc3/Deanna%20website%20images/Maternity/WEBP/Maternity%20(16).webp?updatedAt=1773848263752",
    title: "Mateřský svit",
    subtitle: "Těhotenské focení",
  },
  {
    id: 22,
    category: "Svatby",
    image: "https://ik.imagekit.io/pga8unuc3/Deanna%20website%20images/weddings/WEBP/Wedding%20(14).webp",
    title: "Sametový obřad",
    subtitle: "Svatba",
  },
  {
    id: 5,
    category: "Události",
    image: "https://ik.imagekit.io/pga8unuc3/Deanna%20website%20images/events/WEBP/Event.webp?updatedAt=1773848269065",
    title: "Velká ouvertura",
    subtitle: "Živý koncert",
  },
  {
    id: 23,
    category: "Svatby",
    image: "https://ik.imagekit.io/pga8unuc3/Deanna%20website%20images/weddings/WEBP/Wedding%20(18).webp",
    title: "Velkolepý první tanec",
    subtitle: "Svatba",
  },
  {
    id: 12,
    category: "Zásnuby",
    image: "https://ik.imagekit.io/pga8unuc3/Deanna%20website%20images/engagement/Webp/Engagement%20(47).webp?updatedAt=1773848269873",
    title: "Navždy",
    subtitle: "Zásnubní focení",
  },
  {
    id: 24,
    category: "Svatby",
    image: "https://ik.imagekit.io/pga8unuc3/Deanna%20website%20images/weddings/WEBP/Wedding%20(22).webp",
    title: "Soumrakový valčík",
    subtitle: "Svatba",
  },
];

const CARD_COUNT = showcaseItems.length;

/* ────────────────────────────────────────
   Gallery Card (desktop — scroll-driven)
   ──────────────────────────────────────── */
function GalleryCard({
  item,
  index,
  progress,
}: {
  item: (typeof showcaseItems)[0];
  index: number;
  progress: MotionValue<number>;
}) {
  const entryPoint = 0.38 + (index * 0.34) / CARD_COUNT;
  const cardOpacity = useTransform(
    progress,
    [Math.max(entryPoint - 0.06, 0.34), entryPoint],
    [0.3, 1]
  );
  const cardScale = useTransform(
    progress,
    [Math.max(entryPoint - 0.06, 0.34), entryPoint],
    [0.92, 1]
  );

  return (
    <motion.div
      className="shrink-0 relative overflow-hidden group h-full aspect-[3/4]"
      style={{ opacity: cardOpacity, scale: cardScale }}
    >
      <CardInner item={item} />
    </motion.div>
  );
}

/* ────────────────────────────────────────
   Card inner content (shared mobile/desktop)
   ──────────────────────────────────────── */
function CardInner({ item }: { item: (typeof showcaseItems)[0] }) {
  return (
    <div className="relative w-full h-full">
      {/* Zoom wrapper — scale the div, not the img, for smooth GPU-composited animation.
          Tailwind v4 scale-* emits CSS `scale`, so we transition it explicitly here. */}
      <div
        className="w-full h-full lg:group-hover:scale-105"
        style={{
          transition: "scale 0.7s cubic-bezier(0.25, 0.46, 0.45, 0.94)",
          willChange: "scale",
        }}
      >
        <ImageWithFallback
          src={item.image}
          alt={item.title}
          loading="lazy"
          decoding="async"
          className="w-full h-full object-cover"
        />
      </div>
      <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/10 to-transparent" />
      <div className="absolute inset-3 border border-[#C9A96E]/20 transition-colors duration-500 lg:inset-4" />
      <div className="absolute bottom-0 left-0 right-0 p-5 lg:p-8">
        <p
          className="text-[#C9A96E]/70 tracking-[0.35em] uppercase mb-2"
          style={{
            fontFamily: "'Montserrat', sans-serif",
            fontSize: "8px",
            fontWeight: 400,
          }}
        >
          {item.category}
        </p>
        <p
          className="text-white/90"
          style={{
            fontFamily: "'Cormorant Garamond', serif",
            fontSize: "clamp(22px, 3vw, 34px)",
            fontWeight: 400,
            lineHeight: 1.15,
          }}
        >
          {item.title}
        </p>
        <p
          className="text-white/40 mt-1"
          style={{
            fontFamily: "'Montserrat', sans-serif",
            fontSize: "11px",
            fontWeight: 300,
            letterSpacing: "0.1em",
          }}
        >
          {item.subtitle}
        </p>
      </div>
    </div>
  );
}

/* ════════════════════════════════════════════
   MOBILE CAROUSEL — touch-driven, no scroll
   ════════════════════════════════════════════

   A standalone horizontal carousel for mobile.
   - Horizontal swipes drag the gallery 1:1 with the finger
   - Momentum on release with exponential friction
   - Completely decoupled from page scroll (vertical swipes pass through)
   - Progress bar tracks carousel position
*/
function MobileCarousel() {
  const stripRef = useRef<HTMLDivElement>(null);
  const [carouselX, setCarouselX] = useState(0);
  const [maxOffset, setMaxOffset] = useState(0);
  const [stripPadding, setStripPadding] = useState(0);
  const rafId = useRef(0);

  // Calculate strip dimensions
  const recalcDims = useCallback(() => {
    const el = stripRef.current;
    if (!el) return;
    const pad = window.innerHeight * 0.03;
    setStripPadding(pad);
    const stripW = el.scrollWidth;
    const containerW = el.parentElement?.clientWidth ?? window.innerWidth;
    setMaxOffset(Math.max(0, stripW - containerW + pad * 2));
  }, []);

  useEffect(() => {
    recalcDims();
    window.addEventListener("resize", recalcDims);
    // Recalc after images load
    const timer = setTimeout(recalcDims, 500);
    return () => {
      window.removeEventListener("resize", recalcDims);
      clearTimeout(timer);
    };
  }, [recalcDims]);

  // Touch handling
  useEffect(() => {
    const el = stripRef.current?.parentElement; // the container div
    if (!el) return;

    let startX = 0;
    let startY = 0;
    let lastX = 0;
    let lastTime = 0;
    let velocity = 0;
    let decided = false;
    let isHorizontal = false;
    let dragStartCarouselX = 0;

    const FRICTION = 0.965;
    const MIN_VELOCITY = 0.15; // px/frame

    const cancelMomentum = () => {
      if (rafId.current) {
        cancelAnimationFrame(rafId.current);
        rafId.current = 0;
      }
    };

    const clamp = (v: number) => Math.max(-maxOffset, Math.min(0, v));

    const rubberBand = (offset: number): number => {
      // Rubber-band effect at edges
      if (offset > 0) {
        return offset * 0.25; // resist pulling past start
      }
      if (offset < -maxOffset) {
        const over = offset + maxOffset;
        return -maxOffset + over * 0.25; // resist pulling past end
      }
      return offset;
    };

    const startMomentum = (v: number) => {
      cancelMomentum();
      let frameVelocity = v * 16.67; // px/ms → px/frame

      const step = () => {
        frameVelocity *= FRICTION;
        if (Math.abs(frameVelocity) < MIN_VELOCITY) {
          rafId.current = 0;
          // Snap back from rubber-band if needed
          setCarouselX((prev) => clamp(prev));
          return;
        }
        setCarouselX((prev) => {
          const next = prev + frameVelocity;
          // Apply light resistance at edges during momentum
          if (next > 0 || next < -maxOffset) {
            frameVelocity *= 0.85; // extra drag at edges
            return clamp(next);
          }
          return next;
        });
        rafId.current = requestAnimationFrame(step);
      };
      rafId.current = requestAnimationFrame(step);
    };

    const onTouchStart = (e: TouchEvent) => {
      cancelMomentum();
      const t = e.touches[0];
      startX = t.clientX;
      startY = t.clientY;
      lastX = startX;
      lastTime = performance.now();
      velocity = 0;
      decided = false;
      isHorizontal = false;
      setCarouselX((prev) => {
        dragStartCarouselX = prev;
        return prev;
      });
    };

    const onTouchMove = (e: TouchEvent) => {
      const t = e.touches[0];
      const curX = t.clientX;
      const curY = t.clientY;

      if (!decided) {
        const dx = Math.abs(curX - startX);
        const dy = Math.abs(curY - startY);
        if (dx > 6 || dy > 6) {
          decided = true;
          isHorizontal = dx > dy;
        }
        if (!decided) return;
      }

      // Vertical → let native scroll + MobileSceneSnap handle it
      if (!isHorizontal) return;

      // Prevent native scroll and back/forward nav
      e.preventDefault();

      // Velocity tracking
      const now = performance.now();
      const dt = now - lastTime;
      const dx = curX - lastX;
      if (dt > 0) {
        const instantV = dx / dt; // px/ms (positive = swipe right)
        velocity = 0.6 * velocity + 0.4 * instantV;
      }
      lastX = curX;
      lastTime = now;

      // Move carousel 1:1 with finger
      const totalDx = curX - startX;
      const raw = dragStartCarouselX + totalDx;
      setCarouselX(rubberBand(raw));
    };

    const onTouchEnd = () => {
      if (!isHorizontal) return;
      if (Math.abs(velocity) > 0.05) {
        startMomentum(velocity);
      } else {
        // No velocity — snap back from rubber-band
        setCarouselX((prev) => clamp(prev));
      }
    };

    el.addEventListener("touchstart", onTouchStart, { passive: true });
    el.addEventListener("touchmove", onTouchMove, { passive: false });
    el.addEventListener("touchend", onTouchEnd, { passive: true });

    const onTouchCancel = () => {
      cancelMomentum();
      setCarouselX((prev) => clamp(prev));
    };
    el.addEventListener("touchcancel", onTouchCancel, { passive: true });

    return () => {
      cancelMomentum();
      el.removeEventListener("touchstart", onTouchStart);
      el.removeEventListener("touchmove", onTouchMove);
      el.removeEventListener("touchend", onTouchEnd);
      el.removeEventListener("touchcancel", onTouchCancel);
    };
  }, [maxOffset]);

  // Progress for the bar (0 → 1)
  const progress = maxOffset > 0 ? Math.min(1, Math.max(0, -carouselX / maxOffset)) : 0;

  return (
    <div className="w-full">
      {/* Gallery strip */}
      <div className="relative h-[48vh] overflow-hidden">
        <div
          ref={stripRef}
          className="flex items-center gap-[2vh] h-full will-change-transform"
          style={{
            transform: `translate3d(${carouselX}px, 0, 0)`,
            paddingLeft: `${stripPadding}px`,
            paddingRight: `${stripPadding}px`,
          }}
        >
          {showcaseItems.map((item) => (
            <div
              key={item.id}
              className="shrink-0 relative overflow-hidden group h-full aspect-[3/4]"
            >
              <CardInner item={item} />
            </div>
          ))}
        </div>
      </div>

      {/* Progress bar */}
      <div className="px-4 sm:px-6 mt-5 hidden lg:block">
        <div className="flex items-center gap-4">
          <div className="flex-1 h-px bg-white/[0.06] relative overflow-hidden">
            <div
              className="absolute inset-y-0 left-0 bg-[#C9A96E]/40 origin-left transition-transform duration-100"
              style={{ transform: `scaleX(${progress})` }}
            />
          </div>
          <div
            className="w-2 h-2 border border-[#C9A96E]/40 transition-transform duration-300"
            style={{ transform: `rotate(${progress * 360}deg)` }}
          />
        </div>
      </div>
    </div>
  );
}

/* ════════════════════════════════════════
   MAIN SECTION — fullscreen sticky scroll
   ════════════════════════════════════════ */
export function PortfolioSection() {
  const containerRef = useRef<HTMLDivElement>(null);
  const stickyRef = useRef<HTMLDivElement>(null);
  const galleryRef = useRef<HTMLDivElement>(null);

  const [isDesktop, setIsDesktop] = useState(false);

  useEffect(() => {
    const mql = window.matchMedia("(min-width: 1024px)");
    const update = () => setIsDesktop(mql.matches);
    update();
    mql.addEventListener("change", update);
    return () => mql.removeEventListener("change", update);
  }, []);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"],
  });

  /* ── Desktop: Horizontal wheel → vertical scroll ── */
  useEffect(() => {
    const el = stickyRef.current;
    if (!el) return;

    const onWheel = (e: WheelEvent) => {
      // Only on desktop (lg+)
      if (window.innerWidth < 1024) return;
      if (Math.abs(e.deltaX) > Math.abs(e.deltaY) && Math.abs(e.deltaX) > 2) {
        e.preventDefault();
        window.scrollBy({ top: e.deltaX * 1.5, behavior: "instant" as ScrollBehavior });
      }
    };

    el.addEventListener("wheel", onWheel, { passive: false });
    return () => el.removeEventListener("wheel", onWheel);
  }, []);

  /*
   * TIMELINE (0 → 1 over ~650vh) — DESKTOP ONLY for gallery translation
   *
   * 0.00 – 0.06  : Heading + label fade in, centered
   * 0.06 – 0.22  : Heading holds center (extended dwell)
   * 0.22 – 0.28  : Heading group slides up, gallery strip fades in
   * 0.28 – 0.34  : Gallery visible, heading settled — pause before scroll
   * 0.34 – 0.88  : Horizontal gallery strip translates left (DESKTOP ONLY)
   * 0.86 – 0.92  : Gallery holds, CTA + counter fade in
   * 0.92 – 1.00  : Hold, release
   *
   * MOBILE: heading animates with scroll, then the gallery is a standalone
   * touch-driven carousel (no scroll-to-translate mapping).
   */

  // ── Heading ──
  const headerTop = useTransform(scrollYProgress, [0.20, 0.26], ["50%", "14%"]);
  const headerTranslateY = useTransform(scrollYProgress, [0.20, 0.26], ["-50%", "0%"]);

  // Heading starts larger when centered, shrinks as it moves to resting position
  const headingScale = useTransform(scrollYProgress, (v) => {
    if (!isDesktop) return 1;
    const t = Math.max(0, Math.min(1, (v - 0.20) / 0.06));
    const eased = 1 - (1 - t) * (1 - t);
    return 1.3 - 0.3 * eased;
  });

  // ── Gallery + CTA fade (scroll-driven on both mobile & desktop) ──
  const galleryOpacity = useTransform(scrollYProgress, [0.24, 0.30], [0, 1]);
  const ctaOpacity = useTransform(scrollYProgress, [0.24, 0.30], [0, 1]);
  const ctaY = useTransform(scrollYProgress, [0.24, 0.30], [30, 0]);

  // ── Desktop-only: gallery strip progress bar ──
  const progressBarScale = useTransform(scrollYProgress, [0.34, 0.88], [0, 1]);
  const diamondRotation = useTransform(scrollYProgress, [0.34, 0.88], [0, 360]);

  return (
    <section id="portfolio" className="relative bg-[#111111]">
      {/* Tall scroll container */}
      <div ref={containerRef} className="relative" style={{ height: "325vh", position: "relative" }}>
        {/* Sticky viewport */}
        <div
          ref={stickyRef}
          className="sticky top-0 h-[100dvh] w-full overflow-hidden"
        >
          {/* Subtle ambient glow */}
          <div className="absolute inset-0 pointer-events-none">
            <div
              className="absolute top-1/3 right-0 w-[500px] h-[500px] rounded-full lg:w-[800px] lg:h-[800px]"
              style={{
                background:
                  "radial-gradient(circle, rgba(201,169,110,0.03) 0%, transparent 70%)",
              }}
            />
          </div>

          {/* ── Scroll to explore indicator ── */}
          <ScrollIndicator progress={scrollYProgress} />

          {/* ── Heading Group (moves from center to top) ── */}
          <motion.div
            className="absolute left-0 right-0 z-10 pointer-events-none"
            style={{ top: headerTop, translateY: headerTranslateY, scale: headingScale }}
          >
            <div className="text-center px-6">
              <p
                className="text-[#C9A96E] tracking-[0.4em] uppercase mb-3"
                style={{
                  fontFamily: "'Montserrat', sans-serif",
                  fontSize: "10px",
                  fontWeight: 400,
                }}
              >
                Vybrané práce
              </p>
              <h2
                className="text-white"
                style={{
                  fontFamily: "'Cormorant Garamond', serif",
                  fontSize: "clamp(26px, 4vw, 52px)",
                  fontWeight: 300,
                  lineHeight: 1.1,
                }}
              >
                Moje <span className="italic">Portfolio</span>
              </h2>
            </div>
          </motion.div>

          {/* ── Gallery — MOBILE: standalone carousel ── */}
          <motion.div
            className="absolute top-[28%] left-0 right-0 lg:hidden"
            style={{ opacity: galleryOpacity }}
          >
            <MobileCarousel />
          </motion.div>

          {/* ── Gallery — DESKTOP: scroll-driven strip ── */}
          <motion.div
            className="absolute top-[28%] left-0 h-[50%] items-center hidden lg:flex pointer-events-none"
            style={{ opacity: galleryOpacity }}
          >
            <DesktopGalleryStrip progress={scrollYProgress} />
          </motion.div>

          {/* ── Desktop scroll progress bar ── */}
          <div className="absolute bottom-[14%] left-20 right-20 lg:bottom-[18%] z-10 hidden lg:block">
            <motion.div style={{ opacity: galleryOpacity }}>
              <div className="flex items-center gap-4">
                <div className="flex-1 h-px bg-white/[0.06] relative overflow-hidden">
                  <motion.div
                    className="absolute inset-y-0 left-0 bg-[#C9A96E]/40 origin-left"
                    style={{ scaleX: progressBarScale }}
                  />
                </div>
                <motion.div
                  className="w-2 h-2 rotate-45 border border-[#C9A96E]/40"
                  style={{ rotate: diamondRotation }}
                />
              </div>
              {/* Category indicators */}
              <div className="flex justify-between mt-3">
                {["Svatby", "Zásnuby", "Těhotenství", "Události"].map(
                  (cat) => (
                    <p
                      key={cat}
                      className="text-white/20 tracking-[0.2em] uppercase"
                      style={{
                        fontFamily: "'Montserrat', sans-serif",
                        fontSize: "8px",
                        fontWeight: 400,
                      }}
                    >
                      {cat}
                    </p>
                  )
                )}
              </div>
            </motion.div>
          </div>

          {/* ── CTA ── */}
          <motion.div
            className="absolute bottom-[12%] left-0 right-0 flex justify-center z-20 px-4 lg:bottom-[5%]"
            style={{ opacity: ctaOpacity, y: ctaY }}
          >
            <Link
              to="/portfolio"
              className="inline-block px-7 py-3 border border-[#C9A96E]/30 text-[#C9A96E] tracking-[0.3em] uppercase hover:bg-[#C9A96E]/10 hover:border-[#C9A96E]/60 transition-all duration-500 sm:px-10 sm:py-3.5"
              style={{
                fontFamily: "'Montserrat', sans-serif",
                fontSize: "10px",
                fontWeight: 400,
              }}
            >
              Zobrazit celé portfolio
            </Link>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

/* ────────────────────────────────────────
   Desktop Gallery Strip — scroll-driven
   ──────────────────────────────────────── */
function DesktopGalleryStrip({ progress }: { progress: MotionValue<number> }) {
  const [dims, setDims] = useState({ vw: 1920, vh: 1080 });

  useEffect(() => {
    const update = () =>
      setDims({ vw: window.innerWidth, vh: window.innerHeight });
    update();
    window.addEventListener("resize", update);
    return () => window.removeEventListener("resize", update);
  }, []);

  const dCardH = dims.vh * 0.50;
  const dCardW = dCardH * 0.75;
  const dGap = dims.vh * 0.02;
  const dStripW = CARD_COUNT * dCardW + (CARD_COUNT - 1) * dGap;
  const dStartX = dims.vh * 0.04;
  const dEndX = -(dStripW - dims.vw + dims.vh * 0.04);

  const translateDesktop = useTransform(
    progress,
    [0.34, 0.88],
    [dStartX, dEndX]
  );

  return (
    <motion.div
      className="flex items-center gap-[2vh] h-full"
      style={{ x: translateDesktop }}
    >
      {showcaseItems.map((item, i) => (
        <GalleryCard key={item.id} item={item} index={i} progress={progress} />
      ))}
    </motion.div>
  );
}