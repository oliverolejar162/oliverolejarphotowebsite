import { useRef } from "react";
import { Link } from "react-router";
import { motion, useScroll, useTransform } from "motion/react";
import { ImageWithFallback } from "./figma/ImageWithFallback";
import { DiamondLensLogo } from "./DiamondLensLogo";

const heroImage =
  "https://ik.imagekit.io/pga8unuc3/Deanna%20website%20images/weddings/hero%20original.webp?updatedAt=1773848263308";

export function HeroSection() {
  const sectionRef = useRef<HTMLElement>(null);

  // Parallax: track scroll progress within the hero section
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end start"],
  });

  // Background drifts upward at ~30% scroll rate; scale-110 prevents edge gaps
  const bgY = useTransform(scrollYProgress, [0, 1], ["0%", "30%"]);

  // Hero content drifts up slightly and fades for a layered depth feel
  const contentY = useTransform(scrollYProgress, [0, 1], ["0%", "12%"]);
  const contentOpacity = useTransform(scrollYProgress, [0, 0.65], [1, 0]);

  return (
    <section
      ref={sectionRef}
      id="hero"
      className="relative overflow-hidden"
      style={{ height: "100dvh", position: "relative" }}
    >
      {/* Parallax Background */}
      <motion.div
        className="absolute inset-0 scale-110 origin-top"
        style={{ y: bgY }}
      >
        <ImageWithFallback
          src={heroImage}
          alt="Luxusní svatební fotografie"
          className="w-full h-full object-cover"
        />
      </motion.div>

      {/* Gradient overlay — stays fixed relative to section */}
      <div className="absolute inset-0 bg-gradient-to-b from-black/80 via-black/60 to-black/90" />

      {/* Layout wrapper — full height flex column */}
      <div className="relative z-10 flex flex-col h-full">

        {/* Spacer for fixed navbar */}
        <div className="shrink-0 h-[60px] lg:h-[72px] landscape:h-[48px]" />

        {/* Hero Content — fills remaining height, vertically centred */}
        <motion.div
          className="flex-1 relative flex flex-col items-center justify-center px-4 pb-14 text-center overflow-hidden sm:px-6 landscape:pb-2"
          style={{ y: contentY, opacity: contentOpacity }}
        >
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, ease: "easeOut" }}
            className="w-full max-w-xs mx-auto sm:max-w-sm md:max-w-lg lg:max-w-2xl"
          >
            {/* Diamond-Lens Logo */}
            <div className="flex justify-center mb-4 sm:mb-7 lg:mb-10 landscape:mb-[1vh]">
              <DiamondLensLogo size={40} className="sm:w-[48px] sm:h-[48px] lg:w-[64px] lg:h-[64px] landscape:!w-[min(36px,6vh)] landscape:!h-[min(36px,6vh)] lg:landscape:!w-[64px] lg:landscape:!h-[64px]" />
            </div>

            <p
              className="text-[#C9A96E] tracking-[0.45em] uppercase mb-3 sm:mb-5 landscape:mb-[1vh]"
              style={{ fontFamily: "'Montserrat', sans-serif", fontSize: "11px", fontWeight: 400 }}
            >
              Luxusní fotografie
            </p>

            <h1
              className="text-white mb-4 sm:mb-6 lg:mb-7 landscape:mb-[1vh]"
              style={{
                fontFamily: "'Cormorant Garamond', serif",
                fontSize: "clamp(26px, min(5.5vw, 8vh), 80px)",
                fontWeight: 300,
                lineHeight: 1.1,
                letterSpacing: "0.01em",
              }}
            >
              Nestárnoucí okamžiky,
              <br />
              <span className="italic text-white/90">dokonale</span> zachycené
            </h1>

            {/* Decorative rule */}
            <div className="flex items-center justify-center gap-4 mb-4 sm:mb-6 lg:mb-7 landscape:mb-[1vh]">
              <div className="w-12 h-px bg-[#C9A96E]/30 lg:w-20" />
              <div className="w-1 h-1 rotate-45 border border-[#C9A96E]/50" />
              <div className="w-12 h-px bg-[#C9A96E]/30 lg:w-20" />
            </div>

            <p
              className="text-white/55 mx-auto mb-6 sm:mb-10 lg:mb-12 landscape:mb-[1.5vh]"
              style={{ fontFamily: "'Montserrat', sans-serif", fontSize: "clamp(11px, 1.5vw, 13px)", fontWeight: 300, lineHeight: 1.85, maxWidth: "480px" }}
            >
              Se sídlem v Olomouci fotografuji svatby, zásnuby, těhotenství a firemní události. Čistě, autenticky, s láskou ke každému okamžiku.
            </p>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-3 sm:gap-4 landscape:flex-row landscape:gap-2">
              <a
                href="#contact"
                onClick={(e) => {
                  e.preventDefault();
                  document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" });
                }}
                className="inline-block bg-[#C9A96E] text-black px-7 py-3 tracking-[0.3em] uppercase hover:bg-[#D4B87A] transition-all duration-500 sm:px-10 sm:py-3.5 lg:px-20 lg:py-6 landscape:py-2 landscape:px-6"
                style={{ fontFamily: "'Montserrat', sans-serif", fontSize: "10px", fontWeight: 500 }}
              >
                Rezervovat termín
              </a>
              <Link
                to="/portfolio"
                className="inline-block border border-white/20 text-white/70 px-7 py-3 tracking-[0.3em] uppercase hover:border-[#C9A96E]/50 hover:text-[#C9A96E] transition-all duration-500 sm:px-10 sm:py-3.5 lg:px-20 lg:py-6 landscape:py-2 landscape:px-6"
                style={{ fontFamily: "'Montserrat', sans-serif", fontSize: "10px", fontWeight: 400 }}
              >
                Prohlédnout portfolio
              </Link>
            </div>
          </motion.div>

          {/* Swipe / Scroll Indicator — absolutely pinned to the bottom of the content area */}
          <motion.div
            className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-4 z-20 pointer-events-none lg:bottom-6 landscape:bottom-1 landscape:gap-2"
            animate={{ y: [0, 6, 0] }}
            transition={{ repeat: Infinity, duration: 2.2, ease: "easeInOut" }}
          >
            {/* Animated gold trail line — no text on hero */}
            <div className="relative w-px h-14 overflow-hidden lg:h-10 landscape:h-6">
              {/* Mobile: bottom-to-top */}
              <motion.div
                className="absolute top-0 left-0 w-full bg-[#C9A96E] lg:hidden"
                style={{ height: "100%", boxShadow: "0 0 8px 1px rgba(201,169,110,0.8)" }}
                animate={{ y: ["100%", "-100%"] }}
                transition={{
                  duration: 1.5,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
              />
              {/* Desktop: top-to-bottom */}
              <motion.div
                className="absolute top-0 left-0 w-full bg-[#C9A96E] hidden lg:block"
                style={{ height: "100%", boxShadow: "0 0 8px 1px rgba(201,169,110,0.8)" }}
                animate={{ y: ["-100%", "100%"] }}
                transition={{
                  duration: 1.5,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
              />
            </div>
          </motion.div>
        </motion.div>

      </div>{/* /layout wrapper */}
    </section>
  );
}