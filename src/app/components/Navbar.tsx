import { useState, useEffect, useCallback } from "react";
import { motion, AnimatePresence, useScroll, useTransform, useMotionValueEvent } from "motion/react";
import { Link, useLocation, useNavigate } from "react-router";
import { DiamondLensLogo } from "./DiamondLensLogo";

const navLinks = [
  { label: "O mně", id: "about" },
  { label: "Portfolio", id: "portfolio" },
  { label: "Služby", id: "services" },
  { label: "Ceník", id: "pricing" },
  { label: "Reference", id: "testimonials" },
  { label: "FAQ", id: "faq" },
  { label: "Kontakt", id: "contact" },
];

// First snap-point progress for each section (matches MobileSceneSnap SCENE_POINTS)
const FIRST_SNAP: Record<string, number> = {
  about: 0.12,
  portfolio: 0,
  services: 0,
  testimonials: 0,
  contact: 0.44,
};

export function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();
  const isHome = location.pathname === "/";

  const { scrollY } = useScroll();
  const bgOpacity = useTransform(scrollY, [0, 120], [0, 1]);

  // Only apply expensive backdrop-filter when actually scrolled
  useMotionValueEvent(scrollY, "change", (v) => {
    const isScrolled = v > 5;
    if (isScrolled !== scrolled) setScrolled(isScrolled);
  });

  // Lock body scroll when overlay is open
  useEffect(() => {
    if (menuOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => { document.body.style.overflow = ""; };
  }, [menuOpen]);

  const close = () => setMenuOpen(false);

  /**
   * Scroll to a section's first snap point so the "Swipe to explore"
   * indicator is visible on arrival.
   */
  const scrollToSection = useCallback((sectionId: string) => {
    const section = document.getElementById(sectionId);
    if (!section) return;

    const progress = FIRST_SNAP[sectionId] ?? 0;

    if (progress === 0) {
      // Simple case — just scroll to section top
      section.scrollIntoView({ behavior: "instant" });
      return;
    }

    // For sections with a first-snap offset, compute the absolute target
    // matching MobileSceneSnap's getScrollTarget logic
    const container = section.querySelector<HTMLDivElement>("div[style*='height']");
    if (!container) {
      section.scrollIntoView({ behavior: "instant" });
      return;
    }

    const containerTop = container.getBoundingClientRect().top + window.scrollY;
    const containerHeight = container.scrollHeight;
    const viewportHeight = window.innerHeight;
    const target = containerTop + progress * (containerHeight - viewportHeight);

    window.scrollTo({ top: target, behavior: "instant" });
  }, []);

  const handleNavClick = (link: { label: string; id: string }) => {
    close();
    const sectionId = link.id;

    // Portfolio navigates to the full portfolio page instead of scrolling
    if (sectionId === "portfolio") {
      const delay = menuOpen ? 500 : 0;
      setTimeout(() => {
        navigate("/portfolio");
      }, delay);
      return;
    }

    // Pricing navigates to the pricing page
    if (sectionId === "pricing") {
      const delay = menuOpen ? 500 : 0;
      setTimeout(() => {
        navigate("/pricing");
      }, delay);
      return;
    }

    // FAQ navigates to the FAQ page
    if (sectionId === "faq") {
      const delay = menuOpen ? 500 : 0;
      setTimeout(() => {
        navigate("/faq");
      }, delay);
      return;
    }

    if (isHome) {
      setTimeout(() => {
        scrollToSection(sectionId);
      }, menuOpen ? 500 : 0);
    } else {
      // Navigate home then scroll after page renders
      navigate("/");
      // Use a longer delay to allow homepage to mount and sections to render
      setTimeout(() => {
        scrollToSection(sectionId);
      }, 800);
    }
  };

  return (
    <>
      {/* Fixed navbar */}
      <motion.nav
        className="fixed top-0 left-0 right-0 z-40 flex items-center justify-between px-6 py-5 lg:px-20 lg:py-6"
      >
        {/* Animated background */}
        <motion.div
          className="absolute inset-0 pointer-events-none"
          style={{
            opacity: bgOpacity,
            background: "linear-gradient(to bottom, rgba(10,10,10,0.95) 0%, rgba(10,10,10,0.85) 70%, transparent 100%)",
            backdropFilter: scrolled ? "blur(12px)" : "none",
            WebkitBackdropFilter: scrolled ? "blur(12px)" : "none",
          }}
        />

        {/* Brand */}
        <Link
          to="/"
          className="relative z-10 flex items-center gap-3 cursor-pointer"
          onClick={() => {
            if (isHome) {
              window.scrollTo({ top: 0, behavior: "instant" });
            }
          }}
        >
          <DiamondLensLogo size={28} className="lg:w-[34px] lg:h-[34px] shrink-0" />
          <div className="flex flex-col items-start leading-none">
            <span
              className="text-[#C9A96E] tracking-[0.3em] uppercase"
              style={{ fontFamily: "'Montserrat', sans-serif", fontSize: "9px", fontWeight: 500 }}
            >
              Oliver Olejár
            </span>
            <span
              className="text-white/55 tracking-[0.22em] uppercase mt-[3px]"
              style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: "10px", fontWeight: 300 }}
            >
              Photography
            </span>
          </div>
        </Link>

        {/* Desktop Nav Links */}
        <div className="relative z-10 hidden lg:flex items-center gap-10">
          {navLinks.map((link) => (
            <a
              key={link.id}
              href={`#${link.id}`}
              onClick={(e) => {
                e.preventDefault();
                handleNavClick(link);
              }}
              className="text-white/60 tracking-[0.22em] uppercase hover:text-[#C9A96E] transition-colors duration-300"
              style={{ fontFamily: "'Montserrat', sans-serif", fontSize: "10px", fontWeight: 400 }}
            >
              {link.label}
            </a>
          ))}
        </div>

        {/* Mobile Trigger */}
        <button
          onClick={() => setMenuOpen(!menuOpen)}
          className="relative z-10 lg:hidden flex flex-col items-end gap-[5px] p-1 -mr-1"
          aria-label="Toggle menu"
        >
          <motion.span
            className="block h-px bg-[#C9A96E] origin-center"
            style={{ width: "26px" }}
            animate={{ rotate: menuOpen ? 45 : 0, y: menuOpen ? 6 : 0 }}
            transition={{ duration: 0.38, ease: [0.76, 0, 0.24, 1] }}
          />
          <motion.span
            className="block h-px bg-[#C9A96E]/45"
            style={{ width: "16px" }}
            animate={{ opacity: menuOpen ? 0 : 1, x: menuOpen ? 6 : 0 }}
            transition={{ duration: 0.2 }}
          />
          <motion.span
            className="block h-px bg-[#C9A96E] origin-center"
            style={{ width: "26px" }}
            animate={{ rotate: menuOpen ? -45 : 0, y: menuOpen ? -6 : 0 }}
            transition={{ duration: 0.38, ease: [0.76, 0, 0.24, 1] }}
          />
        </button>
      </motion.nav>

      {/* Full-Screen Overlay Menu */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            className="fixed inset-0 z-50 flex flex-col bg-[#070707] lg:hidden"
            initial={{ clipPath: "inset(0 0 100% 0)" }}
            animate={{ clipPath: "inset(0 0 0% 0)" }}
            exit={{ clipPath: "inset(0 0 100% 0)" }}
            transition={{ duration: 0.62, ease: [0.76, 0, 0.24, 1] }}
          >
            {/* Ambient gold radial glow */}
            <div
              className="absolute inset-0 pointer-events-none"
              style={{
                background:
                  "radial-gradient(ellipse 70% 60% at 10% 90%, rgba(201,169,110,0.06) 0%, transparent 70%)",
              }}
            />

            {/* Corner accents */}
            <div className="absolute top-4 left-4 w-10 h-10 border-t border-l border-[#C9A96E]/18 pointer-events-none" />
            <div className="absolute top-4 right-4 w-10 h-10 border-t border-r border-[#C9A96E]/18 pointer-events-none" />
            <div className="absolute bottom-4 left-4 w-10 h-10 border-b border-l border-[#C9A96E]/18 pointer-events-none" />
            <div className="absolute bottom-4 right-4 w-10 h-10 border-b border-r border-[#C9A96E]/18 pointer-events-none" />

            {/* Header bar */}
            <div className="flex items-center justify-between px-6 pt-5 shrink-0">
              <div className="flex items-center gap-3">
                <DiamondLensLogo size={24} />
                <div className="flex flex-col leading-none">
                  <span
                    className="text-white tracking-[0.3em] uppercase"
                    style={{ fontFamily: "'Montserrat', sans-serif", fontSize: "9px", fontWeight: 500 }}
                  >
                    Oliver Olejár
                  </span>
                  <span
                    className="text-white/35 tracking-[0.2em] uppercase mt-[3px]"
                    style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: "9px", fontWeight: 300 }}
                  >
                    Photography
                  </span>
                </div>
              </div>

              {/* Elegant X close */}
              <button
                onClick={close}
                aria-label="Close menu"
                className="relative w-9 h-9 flex items-center justify-center"
              >
                <span className="absolute w-5 h-px bg-[#C9A96E]/65 rotate-45" />
                <span className="absolute w-5 h-px bg-[#C9A96E]/65 -rotate-45" />
              </button>
            </div>

            {/* Hairline */}
            <div className="mx-6 mt-4 h-px bg-gradient-to-r from-transparent via-[#C9A96E]/20 to-transparent shrink-0" />

            {/* Nav links */}
            <nav className="flex-1 flex flex-col justify-center px-6 overflow-hidden">
              {navLinks.map((link, i) => (
                <motion.div
                  key={link.id}
                  initial={{ opacity: 0, x: -24 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -12 }}
                  transition={{
                    duration: 0.45,
                    delay: 0.12 + i * 0.07,
                    ease: [0.25, 0.46, 0.45, 0.94],
                  }}
                >
                  <a
                    href={`#${link.id}`}
                    onClick={(e) => {
                      e.preventDefault();
                      handleNavClick(link);
                    }}
                    className="group flex items-center gap-5 py-3 min-[375px]:py-4 landscape:py-2 border-b border-white/[0.05]"
                  >
                    {/* Number */}
                    <span
                      className="text-[#C9A96E]/28 tabular-nums shrink-0 w-5 text-right"
                      style={{
                        fontFamily: "'Montserrat', sans-serif",
                        fontSize: "9px",
                        fontWeight: 300,
                        letterSpacing: "0.12em",
                      }}
                    >
                      0{i + 1}
                    </span>

                    {/* Link */}
                    <span
                      className="text-white/70 group-hover:text-[#C9A96E] transition-colors duration-300"
                      style={{
                        fontFamily: "'Cormorant Garamond', serif",
                        fontSize: "clamp(22px, min(11vw, 7vh), 44px)",
                        fontWeight: 300,
                        lineHeight: 1,
                        letterSpacing: "0.01em",
                      }}
                    >
                      {link.label}
                    </span>

                    {/* Arrow */}
                    <motion.div
                      className="ml-auto flex items-center gap-1.5"
                      initial={false}
                      whileHover={{ x: 0, opacity: 1 }}
                      style={{ opacity: 0 }}
                    >
                      <div className="w-5 h-px bg-[#C9A96E]/40" />
                      <div className="w-1 h-1 rotate-45 border-t border-r border-[#C9A96E]/40" />
                    </motion.div>
                  </a>
                </motion.div>
              ))}
            </nav>

            {/* Bottom hairline */}
            <div className="mx-6 h-px bg-gradient-to-r from-transparent via-[#C9A96E]/15 to-transparent shrink-0" />

            {/* Footer info */}
            <motion.div
              className="px-6 pt-5 pb-8 flex items-end justify-between shrink-0"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.5, duration: 0.4 }}
            >
              <div className="flex flex-col gap-1.5">
                <span
                  style={{
                    fontFamily: "'Montserrat', sans-serif",
                    fontSize: "11px",
                    fontWeight: 300,
                    letterSpacing: "0.05em",
                  }}
                >
                  o.olejar.photo@gmail.com
                </span>
                <span
                  style={{
                    fontFamily: "'Montserrat', sans-serif",
                    fontSize: "11px",
                    fontWeight: 300,
                    letterSpacing: "0.05em",
                  }}
                >
                  +420 774 266 567
                </span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-1 h-1 rotate-45 bg-[#C9A96E]/25" />
                <span
                  className="text-white/35"
                  style={{
                    fontFamily: "'Montserrat', sans-serif",
                    fontSize: "8px",
                    fontWeight: 300,
                    letterSpacing: "0.25em",
                  }}
                >
                  OLOMOUC
                </span>
                <div className="w-1 h-1 rotate-45 bg-[#C9A96E]/25" />
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}