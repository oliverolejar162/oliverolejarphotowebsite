import { motion, MotionValue, useTransform } from "motion/react";

/**
 * Shared scroll-to-explore indicator used by About, Portfolio, Services,
 * Testimonials, and Contact sections. Deduplicates ~40 lines per section.
 */
export function ScrollIndicator({
  progress,
  fadeRange = [0, 0.01, 0.16, 0.22],
  opacityValues = [1, 1, 1, 0],
}: {
  progress: MotionValue<number>;
  fadeRange?: [number, number, number, number];
  opacityValues?: [number, number, number, number];
}) {
  const indicatorOpacity = useTransform(progress, fadeRange, opacityValues);

  return (
    <motion.div
      className="absolute bottom-14 left-1/2 -translate-x-1/2 flex flex-col items-center gap-4 z-20 pointer-events-none lg:bottom-8 landscape:bottom-4 landscape:gap-2"
      style={{ opacity: indicatorOpacity }}
    >
      <span
        className="text-[#C9A96E] tracking-[0.35em] uppercase whitespace-nowrap"
        style={{
          fontFamily: "'Montserrat', sans-serif",
          fontSize: "10px",
          fontWeight: 500,
          textShadow: "0 0 18px rgba(201,169,110,0.7)",
          letterSpacing: "0.25em",
        }}
      >
        <span className="lg:hidden">Swipe to explore</span>
        <span className="hidden lg:inline">Scroll to explore</span>
      </span>
      <div className="relative w-px h-14 overflow-hidden lg:h-10 landscape:h-6">
        {/* Mobile: bottom-to-top */}
        <motion.div
          className="absolute top-0 left-0 w-full bg-[#C9A96E] lg:hidden"
          style={{
            height: "100%",
            boxShadow: "0 0 8px 1px rgba(201,169,110,0.8)",
          }}
          animate={{ y: ["100%", "-100%"] }}
          transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
        />
        {/* Desktop: top-to-bottom */}
        <motion.div
          className="absolute top-0 left-0 w-full bg-[#C9A96E] hidden lg:block"
          style={{
            height: "100%",
            boxShadow: "0 0 8px 1px rgba(201,169,110,0.8)",
          }}
          animate={{ y: ["-100%", "100%"] }}
          transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
        />
      </div>
    </motion.div>
  );
}