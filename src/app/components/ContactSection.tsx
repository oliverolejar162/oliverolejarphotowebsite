import { useRef } from "react";
import { motion, useScroll, useTransform, MotionValue } from "motion/react";
import { Phone, Mail, Instagram, ArrowRight } from "lucide-react";
import { ScrollIndicator } from "./ScrollIndicator";

/* ════════════════════════════════════════
   CONTACT SECTION — fullscreen sticky scroll
   2 scenes: Headline → Contact Info
   ════════════════════════════════════════ */

/*
 * TIMELINE (0 → 1 over 400vh)
 *
 * 0.00 – 0.08  : Label + headline fade in
 * 0.08 – 0.38  : Headline dwells (scroll indicator visible)
 * 0.38 – 0.46  : Headline fades out
 * 0.50 – 0.62  : Scene 2 — Contact info fades in
 * 0.62 – 1.00  : Scene 2 holds to end
 */

/* ────────────────────────────────────────
   Scene 1 — Big Motivational Headline
   ─────────────────────────────────────── */
function HeadlineScene({ progress }: { progress: MotionValue<number> }) {
  const opacity = useTransform(
    progress,
    [0, 0.08, 0.38, 0.46],
    [1, 1, 1, 0]
  );
  const labelOpacity = useTransform(
    progress,
    [0, 0.06, 0.36, 0.44],
    [1, 1, 1, 0]
  );

  const lineScale = useTransform(progress, [0.04, 0.12], [0, 1]);
  const lineOpacity = useTransform(
    progress,
    [0.04, 0.12, 0.36, 0.44],
    [0, 0.4, 0.4, 0]
  );

  const subOpacity = useTransform(
    progress,
    [0.08, 0.15, 0.34, 0.42],
    [0, 0.6, 0.6, 0]
  );
  const subY = useTransform(progress, [0.08, 0.15], [20, 0]);

  return (
    <motion.div
      className="absolute inset-0 flex items-center justify-center px-4 sm:px-6 lg:px-20 pt-[10vh] lg:pt-0 pointer-events-none"
      style={{ opacity }}
    >
      <div className="text-center max-w-4xl">
        <motion.p
          className="text-[#C9A96E] tracking-[0.5em] uppercase mb-6"
          style={{
            fontFamily: "'Montserrat', sans-serif",
            fontSize: "10px",
            fontWeight: 400,
            opacity: labelOpacity,
          }}
        >
          Napište mi
        </motion.p>

        <h2
          className="text-white mb-0"
          style={{
            fontFamily: "'Cormorant Garamond', serif",
            fontSize: "clamp(40px, min(7vw, 12vh), 88px)",
            fontWeight: 300,
            lineHeight: 1.05,
            letterSpacing: "-0.01em",
          }}
        >
          Každý velký příběh
          <br />
          <span className="italic text-[#C9A96E]">začíná tady</span>
        </h2>

        <motion.div
          className="mx-auto mt-8 mb-8 landscape:mt-4 landscape:mb-4 h-px w-24 lg:w-32 origin-center"
          style={{
            background:
              "linear-gradient(90deg, transparent, #C9A96E, transparent)",
            scaleX: lineScale,
            opacity: lineOpacity,
          }}
        />

        <motion.p
          className="text-white/60 max-w-md mx-auto"
          style={{
            fontFamily: "'Montserrat', sans-serif",
            fontSize: "clamp(12px, 1.4vw, 15px)",
            fontWeight: 300,
            lineHeight: 1.9,
            letterSpacing: "0.04em",
            opacity: subOpacity,
            y: subY,
          }}
        >
          Ať jde o svatbu, zásnuby nebo slavnostní okamžik, na který nechcete zapomenout. Jsem tu pro vás.
        </motion.p>
      </div>
    </motion.div>
  );
}

/* ────────────────────────────────────────
   Scene 2 — Contact Info (clickable links)
   ──────────────────────────────────────── */
const contactItems = [
  {
    icon: Phone,
    label: "Zavolejte mi",
    text: "+420 774 266 567",
    href: "tel:+420774266567",
    mobileOnly: true,
    comingSoon: false,
  },
  {
    icon: Mail,
    label: "E-mail",
    text: "o.olejar.photo@gmail.com",
    href: "mailto:o.olejar.photo@gmail.com",
    mobileOnly: false,
    comingSoon: false,
  },
  {
    icon: Instagram,
    label: "Instagram",
    text: "Již brzy",
    href: null,
    mobileOnly: false,
    comingSoon: true,
  },
];

function ContactInfoScene({ progress }: { progress: MotionValue<number> }) {
  const opacity = useTransform(
    progress,
    [0.50, 0.62, 1.0],
    [0, 1, 1]
  );
  const y = useTransform(progress, [0.50, 0.62], [50, 0]);

  const headingOpacity = useTransform(
    progress,
    [0.50, 0.60, 1.0],
    [0, 1, 1]
  );

  return (
    <motion.div
      className="absolute inset-0 flex items-center justify-center px-6 lg:px-20"
      style={{ opacity, paddingTop: "68px", pointerEvents: "auto" }}
    >
      <motion.div
        className="w-full max-w-lg lg:max-w-2xl"
        style={{ y }}
      >
        {/* Scene heading */}
        <motion.div
          className="text-center mb-8 sm:mb-12 lg:mb-16"
          style={{ opacity: headingOpacity }}
        >
          <p
            className="text-[#C9A96E] tracking-[0.4em] uppercase mb-4"
            style={{
              fontFamily: "'Montserrat', sans-serif",
              fontSize: "10px",
              fontWeight: 400,
            }}
          >
            Kontaktujte mě přímo
          </p>
          <h3
            className="text-white"
            style={{
              fontFamily: "'Cormorant Garamond', serif",
              fontSize: "clamp(22px, min(3.5vw, 5vh), 48px)",
              fontWeight: 300,
              lineHeight: 1.15,
            }}
          >
            Těším se na váš{" "}
            <span className="italic text-[#C9A96E]">příběh</span>
          </h3>
        </motion.div>

        {/* Contact cards */}
        <div className="space-y-3 sm:space-y-4 lg:space-y-5">
          {contactItems.map((item, i) => (
            <ContactCard key={item.label} item={item} index={i} progress={progress} />
          ))}
        </div>
      </motion.div>
    </motion.div>
  );
}

function ContactCard({
  item,
  index,
  progress,
}: {
  item: (typeof contactItems)[0];
  index: number;
  progress: MotionValue<number>;
}) {
  const stagger = index * 0.025;
  const cardOpacity = useTransform(
    progress,
    [0.52 + stagger, 0.62 + stagger, 1.0],
    [0, 1, 1]
  );
  const cardX = useTransform(
    progress,
    [0.52 + stagger, 0.62 + stagger],
    [-30, 0]
  );

  const handleClick = (e: React.MouseEvent) => {
    if (item.comingSoon) {
      e.preventDefault();
      return;
    }
    if (item.mobileOnly) {
      const isMobile =
        window.matchMedia("(max-width: 1023px)").matches ||
        navigator.maxTouchPoints > 0;
      if (!isMobile) {
        e.preventDefault();
      }
    }
  };

  const isExternal = item.href?.startsWith("http") ?? false;

  if (item.comingSoon) {
    return (
      <motion.div
        className="block no-underline cursor-default"
        style={{ opacity: cardOpacity, x: cardX, textDecoration: "none" }}
      >
        <div
          className="flex items-center gap-3 sm:gap-5 lg:gap-6 border border-white/[0.06] px-4 py-4 sm:px-6 sm:py-5 lg:px-8 lg:py-6 transition-all duration-500"
          style={{
            background:
              "linear-gradient(135deg, rgba(201,169,110,0.03) 0%, rgba(10,10,10,0.6) 100%)",
          }}
        >
          {/* Icon */}
          <div className="w-8 h-8 sm:w-11 sm:h-11 border border-[#C9A96E]/20 flex items-center justify-center shrink-0 transition-colors duration-500">
            <item.icon
              size={14}
              className="text-[#C9A96E]/60 transition-colors duration-500 sm:!w-4 sm:!h-4"
              strokeWidth={1.5}
            />
          </div>

          {/* Text */}
          <div className="flex-1 min-w-0">
            <p
              className="text-white/50 mb-1"
              style={{
                fontFamily: "'Montserrat', sans-serif",
                fontSize: "9px",
                fontWeight: 400,
                letterSpacing: "0.25em",
                textTransform: "uppercase",
              }}
            >
              {item.label}
            </p>
            <p
              className="text-white/40"
              style={{
                fontFamily: "'Montserrat', sans-serif",
                fontSize: "clamp(11px, 1.5vw, 15px)",
                fontWeight: 300,
                letterSpacing: "0.02em",
              }}
            >
              {item.text}
            </p>
          </div>
        </div>
      </motion.div>
    );
  }

  return (
    <motion.a
      href={item.href ?? undefined}
      onClick={handleClick}
      target={isExternal ? "_blank" : undefined}
      rel={isExternal ? "noopener noreferrer" : undefined}
      className={`block group no-underline ${
        item.mobileOnly ? "cursor-default lg:cursor-default" : "cursor-pointer"
      }`}
      style={{ opacity: cardOpacity, x: cardX, textDecoration: "none" }}
    >
      <div
        className="flex items-center gap-3 sm:gap-5 lg:gap-6 border border-white/[0.06] px-4 py-4 sm:px-6 sm:py-5 lg:px-8 lg:py-6 group-hover:border-[#C9A96E]/25 transition-all duration-500"
        style={{
          background:
            "linear-gradient(135deg, rgba(201,169,110,0.03) 0%, rgba(10,10,10,0.6) 100%)",
        }}
      >
        {/* Icon */}
        <div className="w-8 h-8 sm:w-11 sm:h-11 border border-[#C9A96E]/20 flex items-center justify-center shrink-0 group-hover:border-[#C9A96E]/50 transition-colors duration-500">
          <item.icon
            size={14}
            className="text-[#C9A96E]/60 group-hover:text-[#C9A96E] transition-colors duration-500 sm:!w-4 sm:!h-4"
            strokeWidth={1.5}
          />
        </div>

        {/* Text */}
        <div className="flex-1 min-w-0">
          <p
            className="text-white/50 mb-1"
            style={{
              fontFamily: "'Montserrat', sans-serif",
              fontSize: "9px",
              fontWeight: 400,
              letterSpacing: "0.25em",
              textTransform: "uppercase",
            }}
          >
            {item.label}
          </p>
          <p
            className="text-white/70 group-hover:text-white/90 transition-colors duration-500"
            style={{
              fontFamily: "'Montserrat', sans-serif",
              fontSize: "clamp(11px, 1.5vw, 15px)",
              fontWeight: 300,
              letterSpacing: "0.02em",
            }}
          >
            {item.text}
          </p>
        </div>

        {/* Arrow */}
        <ArrowRight
          size={16}
          className="text-[#C9A96E]/0 group-hover:text-[#C9A96E]/60 transition-all duration-500 group-hover:translate-x-1 shrink-0"
          strokeWidth={1.5}
        />
      </div>
    </motion.a>
  );
}

/* ════════════════════════════════════════
   MAIN SECTION
   ════════════════════════════════════════ */
export function ContactSection() {
  const containerRef = useRef<HTMLDivElement>(null);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"],
  });

  return (
    <section id="contact" className="relative bg-[#0A0A0A]">
      {/* Tall scroll container — 200vh for 2 scenes */}
      <div ref={containerRef} className="relative" style={{ height: "200vh", position: "relative" }}>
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

          {/* Scene 1 — Big Headline */}
          <HeadlineScene progress={scrollYProgress} />

          {/* Scroll Indicator */}
          <ScrollIndicator
            progress={scrollYProgress}
            fadeRange={[0, 0.005, 0.30, 0.38]}
            opacityValues={[0.6, 0.6, 0.6, 0]}
          />

          {/* Scene 2 — Contact Info */}
          <ContactInfoScene progress={scrollYProgress} />
        </div>
      </div>
    </section>
  );
}