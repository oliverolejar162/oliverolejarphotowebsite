import { useRef, useEffect, useState, useCallback } from "react";
import { motion, useScroll, useTransform, MotionValue } from "motion/react";
import { Heart, Gem, Baby, Sparkles } from "lucide-react";
import { Link } from "react-router";
import { ScrollIndicator } from "./ScrollIndicator";
import { MobileSnapCarousel } from "./MobileSnapCarousel";

const services = [
  {
    icon: Heart,
    title: "Svatby",
    description:
      "Celodenní svatební reportáž v dokumentárním, filmovém duchu. Od příprav až po poslední tanec.",
    starting: "Od 2 400 Kč",
    pricingPath: "/pricing/weddings",
  },
  {
    icon: Gem,
    title: "Zásnuby",
    description:
      "Zásnubní focení na místech, která vás vystihují, v přirozeném světle, které vám sluší.",
    starting: "Od 350 Kč",
    pricingPath: "/pricing/engagements",
  },
  {
    icon: Baby,
    title: "Těhotenství",
    description:
      "Těhotenské focení přesně podle vás, v interiéru i exteriéru. Klidné, osobní a opravdu krásné.",
    starting: "Od 250 Kč",
    pricingPath: "/pricing/maternity",
  },
  {
    icon: Sparkles,
    title: "Události",
    description:
      "Firemní akce, soukromé oslavy i výjimečné milníky. Profesionálně zachycené od začátku do konce.",
    starting: "Od 800 Kč",
    pricingPath: "/pricing/events",
  },
];

const SERVICE_COUNT = services.length;

/* ────────────────────────────────────────
   Mobile scene ranges (for snap carousel dots)
   ──────────────────────────────────────── */
const SCENE_START = 0.28;
const SCENE_SPAN = 0.17;

function getSceneRange(index: number) {
  const start = SCENE_START + index * SCENE_SPAN;
  return {
    fadeIn: [start, start + 0.025] as [number, number],
    hold: [start + 0.025, start + 0.12] as [number, number],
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
        {services.map((service, i) => (
          <DesktopServiceCard
            key={service.title}
            service={service}
            index={i}
            progress={progress}
          />
        ))}
      </div>
    </motion.div>
  );
}

function DesktopServiceCard({
  service,
  index,
  progress,
}: {
  service: (typeof services)[number];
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
        className="relative h-full flex flex-col border border-white/[0.07] p-6 xl:p-8 group hover:border-[#C9A96E]/20 transition-colors duration-500"
        style={{
          background: "linear-gradient(160deg, rgba(201,169,110,0.025) 0%, rgba(10,10,10,0.7) 50%, rgba(201,169,110,0.015) 100%)",
        }}
      >
        {/* Corner accents */}
        <div className="absolute top-0 left-0 w-6 h-6 border-t border-l border-[#C9A96E]/20 group-hover:border-[#C9A96E]/50 transition-colors duration-500" />
        <div className="absolute top-0 right-0 w-6 h-6 border-t border-r border-[#C9A96E]/20 group-hover:border-[#C9A96E]/50 transition-colors duration-500" />
        <div className="absolute bottom-0 left-0 w-6 h-6 border-b border-l border-[#C9A96E]/20 group-hover:border-[#C9A96E]/50 transition-colors duration-500" />
        <div className="absolute bottom-0 right-0 w-6 h-6 border-b border-r border-[#C9A96E]/20 group-hover:border-[#C9A96E]/50 transition-colors duration-500" />

        {/* Icon + counter label */}
        <div className="flex items-center justify-between mb-4">
          <div className="w-11 h-11 border border-[#C9A96E]/25 flex items-center justify-center group-hover:border-[#C9A96E]/55 transition-colors duration-500">
            <service.icon size={20} className="text-[#C9A96E]" strokeWidth={1} />
          </div>
          <span
            className="text-white/15 tracking-[0.3em]"
            style={{
              fontFamily: "'Montserrat', sans-serif",
              fontSize: "10px",
              fontWeight: 400,
            }}
          >
            {num} / {String(SERVICE_COUNT).padStart(2, "0")}
          </span>
        </div>

        {/* Title */}
        <h3
          className="text-white mb-1"
          style={{
            fontFamily: "'Cormorant Garamond', serif",
            fontSize: "clamp(24px, 2.5vw, 38px)",
            fontWeight: 300,
            lineHeight: 1.1,
          }}
        >
          {service.title}
        </h3>

        {/* Price */}
        <span
          className="text-[#C9A96E]/60 block mb-4"
          style={{
            fontFamily: "'Montserrat', sans-serif",
            fontSize: "11px",
            fontWeight: 400,
            letterSpacing: "0.08em",
          }}
        >
          {service.starting}
        </span>

        {/* Gold line */}
        <motion.div
          className="h-px bg-[#C9A96E]/20 origin-left mb-4"
          style={{ scaleX: lineScale }}
        />

        {/* Description */}
        <p
          className="text-white/45 mb-5 flex-1"
          style={{
            fontFamily: "'Montserrat', sans-serif",
            fontSize: "12.5px",
            fontWeight: 300,
            lineHeight: 1.85,
          }}
        >
          {service.description}
        </p>

        {/* CTA */}
        <Link
          to={service.pricingPath}
          className="inline-flex items-center gap-2 text-[#C9A96E] border border-[#C9A96E]/30 px-5 py-2.5 tracking-[0.3em] uppercase hover:bg-[#C9A96E]/10 hover:border-[#C9A96E]/60 transition-all duration-500 w-fit"
          style={{
            fontFamily: "'Montserrat', sans-serif",
            fontSize: "10px",
            fontWeight: 400,
          }}
        >
          Zobrazit ceník
        </Link>
      </div>
    </motion.div>
  );
}

/* ────────────────────────────────────────
   Mobile Dot Navigation (4 individual dots)
   ──────────────────────────────────────── */
function MobileDotNav({ progress }: { progress: MotionValue<number> }) {
  return (
    <div className="absolute bottom-12 left-1/2 -translate-x-1/2 z-20 flex lg:hidden items-center gap-3 landscape:bottom-4">
      {services.map((_, i) => (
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

/* ────────────────────────────────────────
   Mobile Service Card
   ──────────────────────────────────────── */
function ServiceCard({
  service,
  index,
}: {
  service: (typeof services)[0];
  index: number;
}) {
  const num = String(index + 1).padStart(2, "0");

  return (
    <div className="relative border border-white/[0.07] p-4 sm:p-5 sm:p-7 landscape:p-3 group hover:border-[#C9A96E]/20 transition-colors duration-500 pointer-events-auto">
      {/* Corner accents */}
      <div className="absolute top-0 left-0 w-6 h-6 border-t border-l border-[#C9A96E]/20 group-hover:border-[#C9A96E]/50 transition-colors duration-500" />
      <div className="absolute top-0 right-0 w-6 h-6 border-t border-r border-[#C9A96E]/20 group-hover:border-[#C9A96E]/50 transition-colors duration-500" />
      <div className="absolute bottom-0 left-0 w-6 h-6 border-b border-l border-[#C9A96E]/20 group-hover:border-[#C9A96E]/50 transition-colors duration-500" />
      <div className="absolute bottom-0 right-0 w-6 h-6 border-b border-r border-[#C9A96E]/20 group-hover:border-[#C9A96E]/50 transition-colors duration-500" />

      {/* Icon + counter label */}
      <div className="flex items-center justify-between mb-3 sm:mb-5 landscape:mb-2">
        <div className="w-10 h-10 sm:w-11 sm:h-11 landscape:w-8 landscape:h-8 border border-[#C9A96E]/25 flex items-center justify-center group-hover:border-[#C9A96E]/55 transition-colors duration-500">
          <service.icon size={20} className="text-[#C9A96E] sm:hidden" strokeWidth={1} />
          <service.icon size={22} className="text-[#C9A96E] hidden sm:block" strokeWidth={1} />
        </div>
        <span
          className="text-white/15 tracking-[0.3em]"
          style={{
            fontFamily: "'Montserrat', sans-serif",
            fontSize: "10px",
            fontWeight: 400,
          }}
        >
          {num} / {String(SERVICE_COUNT).padStart(2, "0")}
        </span>
      </div>

      {/* Title */}
      <h3
        className="text-white mb-1"
        style={{
          fontFamily: "'Cormorant Garamond', serif",
          fontSize: "clamp(24px, min(4vw, 6vh), 52px)",
          fontWeight: 300,
          lineHeight: 1.1,
        }}
      >
        {service.title}
      </h3>

      {/* Price */}
      <span
        className="text-[#C9A96E]/60 block mb-3 sm:mb-4 landscape:mb-2"
        style={{
          fontFamily: "'Montserrat', sans-serif",
          fontSize: "11px",
          fontWeight: 400,
          letterSpacing: "0.08em",
        }}
      >
        {service.starting}
      </span>

      {/* Gold line */}
      <div className="h-px bg-[#C9A96E]/20 mb-3 sm:mb-5 landscape:mb-2" />

      {/* Description */}
      <p
        className="text-white/45 mb-4 sm:mb-6 landscape:mb-3 max-w-md"
        style={{
          fontFamily: "'Montserrat', sans-serif",
          fontSize: "13px",
          fontWeight: 300,
          lineHeight: 1.9,
        }}
      >
        {service.description}
      </p>

      {/* CTA */}
      <Link
        to={service.pricingPath}
        className="inline-flex items-center gap-2 text-[#C9A96E] border border-[#C9A96E]/30 px-4 py-2 sm:px-5 sm:py-2.5 landscape:px-3 landscape:py-1.5 tracking-[0.3em] uppercase hover:bg-[#C9A96E]/10 hover:border-[#C9A96E]/60 transition-all duration-500"
        style={{
          fontFamily: "'Montserrat', sans-serif",
          fontSize: "10px",
          fontWeight: 400,
        }}
      >
        Zobrazit ceník
      </Link>
    </div>
  );
}

/* ════════════════════════════════════════
   MAIN SECTION — fullscreen sticky scroll
   ════════════════════════════════════════ */
export function ServicesSection() {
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
      startY: (vh - headingH) / 2,          // vertically centred in viewport
      endY: topOfGroup,                       // top of centred heading+cards group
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
    // Smooth ease-out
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
    <section id="services" className="relative bg-[#0A0A0A]">
      {/* Tall scroll container */}
      <div ref={containerRef} className="relative" style={{ height: "225vh", position: "relative" }}>
        {/* Sticky viewport */}
        <div className="sticky top-0 h-[100dvh] w-full overflow-hidden">
          {/* Subtle radial glow */}
          <div className="absolute inset-0 pointer-events-none">
            <div
              className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full lg:w-[1000px] lg:h-[1000px]"
              style={{
                background:
                  "radial-gradient(circle, rgba(201,169,110,0.035) 0%, transparent 70%)",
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
                Co nabízím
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
                Moje <span className="italic">Služby</span>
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
              Každé focení je jedinečné. Pracuji s vámi od první konzultace až po předání výsledků.
            </motion.p>
          </motion.div>

          {/* ── Mobile Scroll Indicator ── */}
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
                {services.map((service, i) => (
                  <ServiceCard key={service.title} service={service} index={i} />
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