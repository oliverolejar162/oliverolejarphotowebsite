import { useRef, useEffect, useState, useCallback } from "react";
import { motion, useScroll, useTransform, MotionValue } from "motion/react";
import { Quote } from "lucide-react";
import { ScrollIndicator } from "./ScrollIndicator";
import { MobileSnapCarousel } from "./MobileSnapCarousel";

const testimonials = [
  {
    id: 1,
    name: "Victoria & James",
    initials: "V&J",
    occasion: "Svatba · Phipps Conservatory",
    quote:
      "Ze svých svatebních fotografií jsme stále nadšení. Každý snímek je lepší, než jsme si kdy dokázali představit. Stále se k nim vracíme. Nejlepší rozhodnutí, jaké jsme pro ten den udělali.",
  },
  {
    id: 2,
    name: "Dr. Elaine Mitchell",
    initials: "EM",
    occasion: "Zásnubní focení",
    quote:
      "Naprosto profesionální a přitom velmi příjemná spolupráce. Cítili jsme se zcela uvolněně a zásnubní fotografie předčily naše očekávání. Každá koruna dobře investovaná.",
  },
  {
    id: 3,
    name: "The Sterling Foundation",
    initials: "SF",
    occasion: "Výroční gala · Carnegie Museum",
    quote:
      "Olivera Olejára jsme si na výroční gala rezervovali třikrát za sebou. Vždy dorazí připravený, pracuje nenápadně a výsledky jsou pokaždé výborné. Nikoho jiného bychom si nepřáli.",
  },
  {
    id: 4,
    name: "Jess R.",
    occasion: "Těhotenské focení · Exteriér",
    quote:
      "Šla jsem na focení nervózní, ale hned mi bylo dobře. Fotografie jsou nádherné a stále se na ně dívám. Jsem tak ráda, že jsme se rozhodli pro Oliver Olejár Photography.",
  },
];

const TESTIMONIAL_COUNT = testimonials.length;

/* ────────────────────────────────────────
   Mobile scene timing (for snap carousel dots)
   ──────────────────────────────────────── */
const SCENE_START = 0.28;
const SCENE_SPAN = 0.17;

function getSceneRange(index: number) {
  const start = SCENE_START + index * SCENE_SPAN;
  return {
    fadeIn: [start, start + 0.04] as [number, number],
    hold: [start + 0.04, start + 0.12] as [number, number],
    fadeOut: [start + 0.12, start + SCENE_SPAN] as [number, number],
    full: [start, start + SCENE_SPAN] as [number, number],
  };
}

/* ────────────────────────────────────────
   Desktop: All 4 cards in a 2×2 grid
   ──────────────────────────────────────── */
function DesktopAllCardsGrid({
  progress,
}: {
  progress: MotionValue<number>;
}) {
  const gridOpacity = useTransform(
    progress,
    [0.28, 0.36, 0.92, 1],
    [0, 1, 1, 1]
  );
  const gridY = useTransform(progress, [0.28, 0.36], [50, 0]);
  const gridScale = useTransform(progress, [0.28, 0.36], [0.95, 1]);

  return (
    <motion.div
      className="w-full max-w-[1400px] pointer-events-auto"
      style={{
        opacity: gridOpacity,
        y: gridY,
        scale: gridScale,
        transformOrigin: "center center",
      }}
    >
      <div className="grid grid-cols-4 gap-4 xl:gap-6 items-stretch">
        {testimonials.map((testimonial, i) => (
          <DesktopTestimonialCard
            key={testimonial.id}
            testimonial={testimonial}
            index={i}
            progress={progress}
          />
        ))}
      </div>
    </motion.div>
  );
}

function DesktopTestimonialCard({
  testimonial,
  index,
  progress,
}: {
  testimonial: (typeof testimonials)[number];
  index: number;
  progress: MotionValue<number>;
}) {
  const stagger = index * 0.02;
  const num = String(index + 1).padStart(2, "0");

  const cardOpacity = useTransform(
    progress,
    [0.28 + stagger, 0.34 + stagger],
    [0, 1]
  );
  const cardY = useTransform(
    progress,
    [0.28 + stagger, 0.34 + stagger],
    [30, 0]
  );
  const lineScale = useTransform(
    progress,
    [0.32 + stagger, 0.38 + stagger],
    [0, 1]
  );

  return (
    <motion.div className="relative h-full" style={{ opacity: cardOpacity, y: cardY }}>
      {/* Content card */}
      <div
        className="relative h-full flex flex-col border border-white/[0.06] p-6 pt-7 xl:p-8 xl:pt-9 group hover:border-[#C9A96E]/15 transition-colors duration-500"
        style={{
          background:
            "linear-gradient(160deg, rgba(201,169,110,0.03) 0%, rgba(10,10,10,0.8) 40%, rgba(201,169,110,0.02) 100%)",
        }}
      >
        {/* Corner accents */}
        <div className="absolute top-0 left-0 w-6 h-6 border-t border-l border-[#C9A96E]/20 group-hover:border-[#C9A96E]/50 transition-colors duration-500" />
        <div className="absolute top-0 right-0 w-6 h-6 border-t border-r border-[#C9A96E]/20 group-hover:border-[#C9A96E]/50 transition-colors duration-500" />
        <div className="absolute bottom-0 left-0 w-6 h-6 border-b border-l border-[#C9A96E]/20 group-hover:border-[#C9A96E]/50 transition-colors duration-500" />
        <div className="absolute bottom-0 right-0 w-6 h-6 border-b border-r border-[#C9A96E]/20 group-hover:border-[#C9A96E]/50 transition-colors duration-500" />

        {/* Quote icon + counter */}
        <div className="flex items-center justify-between mb-5">
          <div className="w-9 h-9 flex items-center justify-center border border-[#C9A96E]/20 rounded-full">
            <Quote size={15} className="text-[#C9A96E]/60" strokeWidth={1.5} />
          </div>
          <span
            className="text-white/15 tracking-[0.3em]"
            style={{
              fontFamily: "'Montserrat', sans-serif",
              fontSize: "10px",
              fontWeight: 400,
            }}
          >
            {num} / {String(TESTIMONIAL_COUNT).padStart(2, "0")}
          </span>
        </div>

        {/* Quote text */}
        <p
          className="text-white/70 mb-5 flex-1"
          style={{
            fontFamily: "'Cormorant Garamond', serif",
            fontSize: "clamp(14px, 1.5vw, 20px)",
            fontWeight: 300,
            lineHeight: 1.85,
            fontStyle: "italic",
          }}
        >
          &ldquo;{testimonial.quote}&rdquo;
        </p>

        {/* Gold divider line */}
        <motion.div
          className="h-px bg-[#C9A96E]/20 origin-left mb-5"
          style={{ scaleX: lineScale }}
        />

        {/* Author */}
        <div className="flex items-center gap-3">
          {/* Monogram circle */}
          <div
            className="w-10 h-10 rounded-full border border-[#C9A96E]/25 flex items-center justify-center shrink-0"
            style={{
              background:
                "linear-gradient(135deg, rgba(201,169,110,0.1) 0%, rgba(201,169,110,0.03) 100%)",
            }}
          >
            <span
              className="text-[#C9A96E]/80"
              style={{
                fontFamily: "'Cormorant Garamond', serif",
                fontSize: "13px",
                fontWeight: 400,
                letterSpacing: "0.05em",
              }}
            >
              {testimonial.initials}
            </span>
          </div>
          <div>
            <p
              className="text-white/90"
              style={{
                fontFamily: "'Montserrat', sans-serif",
                fontSize: "11px",
                fontWeight: 500,
                letterSpacing: "0.2em",
                textTransform: "uppercase",
              }}
            >
              {testimonial.name}
            </p>
            <p
              className="text-[#C9A96E]/50 mt-1"
              style={{
                fontFamily: "'Montserrat', sans-serif",
                fontSize: "9px",
                fontWeight: 300,
                letterSpacing: "0.15em",
              }}
            >
              {testimonial.occasion}
            </p>
          </div>
        </div>
      </div>
    </motion.div>
  );
}

/* ────────────────────────────────────────
   Mobile Testimonial Card
   ─────────────────────────────────────── */
function TestimonialCard({
  testimonial,
  index,
}: {
  testimonial: (typeof testimonials)[0];
  index: number;
}) {
  const num = String(index + 1).padStart(2, "0");

  return (
    <div
      className="relative border border-white/[0.06] p-4 pt-6 sm:p-7 sm:pt-10 landscape:p-3 landscape:pt-4 group hover:border-[#C9A96E]/15 transition-colors duration-500 pointer-events-auto"
      style={{
        background:
          "linear-gradient(160deg, rgba(201,169,110,0.03) 0%, rgba(10,10,10,0.8) 40%, rgba(201,169,110,0.02) 100%)",
      }}
    >
      {/* Corner accents */}
      <div className="absolute top-0 left-0 w-6 h-6 border-t border-l border-[#C9A96E]/20 group-hover:border-[#C9A96E]/50 transition-colors duration-500" />
      <div className="absolute top-0 right-0 w-6 h-6 border-t border-r border-[#C9A96E]/20 group-hover:border-[#C9A96E]/50 transition-colors duration-500" />
      <div className="absolute bottom-0 left-0 w-6 h-6 border-b border-l border-[#C9A96E]/20 group-hover:border-[#C9A96E]/50 transition-colors duration-500" />
      <div className="absolute bottom-0 right-0 w-6 h-6 border-b border-r border-[#C9A96E]/20 group-hover:border-[#C9A96E]/50 transition-colors duration-500" />

      {/* Quote icon + counter */}
      <div className="flex items-center justify-between mb-4 sm:mb-8 landscape:mb-2">
        <div className="w-9 h-9 sm:w-10 sm:h-10 landscape:w-7 landscape:h-7 flex items-center justify-center border border-[#C9A96E]/20 rounded-full">
          <Quote size={16} className="text-[#C9A96E]/60" strokeWidth={1.5} />
        </div>
        <span
          className="text-white/15 tracking-[0.3em]"
          style={{
            fontFamily: "'Montserrat', sans-serif",
            fontSize: "10px",
            fontWeight: 400,
          }}
        >
          {num} / {String(TESTIMONIAL_COUNT).padStart(2, "0")}
        </span>
      </div>

      {/* Quote text */}
      <p
        className="text-white/70 mb-4 sm:mb-8 landscape:mb-2"
        style={{
          fontFamily: "'Cormorant Garamond', serif",
          fontSize: "clamp(14px, min(2.5vw, 3.5vh), 22px)",
          fontWeight: 300,
          lineHeight: 1.9,
          fontStyle: "italic",
        }}
      >
        &ldquo;{testimonial.quote}&rdquo;
      </p>

      {/* Gold divider line */}
      <div className="h-px bg-[#C9A96E]/20 mb-4 sm:mb-7 landscape:mb-2" />

      {/* Author */}
      <div className="flex items-center gap-3 sm:gap-4">
        <div
          className="w-9 h-9 sm:w-11 sm:h-11 landscape:w-8 landscape:h-8 rounded-full border border-[#C9A96E]/25 flex items-center justify-center shrink-0"
          style={{
            background:
              "linear-gradient(135deg, rgba(201,169,110,0.1) 0%, rgba(201,169,110,0.03) 100%)",
          }}
        >
          <span
            className="text-[#C9A96E]/80"
            style={{
              fontFamily: "'Cormorant Garamond', serif",
              fontSize: "14px",
              fontWeight: 400,
              letterSpacing: "0.05em",
            }}
          >
            {testimonial.initials}
          </span>
        </div>
        <div>
          <p
            className="text-white/90"
            style={{
              fontFamily: "'Montserrat', sans-serif",
              fontSize: "11px",
              fontWeight: 500,
              letterSpacing: "0.2em",
              textTransform: "uppercase",
            }}
          >
            {testimonial.name}
          </p>
          <p
            className="text-[#C9A96E]/50 mt-1.5"
            style={{
              fontFamily: "'Montserrat', sans-serif",
              fontSize: "9px",
              fontWeight: 300,
              letterSpacing: "0.15em",
            }}
          >
            {testimonial.occasion}
          </p>
        </div>
      </div>
    </div>
  );
}

/* ────────────────────────────────────────
   Mobile Dot Navigation
   ──────────────────────────────────────── */
function MobileDotNav({ progress }: { progress: MotionValue<number> }) {
  return (
    <div className="absolute bottom-12 left-1/2 -translate-x-1/2 z-20 flex lg:hidden items-center gap-3 landscape:bottom-4">
      {testimonials.map((_, i) => (
        <MobileDotIndicator key={i} index={i} progress={progress} />
      ))}
    </div>
  );
}

function MobileDotIndicator({
  index,
  progress,
}: {
  index: number;
  progress: MotionValue<number>;
}) {
  const range = getSceneRange(index);
  const dotScale = useTransform(
    progress,
    [range.full[0] - 0.02, range.full[0], range.full[1] - 0.02, range.full[1]],
    [0.6, 1, 1, 0.6]
  );
  const dotOpacity = useTransform(
    progress,
    [range.full[0] - 0.02, range.full[0], range.full[1] - 0.02, range.full[1]],
    [0.2, 0.9, 0.9, 0.2]
  );

  return (
    <motion.div
      className="w-2 h-2 rounded-full bg-[#C9A96E]"
      style={{ scale: dotScale, opacity: dotOpacity }}
    />
  );
}

/* ════════════════════════════════════════
   MAIN SECTION — fullscreen sticky scroll
   ════════════════════════════════════════ */
export function TestimonialsSection() {
  const containerRef = useRef<HTMLDivElement>(null);
  const headingRef = useRef<HTMLDivElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);

  const [isDesktop, setIsDesktop] = useState(false);

  useEffect(() => {
    const mql = window.matchMedia("(min-width: 1024px)");
    const update = () => setIsDesktop(mql.matches);
    update();
    mql.addEventListener("change", update);
    return () => mql.removeEventListener("change", update);
  }, []);

  /* ── Compute layout positions (px) so heading + cards are centred ── */
  const layoutRef = useRef({ startY: 0, endY: 0, contentTop: 0 });
  const [contentTop, setContentTop] = useState(0);

  const computeLayout = useCallback(() => {
    const vh = window.innerHeight;
    const navH = 68;
    const headingH = headingRef.current?.offsetHeight ?? 80;
    const contentH = contentRef.current?.offsetHeight ?? vh * 0.42;
    const gap = Math.max(12, vh * 0.025);
    const totalH = headingH + gap + contentH;
    const availH = vh - navH;
    const topOfGroup = navH + Math.max(0, (availH - totalH) / 2);

    layoutRef.current = {
      startY: (vh - headingH) / 2,
      endY: topOfGroup,
      contentTop: topOfGroup + headingH + gap,
    };
    setContentTop(layoutRef.current.contentTop);
  }, []);

  useEffect(() => {
    computeLayout();
    window.addEventListener("resize", computeLayout);
    const ro = new ResizeObserver(computeLayout);
    if (headingRef.current) ro.observe(headingRef.current);
    if (contentRef.current) ro.observe(contentRef.current);
    return () => {
      window.removeEventListener("resize", computeLayout);
      ro.disconnect();
    };
  }, [computeLayout]);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"],
  });

  /* ── Single heading: smoothly moves from centre to resting position ── */
  const headerY = useTransform(scrollYProgress, (v) => {
    const { startY, endY } = layoutRef.current;
    const t = Math.max(0, Math.min(1, (v - 0.20) / 0.06));
    const eased = 1 - (1 - t) * (1 - t);
    return startY + (endY - startY) * eased;
  });

  // Heading starts larger when centered, shrinks as it moves to resting position
  const headingScale = useTransform(scrollYProgress, (v) => {
    if (!isDesktop) return 1;
    const t = Math.max(0, Math.min(1, (v - 0.20) / 0.06));
    const eased = 1 - (1 - t) * (1 - t);
    return 1.3 - 0.3 * eased;
  });

  // Subtitle fades as heading moves
  const subtitleFade = useTransform(scrollYProgress, [0.18, 0.24], [1, 0]);

  // Content visibility
  const contentOpacity = useTransform(scrollYProgress, [0.26, 0.30], [0, 1]);

  return (
    <section id="testimonials" className="relative bg-[#0A0A0A]">
      {/* Tall scroll container */}
      <div ref={containerRef} className="relative" style={{ height: "225vh", position: "relative" }}>
        {/* Sticky viewport */}
        <div className="sticky top-0 h-[100dvh] w-full overflow-hidden">
          {/* Subtle radial glow */}
          <div className="absolute inset-0 pointer-events-none">
            <div
              className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full lg:w-[900px] lg:h-[900px]"
              style={{
                background:
                  "radial-gradient(circle, rgba(201,169,110,0.04) 0%, transparent 70%)",
              }}
            />
          </div>

          {/* ── Single Heading — moves from centre to resting position ── */}
          <motion.div
            ref={headingRef}
            className="absolute left-0 right-0 z-10 pointer-events-none"
            style={{ top: 0, y: headerY, scale: headingScale }}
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
                Reference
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
                Co říkají moji{" "}
                <span className="italic text-[#C9A96E]">Klienti</span>
              </h2>
            </div>
            {/* Subtitle — absolutely positioned so it doesn't inflate headingRef height */}
            <motion.p
              className="text-white/40 max-w-xs mx-auto lg:max-w-md text-center mt-3"
              style={{
                fontFamily: "'Montserrat', sans-serif",
                fontSize: "13px",
                fontWeight: 300,
                lineHeight: 1.85,
                opacity: subtitleFade,
                position: "absolute",
                left: 0,
                right: 0,
                bottom: 0,
                transform: "translateY(100%)",
              }}
            >
              Skutečná slova skutečných klientů. Jejich zkušenosti mluví za vše.
            </motion.p>
          </motion.div>

          {/* ── Scroll Indicator ── */}
          <ScrollIndicator progress={scrollYProgress} />

          {/* ── Content: appears below heading at computed position ── */}
          <motion.div
            ref={contentRef}
            className="absolute left-0 right-0 pointer-events-none"
            style={{ top: contentTop, opacity: contentOpacity }}
          >
            {/* Mobile: Snap Carousel */}
            <div className="lg:hidden">
              <MobileSnapCarousel>
                {testimonials.map((testimonial, i) => (
                  <TestimonialCard key={testimonial.id} testimonial={testimonial} index={i} />
                ))}
              </MobileSnapCarousel>
            </div>

            {/* Desktop: 4-col grid */}
            <div className="hidden lg:flex justify-center" style={{ padding: "0 clamp(24px, 2.5vw, 64px)" }}>
              <DesktopAllCardsGrid progress={scrollYProgress} />
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}