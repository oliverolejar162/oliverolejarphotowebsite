import { Instagram, Facebook } from "lucide-react";
import { Link } from "react-router";
import { DiamondLensLogo } from "./DiamondLensLogo";

const navLinks = [
  { label: "O mně", href: "#about" },
  { label: "Portfolio", href: "/portfolio", isRoute: true },
  { label: "Služby", href: "#services" },
  { label: "Reference", href: "#testimonials" },
  { label: "FAQ", href: "/faq", isRoute: true },
  { label: "Kontakt", href: "#contact" },
];

const pricingLinks = [
  { label: "Svatby", to: "/pricing/weddings" },
  { label: "Zásnuby", to: "/pricing/engagements" },
  { label: "Těhotenství", to: "/pricing/maternity" },
  { label: "Události", to: "/pricing/events" },
];

function scrollTo(id: string) {
  const el = document.getElementById(id);
  if (!el) return;

  // For the contact section, jump to the info scene (phone/email) at progress 0.44
  if (id === "contact") {
    const container = el.querySelector<HTMLDivElement>("div[style*='height']");
    if (container) {
      const containerTop = container.getBoundingClientRect().top + window.scrollY;
      const containerHeight = container.scrollHeight;
      const viewportHeight = window.innerHeight;
      const target = containerTop + 0.44 * (containerHeight - viewportHeight);
      window.scrollTo({ top: target, behavior: "instant" });
      return;
    }
  }

  el.scrollIntoView({ behavior: "instant" });
}

export function FooterSection() {
  return (
    <footer id="footer" className="bg-[#080808] pt-14 pb-8 px-4 sm:px-6 sm:pt-16 sm:pb-10 lg:pt-24 lg:pb-14 lg:px-20">
      <div className="max-w-6xl mx-auto">

        {/* Desktop: horizontal layout */}
        <div className="lg:flex lg:justify-between lg:items-start lg:gap-12 lg:mb-16">
          {/* Brand */}
          <div className="flex flex-col items-center mb-10 lg:items-start lg:mb-0 lg:max-w-[220px]">
            <DiamondLensLogo size={32} className="mb-4" />
            <p
              className="text-white/80 tracking-[0.35em] uppercase"
              style={{ fontFamily: "'Montserrat', sans-serif", fontSize: "10px", fontWeight: 500 }}
            >
              Oliver Olejár
            </p>
            <p
              className="text-white/50 tracking-[0.2em] uppercase mt-0.5"
              style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: "11px", fontWeight: 300 }}
            >
              Photography
            </p>
            <div className="w-8 h-px bg-[#C9A96E]/25 my-4" />
            <p
              className="text-white/50 text-center lg:text-left"
              style={{ fontFamily: "'Montserrat', sans-serif", fontSize: "10px", fontWeight: 300, lineHeight: 1.8 }}
            >
              Fotografie z Olomouce pro svatby, zásnuby, těhotenství a firemní události.
            </p>
          </div>

          {/* Nav Columns */}
          <div className="hidden lg:flex lg:gap-14 lg:flex-1 lg:justify-end">
            {/* Navigate */}
            <div>
              <p
                className="text-[#C9A96E] tracking-[0.3em] uppercase mb-5"
                style={{ fontFamily: "'Montserrat', sans-serif", fontSize: "8px", fontWeight: 500 }}
              >
                Navigace
              </p>
              <ul className="space-y-3.5">
                {navLinks.map((link) => (
                  <li key={link.label}>
                    {"isRoute" in link && link.isRoute ? (
                      <Link
                        to={link.href}
                        className="text-white/55 hover:text-[#C9A96E] transition-colors duration-300 tracking-[0.1em] uppercase"
                        style={{ fontFamily: "'Montserrat', sans-serif", fontSize: "10px", fontWeight: 300 }}
                      >
                        {link.label}
                      </Link>
                    ) : (
                      <button
                        onClick={() => scrollTo(link.href.replace("#", ""))}
                        className="text-white/55 hover:text-[#C9A96E] transition-colors duration-300 tracking-[0.1em] uppercase"
                        style={{ fontFamily: "'Montserrat', sans-serif", fontSize: "10px", fontWeight: 300 }}
                      >
                        {link.label}
                      </button>
                    )}
                  </li>
                ))}
              </ul>
            </div>

            {/* Pricing */}
            <div>
              <p
                className="text-[#C9A96E] tracking-[0.3em] uppercase mb-5"
                style={{ fontFamily: "'Montserrat', sans-serif", fontSize: "8px", fontWeight: 500 }}
              >
                Ceník
              </p>
              <ul className="space-y-3.5">
                {pricingLinks.map((link) => (
                  <li key={link.label}>
                    <Link
                      to={link.to}
                      className="text-white/55 hover:text-[#C9A96E] transition-colors duration-300 tracking-[0.1em] uppercase"
                      style={{ fontFamily: "'Montserrat', sans-serif", fontSize: "10px", fontWeight: 300 }}
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Book CTA — desktop */}
            <div>
              <p
                className="text-[#C9A96E] tracking-[0.3em] uppercase mb-5"
                style={{ fontFamily: "'Montserrat', sans-serif", fontSize: "8px", fontWeight: 500 }}
              >
                Kontakt
              </p>
              <button
                onClick={() => scrollTo("contact")}
                className="border border-[#C9A96E]/30 text-[#C9A96E] px-6 py-3 tracking-[0.3em] uppercase hover:bg-[#C9A96E]/10 hover:border-[#C9A96E]/60 transition-all duration-500 mb-6 block"
                style={{ fontFamily: "'Montserrat', sans-serif", fontSize: "10px", fontWeight: 400 }}
              >
                Rezervovat termín
              </button>
              <div className="flex gap-3">
                {[Instagram, Facebook].map((Icon, i) => (
                  <a
                    key={i}
                    href="#"
                    className="w-9 h-9 border border-white/10 flex items-center justify-center text-white/30 hover:border-[#C9A96E]/50 hover:text-[#C9A96E] transition-all duration-300"
                  >
                    <Icon size={14} strokeWidth={1.5} />
                  </a>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Mobile: Divider */}
        <div className="flex items-center gap-3 mb-8 lg:hidden">
          <div className="flex-1 h-px bg-white/[0.06]" />
          <div className="w-1 h-1 rotate-45 bg-[#C9A96E]/30" />
          <div className="flex-1 h-px bg-white/[0.06]" />
        </div>

        {/* Mobile: Nav Columns */}
        <div className="grid grid-cols-2 gap-6 mb-8 sm:gap-8 sm:mb-10 lg:hidden">
          <div>
            <p
              className="text-[#C9A96E] tracking-[0.3em] uppercase mb-4"
              style={{ fontFamily: "'Montserrat', sans-serif", fontSize: "8px", fontWeight: 500 }}
            >
              Navigace
            </p>
            <ul className="space-y-3">
              {navLinks.map((link) => (
                <li key={link.label}>
                  {"isRoute" in link && link.isRoute ? (
                    <Link
                      to={link.href}
                      className="text-white/35 hover:text-[#C9A96E] transition-colors duration-300 tracking-[0.1em] uppercase"
                      style={{ fontFamily: "'Montserrat', sans-serif", fontSize: "10px", fontWeight: 300 }}
                    >
                      {link.label}
                    </Link>
                  ) : (
                    <button
                      onClick={() => scrollTo(link.href.replace("#", ""))}
                      className="text-white/35 hover:text-[#C9A96E] transition-colors duration-300 tracking-[0.1em] uppercase"
                      style={{ fontFamily: "'Montserrat', sans-serif", fontSize: "10px", fontWeight: 300 }}
                    >
                      {link.label}
                    </button>
                  )}
                </li>
              ))}
            </ul>
          </div>

          <div>
            <p
              className="text-[#C9A96E] tracking-[0.3em] uppercase mb-4"
              style={{ fontFamily: "'Montserrat', sans-serif", fontSize: "8px", fontWeight: 500 }}
            >
              Ceník
            </p>
            <ul className="space-y-3">
              {pricingLinks.map((link) => (
                <li key={link.label}>
                  <Link
                    to={link.to}
                    className="text-white/35 hover:text-[#C9A96E] transition-colors duration-300 tracking-[0.1em] uppercase"
                    style={{ fontFamily: "'Montserrat', sans-serif", fontSize: "10px", fontWeight: 300 }}
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Mobile: Book CTA */}
        <button
          onClick={() => scrollTo("contact")}
          className="w-full border border-[#C9A96E]/30 text-[#C9A96E] py-3.5 tracking-[0.3em] uppercase hover:bg-[#C9A96E]/10 hover:border-[#C9A96E]/60 transition-all duration-500 mb-8 lg:hidden"
          style={{ fontFamily: "'Montserrat', sans-serif", fontSize: "10px", fontWeight: 400 }}
        >
          Rezervovat termín
        </button>

        {/* Mobile: Social */}
        <div className="flex justify-center gap-4 mb-10 lg:hidden">
          {[Instagram, Facebook].map((Icon, i) => (
            <a
              key={i}
              href="#"
              className="w-9 h-9 border border-white/10 flex items-center justify-center text-white/30 hover:border-[#C9A96E]/40 hover:text-[#C9A96E] transition-all"
            >
              <Icon size={14} strokeWidth={1.5} />
            </a>
          ))}
        </div>

        {/* Divider + Legal */}
        <div className="flex items-center gap-3 mb-6">
          <div className="flex-1 h-px bg-white/[0.05]" />
          <div className="w-1 h-1 rotate-45 bg-[#C9A96E]/20" />
          <div className="flex-1 h-px bg-white/[0.05]" />
        </div>
        <div className="flex flex-col items-center gap-1.5 lg:flex-row lg:justify-between">
          <p
            style={{ fontFamily: "'Montserrat', sans-serif", fontSize: "9px", fontWeight: 300, letterSpacing: "0.1em" }}
          >
            &copy; 2026 Oliver Olejár Photography. Všechna práva vyhrazena.
          </p>
        </div>
      </div>
    </footer>
  );
}