import { useRef, useState, useEffect, useCallback } from "react";
import { motion, useScroll, useTransform, MotionValue } from "motion/react";
import { ImageWithFallback } from "./figma/ImageWithFallback";
import { ScrollIndicator } from "./ScrollIndicator";

const aboutImage =
  "https://i.ibb.co/Gzc5vjd/TEMP-Higgsfield-Image-2026-03-15-01-20-16-converted-from-png.webp";

// Desktop (lg+): 3 elaborate paragraphs
const paragraph1Words =
  "Se sídlem v Olomouci přináším výtvarný pohled do každého záběru, spojuji nadčasovou kompozici s přirozeným, nerežírovaným vyprávěním. Věřím, že nejsilnější snímky nejsou pózované. Jsou prožité.".split(" ");
const paragraph2Words =
  "Každé focení je hluboce osobní. Od první konzultace až po předání galerie pracuji s vámi, abych poznal vaši vizi, váš příběh a okamžiky, na kterých záleží. Přirozené světlo, citlivé vedení a snímky, které budete mít navždy.".split(" ");
const paragraph3Words =
  "Můj přístup vychází z editoriálové elegance a emocionální autenticity. Ať jde o svatbu, portrétní focení nebo výjimečnou oslavu, každou galerii tvořím s péčí a záměrem jako sbírku výtvarného umění.".split(" ");

// Mobile (<lg): 2 condensed paragraphs
const mobileParagraph1Words =
  "Se sídlem v Olomouci přináším výtvarný pohled do každého záběru, spojuji nadčasovou kompozici s přirozeným vyprávěním.".split(" ");
const mobileParagraph2Words =
  "Každé focení je osobní. Skutečné okamžiky, citlivé vedení a snímky, které budete mít navždy.".split(" ");

const processSteps = [
  {
    step: "01",
    title: "Konzultace",
    desc: "Začneme hovorem, při kterém vás poznám. Váš záměr, místo i to, na čem vám nejvíce záleží.",
  },
  {
    step: "02",
    title: "Focení",
    desc: "Vedení je na mně. Vy se uvolníte a prožijete den naplno. Krásné světlo, autentické okamžiky.",
  },
  {
    step: "03",
    title: "Předání galerie",
    desc: "Ručně editované fotografie doručím do vaší soukromé galerie zpravidla do týdne.",
  },
];

const stats = [
  { number: 500, suffix: "+", label: "Focení" },
  { number: 12, suffix: "", label: "Let" },
  { number: 50, suffix: "+", label: "Ocenění" },
];

/* ────────────────────────────────────────────
   Word-by-word scroll reveal
   ──────────────────────────────────────────── */
function ScrollWords({
  words,
  progress,
  startAt,
  endAt,
}: {
  words: string[];
  progress: MotionValue<number>;
  startAt: number;
  endAt: number;
}) {
  return (
    <span>
      {words.map((word, i) => {
        const wordStart = startAt + ((endAt - startAt) * i) / words.length;
        const wordEnd = startAt + ((endAt - startAt) * (i + 1)) / words.length;
        return (
          <ScrollWord
            key={i}
            word={word}
            progress={progress}
            start={wordStart}
            end={wordEnd}
          />
        );
      })}
    </span>
  );
}

function ScrollWord({
  word,
  progress,
  start,
  end,
}: {
  word: string;
  progress: MotionValue<number>;
  start: number;
  end: number;
}) {
  const opacity = useTransform(progress, [start, end], [0.12, 0.65]);
  return (
    <motion.span style={{ opacity }} className="inline">
      {word}{" "}
    </motion.span>
  );
}

/* ────────────────────────────────────────────
   Scroll-driven stat counter
   ──────────────────────────────────────────── */
function ScrollStat({
  number: target,
  suffix,
  label,
  progress,
  start,
  end,
  index,
  total,
}: {
  number: number;
  suffix: string;
  label: string;
  progress: MotionValue<number>;
  start: number;
  end: number;
  index: number;
  total: number;
}) {
  const displayNum = useTransform(progress, [start, end], [0, target]);
  const rounded = useTransform(displayNum, (v) => Math.round(v));
  const statOpacity = useTransform(progress, [start - 0.01, start + 0.02], [0, 1]);
  const statY = useTransform(progress, [start - 0.01, start + 0.03], [24, 0]);

  return (
    <motion.div
      style={{ opacity: statOpacity, y: statY }}
      className={`text-center ${index > 0 ? "lg:pl-6" : ""} ${index < total - 1 ? "lg:pr-6" : ""}`}
    >
      <p
        className="text-[#C9A96E]"
        style={{
          fontFamily: "'Cormorant Garamond', serif",
          fontSize: "clamp(22px, min(7vw, 8vh), 40px)",
          fontWeight: 300,
        }}
      >
        <motion.span>{rounded}</motion.span>
        {suffix}
      </p>
      <p
        className="text-white/40 tracking-[0.25em] uppercase mt-1.5"
        style={{ fontFamily: "'Montserrat', sans-serif", fontSize: "clamp(7px, 2.5vw, 11px)", fontWeight: 400 }}
      >
        {label}
      </p>
    </motion.div>
  );
}

/* ────────────────────────────────────────────
   Process step — desktop (also used by landscape tablets)
   ──────────────────────────────────────────── */
function ProcessStepDesktop({
  item,
  index,
  progress,
}: {
  item: (typeof processSteps)[0];
  index: number;
  progress: MotionValue<number>;
}) {
  const start = 0.76 + index * 0.04;
  const opacity = useTransform(progress, [start, start + 0.04], [0, 1]);
  const y = useTransform(progress, [start, start + 0.05], [50, 0]);
  const boxScale = useTransform(progress, [start, start + 0.035], [0.8, 1]);

  return (
    <motion.div style={{ opacity, y }} className="text-center group">
      <motion.div
        className="w-14 h-14 landscape:w-10 landscape:h-10 lg:w-14 lg:h-14 border border-[#C9A96E]/25 flex items-center justify-center mx-auto mb-5 landscape:mb-3 lg:mb-5 group-hover:border-[#C9A96E]/50 transition-colors duration-500"
        style={{ background: "rgba(201,169,110,0.03)", scale: boxScale }}
      >
        <span
          className="text-[#C9A96E]/60"
          style={{
            fontFamily: "'Montserrat', sans-serif",
            fontSize: "11px",
            fontWeight: 400,
            letterSpacing: "0.1em",
          }}
        >
          {item.step}
        </span>
      </motion.div>
      <p
        className="text-white/85 mb-3 landscape:mb-1 lg:mb-3"
        style={{
          fontFamily: "'Cormorant Garamond', serif",
          fontSize: "clamp(18px, min(2.5vw, 4vh), 24px)",
          fontWeight: 400,
          letterSpacing: "0.02em",
        }}
      >
        {item.title}
      </p>
      <p
        className="text-white/40"
        style={{
          fontFamily: "'Montserrat', sans-serif",
          fontSize: "clamp(11px, 1.4vw, 13px)",
          fontWeight: 300,
          lineHeight: 1.9,
        }}
      >
        {item.desc}
      </p>
    </motion.div>
  );
}

/* ────────────────────────────────────────────
   Process step — mobile
   ──────────────────────────────────────────── */
function ProcessStepMobile({
  item,
  index,
  isLast,
  progress,
}: {
  item: (typeof processSteps)[0];
  index: number;
  isLast: boolean;
  progress: MotionValue<number>;
}) {
  const start = 0.76 + index * 0.045;
  const opacity = useTransform(progress, [start, start + 0.035], [0, 1]);
  const x = useTransform(progress, [start, start + 0.04], [-30, 0]);

  return (
    <motion.div style={{ opacity, x }} className="flex gap-5">
      <div className="flex flex-col items-center">
        <div
          className="w-10 h-10 border border-[#C9A96E]/30 flex items-center justify-center shrink-0"
          style={{ background: "rgba(201,169,110,0.04)" }}
        >
          <span
            className="text-[#C9A96E]/70"
            style={{
              fontFamily: "'Montserrat', sans-serif",
              fontSize: "10px",
              fontWeight: 400,
              letterSpacing: "0.05em",
            }}
          >
            {item.step}
          </span>
        </div>
        {!isLast && (
          <div className="w-px flex-1 bg-[#C9A96E]/10 my-1" style={{ minHeight: "28px" }} />
        )}
      </div>
      <div className="pb-5 flex-1">
        <p
          className="text-white/80"
          style={{
            fontFamily: "'Cormorant Garamond', serif",
            fontSize: "20px",
            fontWeight: 400,
            letterSpacing: "0.02em",
          }}
        >
          {item.title}
        </p>
        <p
          className="text-white/40 mt-1"
          style={{
            fontFamily: "'Montserrat', sans-serif",
            fontSize: "13px",
            fontWeight: 300,
            lineHeight: 1.85,
          }}
        >
          {item.desc}
        </p>
      </div>
    </motion.div>
  );
}

/* ════════════════════════════════════════════
   MAIN SECTION — fullscreen sticky scroll
   ════════════════════════════════════════════ */
export function AboutSection() {
  const containerRef = useRef<HTMLDivElement>(null);
  const headingRef = useRef<HTMLDivElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);
  const [isLandscape, setIsLandscape] = useState(false);
  const [isDesktop, setIsDesktop] = useState(false);

  useEffect(() => {
    const mql = window.matchMedia("(orientation: landscape) and (max-width: 1023px)");
    const update = () => setIsLandscape(mql.matches);
    update();
    mql.addEventListener("change", update);
    return () => mql.removeEventListener("change", update);
  }, []);

  useEffect(() => {
    const mql = window.matchMedia("(min-width: 1024px)");
    const update = () => setIsDesktop(mql.matches);
    update();
    mql.addEventListener("change", update);
    return () => mql.removeEventListener("change", update);
  }, []);

  /* ── Compute layout so heading + content are centred as a group ── */
  const layoutRef = useRef({ startY: 0, endY: 0, contentTop: 0 });
  const [contentTop, setContentTop] = useState(0);

  const computeLayout = useCallback(() => {
    const vh = window.innerHeight;
    const navH = 68;
    const headingH = headingRef.current?.offsetHeight ?? 80;
    const isMobileLayout = window.innerWidth < 1024;

    if (isMobileLayout) {
      // Mobile: heading rests at top, content fills remaining space
      const gap = vh * 0.02;
      const endY = navH + vh * 0.01;
      const cTop = endY + headingH + gap;

      layoutRef.current = {
        startY: (vh - headingH) / 2,
        endY,
        contentTop: cTop,
      };
      setContentTop(cTop);
    } else {
      // Desktop: center heading + content as a group
      const contentH = contentRef.current?.offsetHeight ?? vh * 0.5;
      const gap = Math.max(16, vh * 0.03);
      const totalH = headingH + gap + contentH;
      const availH = vh - navH;
      const topOfGroup = navH + Math.max(0, (availH - totalH) / 2);

      layoutRef.current = {
        startY: (vh - headingH) / 2,
        endY: topOfGroup,
        contentTop: topOfGroup + headingH + gap,
      };
      setContentTop(layoutRef.current.contentTop);
    }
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

  // Track scroll through the tall outer container
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"],
  });

  /*
   * TIMELINE (0 -> 1 over ~550vh of scroll)
   *
   * 0.00 - 0.06  : Heading visible, centered at 42%
   * 0.04 - 0.20  : Scroll indicator visible (swipe to explore)
   * 0.06 - 0.10  : Subtitle fades in below heading
   * 0.10 - 0.18  : Heading + subtitle + indicator dwell (SNAP 1 at 0.12)
   * 0.20 - 0.26  : Heading slides to top, subtitle fades out
   * 0.24 - 0.30  : Scene 1 content fades in
   * 0.26 - 0.42  : Image clip-path + text word reveal
   * 0.38 - 0.44  : Divider animates in
   * 0.42 - 0.54  : Stat counters stagger in + count up
   * 0.54 - 0.58  : Hold - Scene 1 fully visible (SNAP 2 at 0.54)
   * 0.58 - 0.64  : Scene 1 fades out / slides up
   * 0.62 - 0.69  : Scene 2 fades in
   * 0.68 - 0.76  : "The Experience" label + lines
   * 0.76 - 0.88  : Process steps stagger in
   * 0.88 - 0.96  : Hold - Scene 2 fully visible (SNAP 3 at 0.90)
   * 0.96 - 1.00  : Release
   */

  // -- Heading: smoothly moves from centre to computed resting position --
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

  const headingGroupOpacity = useTransform(scrollYProgress, [0, 0.05, 0.58, 0.64], [1, 1, 1, 0]);

  // Subtitle under heading -- fades during dwell, out before content
  const subtitleOpacity = useTransform(scrollYProgress, [0.06, 0.10, 0.18, 0.24], [0, 1, 1, 0]);

  // -- Scene 1 transforms --
  const scene1Opacity = useTransform(scrollYProgress, [0.24, 0.30, 0.58, 0.64], [0, 1, 1, 0]);
  const scene1Y = useTransform(scrollYProgress, [0.58, 0.64], [0, -60]);

  // Image: left-to-right wipe reveal + gentle scale + fade
  const clipPath = useTransform(
    scrollYProgress,
    [0.26, 0.42],
    ["inset(0% 100% 0% 0%)", "inset(0% 0% 0% 0%)"]
  );
  const imageScale = useTransform(scrollYProgress, [0.26, 0.44], [1.08, 1]);
  const imageOpacity = useTransform(scrollYProgress, [0.26, 0.36], [0, 1]);
  const borderOpacity = useTransform(scrollYProgress, [0.34, 0.40], [0, 1]);

  const dividerWidth = useTransform(scrollYProgress, [0.38, 0.44], [0, 1]);
  const dividerOpacity = useTransform(scrollYProgress, [0.38, 0.42], [0, 1]);
  const diamondScale = useTransform(dividerWidth, [0.4, 1], [0, 1]);

  // -- Scene 2 transforms --
  const scene2Opacity = useTransform(scrollYProgress, [0.62, 0.69, 0.96, 1], [0, 1, 1, 1]);
  const scene2Y = useTransform(scrollYProgress, [0.62, 0.69], [40, 0]);

  const processLabelOpacity = useTransform(scrollYProgress, [0.68, 0.74], [0, 1]);
  const processLineScale = useTransform(scrollYProgress, [0.68, 0.76], [0, 1]);

  // Corner accent opacities (fixed-length array, safe to inline)
  const cornerStarts = [0.34, 0.36, 0.38, 0.40];

  return (
    <section id="about" className="relative bg-[#0D0D0D]">
      {/* Tall scroll container */}
      <div ref={containerRef} className="relative" style={{ height: "325vh", position: "relative" }}>
        {/* Sticky viewport -- stays pinned while we scroll through the container */}
        <div className="sticky top-0 h-[100dvh] w-full overflow-hidden">
          {/* Subtle radial glow */}
          <div className="absolute inset-0 pointer-events-none">
            <div
              className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full lg:w-[900px] lg:h-[900px]"
              style={{
                background: "radial-gradient(circle, rgba(201,169,110,0.045) 0%, transparent 70%)",
              }}
            />
          </div>

          {/* -- Heading Group (center -> top, like Portfolio/Services) -- */}
          <motion.div
            ref={headingRef}
            className="absolute left-0 right-0 z-10 pointer-events-none"
            style={{ top: 0, y: headerY, opacity: headingGroupOpacity, scale: headingScale }}
          >
            <div className="text-center px-6">
              <p
                className="text-[#C9A96E] tracking-[0.4em] uppercase mb-2 sm:mb-3 landscape:mb-2"
                style={{
                  fontFamily: "'Montserrat', sans-serif",
                  fontSize: "10px",
                  fontWeight: 400,
                }}
              >
                Můj příběh
              </p>
              <h2
                className="text-white whitespace-nowrap"
                style={{
                  fontFamily: "'Cormorant Garamond', serif",
                  fontSize: "clamp(26px, min(4vw, 7vh), 52px)",
                  fontWeight: 300,
                  lineHeight: 1.1,
                }}
              >
                Kde umění potkává <span className="italic">Eleganci</span>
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
                opacity: subtitleOpacity,
                position: "absolute",
                left: 0,
                right: 0,
                bottom: 0,
                transform: "translateY(100%)",
              }}
            >
              Přes deset let umělecké fotografie v srdci Olomouce.
            </motion.p>
          </motion.div>

          {/* -- Scroll to explore indicator -- */}
          <ScrollIndicator
            progress={scrollYProgress}
            fadeRange={[0, 0.005, 0.16, 0.20]}
            opacityValues={[1, 1, 1, 0]}
          />

          {/* ======= SCENE 1: Our Story Content ======= */}
          <motion.div
            ref={contentRef}
            className="absolute left-0 right-0 pointer-events-none px-4 sm:px-6 md:px-10 lg:px-20"
            style={{
              top: contentTop,
              bottom: isDesktop ? undefined : "3vh",
              opacity: scene1Opacity,
              y: scene1Y,
            }}
          >
            <div className="max-w-6xl mx-auto w-full h-full sm:h-auto">
              {/* Mobile (<640px): stacked flex-col — text is shrink-0, image fills leftover */}
              {/* sm+ (≥640px) and landscape: side-by-side — image stretches to text height */}
              <div className="flex flex-col h-full sm:h-auto sm:flex-row sm:gap-8 sm:items-stretch md:gap-10 lg:gap-16 landscape:flex-row landscape:gap-8 landscape:items-stretch">
                {/* Image with clip-path reveal */}
                <div
                  className="relative mx-auto max-w-[280px] min-[375px]:max-w-[340px] sm:max-w-none sm:w-[42%] sm:shrink-0 sm:mb-0 landscape:max-w-none landscape:w-[38%] landscape:shrink-0 landscape:mb-0 landscape:mx-0 lg:w-[45%] sm:flex-initial min-h-[80px] p-2 sm:p-3"
                  style={isDesktop ? undefined : { marginBottom: "1vh", flex: "1 1 0%", minHeight: "80px" }}
                >
                  <motion.div
                    className="absolute inset-0 border border-[#C9A96E]/15"
                    style={{ opacity: borderOpacity }}
                  />
                  {/* Corner accents */}
                  {[
                    "top-0 left-0 border-t border-l",
                    "top-0 right-0 border-t border-r",
                    "bottom-0 left-0 border-b border-l",
                    "bottom-0 right-0 border-b border-r",
                  ].map((pos, i) => (
                    <CornerAccent
                      key={i}
                      className={pos}
                      progress={scrollYProgress}
                      start={cornerStarts[i]}
                    />
                  ))}
                  <motion.div className="overflow-hidden h-full" style={{ clipPath }}>
                    <motion.div className="h-full" style={{ scale: imageScale, opacity: imageOpacity }}>
                      <ImageWithFallback
                        src={aboutImage}
                        alt="Profesionální fotograf při práci"
                        loading="lazy"
                        decoding="async"
                        className="w-full h-full object-cover"
                      />
                    </motion.div>
                  </motion.div>
                </div>

                {/* Text + Stats — never shrinks, text always visible */}
                <div className="shrink-0 sm:flex-1 sm:shrink landscape:flex-1 landscape:shrink sm:self-center landscape:self-center">
                  <div className="max-w-[280px] min-[375px]:max-w-[340px] mx-auto space-y-2 min-[375px]:space-y-3 sm:space-y-3 sm:max-w-none sm:mx-0 landscape:max-w-none landscape:mx-0 landscape:space-y-1">
                    {/* Mobile text (< lg): 2 short paragraphs */}
                    <div className="lg:hidden space-y-2 min-[375px]:space-y-3 sm:space-y-3 landscape:space-y-1">
                      <p
                        className="text-white/60"
                        style={{
                          fontFamily: "'Montserrat', sans-serif",
                          fontSize: "clamp(11px, min(3.2vw, 2.6vh), 14px)",
                          fontWeight: 300,
                          lineHeight: 1.75,
                        }}
                      >
                        <ScrollWords
                          words={mobileParagraph1Words}
                          progress={scrollYProgress}
                          startAt={0.30}
                          endAt={0.40}
                        />
                      </p>
                      <p
                        className="text-white/60"
                        style={{
                          fontFamily: "'Montserrat', sans-serif",
                          fontSize: "clamp(11px, min(3.2vw, 2.6vh), 14px)",
                          fontWeight: 300,
                          lineHeight: 1.75,
                        }}
                      >
                        <ScrollWords
                          words={mobileParagraph2Words}
                          progress={scrollYProgress}
                          startAt={0.36}
                          endAt={0.46}
                        />
                      </p>
                    </div>

                    {/* Desktop text (lg+): 3 elaborate paragraphs */}
                    <div className="hidden lg:block space-y-3">
                      <p
                        className="text-white/60"
                        style={{
                          fontFamily: "'Montserrat', sans-serif",
                          fontSize: "clamp(11px, min(3.2vw, 2.6vh), 14px)",
                          fontWeight: 300,
                          lineHeight: 1.75,
                        }}
                      >
                        <ScrollWords
                          words={paragraph1Words}
                          progress={scrollYProgress}
                          startAt={0.30}
                          endAt={0.40}
                        />
                      </p>
                      <p
                        className="text-white/60"
                        style={{
                          fontFamily: "'Montserrat', sans-serif",
                          fontSize: "clamp(11px, min(3.2vw, 2.6vh), 14px)",
                          fontWeight: 300,
                          lineHeight: 1.75,
                        }}
                      >
                        <ScrollWords
                          words={paragraph2Words}
                          progress={scrollYProgress}
                          startAt={0.36}
                          endAt={0.46}
                        />
                      </p>
                      <p
                        className="text-white/60"
                        style={{
                          fontFamily: "'Montserrat', sans-serif",
                          fontSize: "clamp(11px, min(3.2vw, 2.6vh), 14px)",
                          fontWeight: 300,
                          lineHeight: 1.75,
                        }}
                      >
                        <ScrollWords
                          words={paragraph3Words}
                          progress={scrollYProgress}
                          startAt={0.40}
                          endAt={0.50}
                        />
                      </p>
                    </div>
                  </div>

                  {/* Diamond Divider */}
                  <motion.div
                    className="flex items-center gap-3 mt-1 min-[375px]:mt-2 mb-1 min-[375px]:mb-2 max-w-[280px] min-[375px]:max-w-[340px] mx-auto sm:max-w-none sm:mx-0 sm:mt-4 sm:mb-4 landscape:max-w-none landscape:mx-0 landscape:mt-2 landscape:mb-2"
                    style={{ opacity: dividerOpacity }}
                  >
                    <motion.div
                      className="flex-1 h-px bg-gradient-to-r from-transparent to-[#C9A96E]/25 origin-right"
                      style={{ scaleX: dividerWidth }}
                    />
                    <motion.div
                      className="w-1.5 h-1.5 rotate-45 border border-[#C9A96E]/50"
                      style={{ scale: diamondScale, opacity: diamondScale }}
                    />
                    <motion.div
                      className="flex-1 h-px bg-gradient-to-l from-transparent to-[#C9A96E]/25 origin-left"
                      style={{ scaleX: dividerWidth }}
                    />
                  </motion.div>

                  {/* Stats */}
                  <div className="grid grid-cols-3 gap-2 max-w-[280px] min-[375px]:max-w-[340px] mx-auto sm:max-w-none sm:mx-0 sm:gap-3 landscape:max-w-none landscape:mx-0 lg:gap-0 lg:divide-x lg:divide-white/[0.07]">
                    {stats.map((stat, i) => (
                      <ScrollStat
                        key={stat.label}
                        number={stat.number}
                        suffix={stat.suffix}
                        label={stat.label}
                        progress={scrollYProgress}
                        start={0.42 + i * 0.02}
                        end={0.50 + i * 0.02}
                        index={i}
                        total={stats.length}
                      />
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </motion.div>

          {/* ======= SCENE 2: The Experience ======= */}
          <motion.div
            className="absolute inset-0 flex flex-col justify-center px-6 lg:px-20 pt-16 sm:pt-14 landscape:pt-4 lg:pt-0"
            style={{ opacity: scene2Opacity, y: scene2Y }}
          >
            <div className="max-w-6xl mx-auto w-full">
              {/* Label with expanding lines */}
              <motion.div
                className="flex items-center gap-4 mb-6 sm:mb-10 landscape:mb-3 lg:mb-16"
                style={{ opacity: processLabelOpacity }}
              >
                <motion.div
                  className="flex-1 h-px bg-gradient-to-r from-transparent to-[#C9A96E]/20 origin-right"
                  style={{ scaleX: processLineScale }}
                />
                <p
                  className="text-[#C9A96E] tracking-[0.4em] uppercase shrink-0"
                  style={{
                    fontFamily: "'Montserrat', sans-serif",
                    fontSize: "9px",
                    fontWeight: 400,
                  }}
                >
                  Průběh spolupráce
                </p>
                <motion.div
                  className="flex-1 h-px bg-gradient-to-l from-transparent to-[#C9A96E]/20 origin-left"
                  style={{ scaleX: processLineScale }}
                />
              </motion.div>

              {/* Mobile portrait: vertical timeline (hidden in landscape + lg) */}
              <div className="space-y-0 lg:hidden landscape:hidden max-w-sm mx-auto">
                {processSteps.map((item, i, arr) => (
                  <ProcessStepMobile
                    key={item.step}
                    item={item}
                    index={i}
                    isLast={i === arr.length - 1}
                    progress={scrollYProgress}
                  />
                ))}
              </div>

              {/* Desktop + landscape tablet: horizontal 3-column grid */}
              <div className="hidden lg:grid lg:grid-cols-3 lg:gap-10 landscape:grid landscape:grid-cols-3 landscape:gap-6">
                {processSteps.map((item, i) => (
                  <ProcessStepDesktop
                    key={item.step}
                    item={item}
                    index={i}
                    progress={scrollYProgress}
                  />
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

/* -- Corner accent extracted to its own component (clean hook usage) -- */
function CornerAccent({
  className,
  progress,
  start,
}: {
  className: string;
  progress: MotionValue<number>;
  start: number;
}) {
  const opacity = useTransform(progress, [start, start + 0.04], [0, 1]);
  return (
    <motion.div
      className={`absolute ${className} w-6 h-6 border-[#C9A96E]/50 z-10`}
      style={{ opacity }}
    />
  );
}