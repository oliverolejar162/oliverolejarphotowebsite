import { useEffect } from "react";
import { ArrowLeft, Check, Diamond } from "lucide-react";
import { useParams, Link } from "react-router";
import { motion } from "motion/react";
import { DiamondLensLogo } from "./DiamondLensLogo";

const pricingData = {
  weddings: {
    label: "Svatby",
    subtitle: "Skutečné svatby zachycené s dokumentárním citem",
    description:
      "Každý balíček zahrnuje kompletní post-processing, soukromou online galerii a prémiové soubory připravené k tisku.",
    packages: [
      {
        name: "Essential",
        price: "2 400 Kč",
        highlight: false,
        tagline: "8 hodin focení",
        features: [
          "8 hodin focení",
          "1 fotograf",
          "200+ upravených fotografií",
          "Soukromá online galerie",
          "Plná tisková práva",
          "Dodání do 14 dnů",
        ],
      },
      {
        name: "Signature",
        price: "3 100 Kč",
        highlight: true,
        tagline: "Náš nejoblíbenější balíček",
        features: [
          "10 hodin focení",
          "1 fotograf",
          "320+ upravených fotografií",
          "Soukromá online galerie",
          "Plná tisková práva",
          "Konzultace stylu",
          "Dodání do 10 dnů",
        ],
      },
      {
        name: "Premiere",
        price: "3 700 Kč",
        highlight: false,
        tagline: "Celý den, dokonalý zážitek",
        features: [
          "Celodenní focení",
          "1 fotograf",
          "480+ upravených fotografií",
          "Soukromá online galerie",
          "Luxusní rodinné album",
          "Zásnubní focení v ceně",
          "Plná tisková práva",
          "Prioritní dodání do 7 dnů",
        ],
      },
    ],
  },
  engagements: {
    label: "Zásnuby",
    subtitle: "Zásnubní focení, které působí přirozeně",
    description:
      "Součástí každého zásnubního focení je průzkum lokace, přirozené vedení při pózování a retušované snímky ve vysokém rozlišení.",
    packages: [
      {
        name: "Classic",
        price: "350 Kč",
        highlight: false,
        tagline: "Čistá, nadčasová fotografie",
        features: [
          "60minutové focení",
          "1 lokace",
          "12+ upravených fotografií",
          "Soukromá online galerie",
          "Plná tisková práva",
          "Příroda nebo město",
          "Dodání do 14 dnů",
        ],
      },
      {
        name: "Signature",
        price: "650 Kč",
        highlight: true,
        tagline: "Náš nejoblíbenější balíček",
        features: [
          "2hodinové focení",
          "2 lokace",
          "24+ upravených fotografií",
          "Soukromá online galerie",
          "Kredit 150 Kč na tisk",
          "Výměna oblečení v ceně",
          "Konzultace stylu",
          "Dodání do 10 dnů",
        ],
      },
      {
        name: "Editorial",
        price: "1 100 Kč",
        highlight: false,
        tagline: "Pro náročné páry",
        features: [
          "Půldenní focení (4 hod)",
          "Více lokací",
          "40+ upravených fotografií",
          "Soukromá online galerie",
          "Stylová konzultace",
          "Návrhy oznámení termínu",
          "Kredit 300 Kč na tisk",
          "Prioritní dodání do 7 dnů",
        ],
      },
    ],
  },
  maternity: {
    label: "Těhotenství",
    subtitle:
      "Těhotenské focení, které oslavuje toto jedinečné období",
    description:
      "Každé focení je přizpůsobeno přímo vám, s uvolněným vedením a světlem, které vás opravdu krásně vykreslí.",
    packages: [
      {
        name: "Bloom",
        price: "250 Kč",
        highlight: false,
        tagline: "Krásný začátek",
        features: [
          "60minutové focení",
          "1 look / outfit",
          "10+ upravených fotografií",
          "Soukromá online galerie",
          "Plná tisková práva",
          "Partner vítán",
          "Dodání do 14 dnů",
        ],
      },
      {
        name: "Radiance",
        price: "450 Kč",
        highlight: true,
        tagline: "Náš nejoblíbenější balíček",
        features: [
          "90minutové focení",
          "Interiér nebo exteriér",
          "2 looky / outfity",
          "16+ upravených fotografií",
          "Soukromá online galerie",
          "Partner a sourozenci vítáni",
          "Kredit 100 Kč na tisk",
          "Dodání do 10 dnů",
        ],
      },
      {
        name: "Luminous",
        price: "750 Kč",
        highlight: false,
        tagline: "Plnohodnotný fine-art zážitek",
        features: [
          "2hodinové focení",
          "Interiér nebo exteriér",
          "3 looky / outfity",
          "30+ upravených fotografií",
          "Soukromá online galerie",
          "Stylingové poradenství",
          "10% sleva na novorozenecké focení",
          "Kredit 200 Kč na tisk",
          "Prioritní dodání do 7 dnů",
        ],
      },
    ],
  },
  events: {
    label: "Události",
    subtitle: "Galavečery, firemní akce a soukromé oslavy",
    description:
      "Od intimních setkání po velkolepé galavečery, mé pokrytí událostí je diskrétní, elegantní a pečlivé.",
    packages: [
      {
        name: "Foundation",
        price: "800 Kč",
        highlight: false,
        tagline: "Základní pokrytí události",
        features: [
          "3 hodiny focení",
          "1 fotograf",
          "80+ upravených fotografií",
          "Soukromá online galerie",
          "Plná tisková práva",
          "Dodání do 14 dnů",
        ],
      },
      {
        name: "Premier",
        price: "1 500 Kč",
        highlight: true,
        tagline: "Náš nejoblíbenější balíček",
        features: [
          "6 hodin focení",
          "2 fotografové",
          "160+ upravených fotografií",
          "Soukromá online galerie",
          "Výběr pro sociální sítě",
          "Plná tisková práva",
          "Dodání do 10 dnů",
        ],
      },
      {
        name: "Grand",
        price: "2 800 Kč",
        highlight: false,
        tagline: "Komplexní dokumentace události",
        features: [
          "Celodenní focení",
          "2 fotografové + asistent",
          "Neomezený počet fotografií",
          "Soukromá online galerie",
          "Balíček pro sociální sítě",
          "Výběr 30 nejlepších snímků",
          "Soubory připravené k tisku",
          "Prioritní dodání do 7 dnů",
        ],
      },
    ],
  },
};

type ServiceKey = keyof typeof pricingData;

const serviceOrder: ServiceKey[] = [
  "weddings",
  "engagements",
  "maternity",
  "events",
];

export function PricingPage() {
  const { service } = useParams<{ service: string }>();
  const validKey: ServiceKey =
    service && service in pricingData
      ? (service as ServiceKey)
      : "weddings";
  const data = pricingData[validKey];

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [validKey]);

  return (
    <div className="min-h-screen bg-[#0A0A0A]">
      {/* Header */}
      <div className="relative pt-24 pb-10 px-4 sm:px-6 lg:pt-28 lg:pb-14 lg:px-16">
        <Link
          to="/"
          state={{ scrollTo: "services" }}
          className="inline-flex items-center gap-2 text-white/40 hover:text-[#C9A96E] transition-colors duration-300 mb-10"
          style={{
            fontFamily: "'Montserrat', sans-serif",
            fontSize: "10px",
            fontWeight: 400,
            letterSpacing: "0.2em",
            textTransform: "uppercase",
          }}
        >
          <ArrowLeft size={13} strokeWidth={1.5} />
          Zpět
        </Link>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
        >
          <p
            className="text-[#C9A96E] tracking-[0.4em] uppercase mb-3"
            style={{
              fontFamily: "'Montserrat', sans-serif",
              fontSize: "10px",
              fontWeight: 400,
            }}
          >
            Ceník
          </p>
          <h1
            className="text-white mb-2"
            style={{
              fontFamily: "'Cormorant Garamond', serif",
              fontSize: "clamp(40px, 5vw, 56px)",
              fontWeight: 300,
              lineHeight: 1.1,
            }}
          >
            {data.label}
          </h1>
          <p
            className="text-white/35 mt-3"
            style={{
              fontFamily: "'Montserrat', sans-serif",
              fontSize: "12px",
              fontWeight: 300,
              lineHeight: 1.8,
            }}
          >
            {data.subtitle}
          </p>
        </motion.div>
      </div>

      {/* Service Switcher */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.5, delay: 0.2 }}
        className="px-4 mb-8 sm:px-6 lg:px-16"
      >
        <div className="flex flex-wrap gap-2">
          {serviceOrder.map((key) => (
            <Link
              key={key}
              to={`/pricing/${key}`}
              className={`px-4 py-2 tracking-[0.2em] uppercase whitespace-nowrap transition-all duration-300 ${
                key === validKey
                  ? "border border-[#C9A96E] text-[#C9A96E] bg-[#C9A96E]/5"
                  : "border border-white/8 text-white/30 hover:text-white/60 hover:border-white/20"
              }`}
              style={{
                fontFamily: "'Montserrat', sans-serif",
                fontSize: "9px",
                fontWeight: 400,
              }}
            >
              {pricingData[key].label}
            </Link>
          ))}
        </div>
      </motion.div>

      {/* Description */}
      <div className="px-4 mb-10 sm:px-6 lg:px-16">
        <div className="flex items-center gap-3 mb-5">
          <div className="flex-1 h-px bg-gradient-to-r from-transparent to-[#C9A96E]/20" />
          <div className="w-1.5 h-1.5 rotate-45 border border-[#C9A96E]/40" />
          <div className="flex-1 h-px bg-gradient-to-l from-transparent to-[#C9A96E]/20" />
        </div>
        <p
          className="text-white/35 text-center"
          style={{
            fontFamily: "'Montserrat', sans-serif",
            fontSize: "12px",
            fontWeight: 300,
            lineHeight: 1.85,
          }}
        >
          {data.description}
        </p>
      </div>

      {/* Package Cards */}
      <div className="px-4 space-y-5 mb-16 sm:px-5 md:grid md:grid-cols-2 md:gap-5 md:space-y-0 md:items-start lg:px-16 lg:grid-cols-3 lg:gap-6 max-w-6xl mx-auto">
        {data.packages.map((pkg, i) => (
          <motion.div
            key={pkg.name}
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              duration: 0.6,
              delay: 0.1 + i * 0.12,
            }}
            className={`relative p-6 flex flex-col h-full ${
              pkg.highlight
                ? "border border-[#C9A96E]/45"
                : "border border-white/[0.07]"
            }`}
            style={
              pkg.highlight
                ? {
                    background:
                      "linear-gradient(160deg, rgba(201,169,110,0.04) 0%, rgba(10,10,10,0.9) 50%, rgba(201,169,110,0.02) 100%)",
                  }
                : {}
            }
          >
            {/* Corner accents */}
            {pkg.highlight && (
              <>
                <div className="absolute top-0 left-0 w-5 h-5 border-t border-l border-[#C9A96E]/50" />
                <div className="absolute top-0 right-0 w-5 h-5 border-t border-r border-[#C9A96E]/50" />
                <div className="absolute bottom-0 left-0 w-5 h-5 border-b border-l border-[#C9A96E]/50" />
                <div className="absolute bottom-0 right-0 w-5 h-5 border-b border-r border-[#C9A96E]/50" />
              </>
            )}

            {/* Most Popular Badge */}
            {pkg.highlight && (
              <div className="absolute -top-3 left-1/2 -translate-x-1/2">
                <div className="bg-[#C9A96E] px-5 py-1 flex items-center gap-2">
                  <Diamond
                    size={8}
                    className="text-black"
                    strokeWidth={1.5}
                  />
                  <span
                    className="text-black tracking-[0.25em] uppercase"
                    style={{
                      fontFamily: "'Montserrat', sans-serif",
                      fontSize: "8px",
                      fontWeight: 600,
                    }}
                  >
                    Nejoblíbenější
                  </span>
                  <Diamond
                    size={8}
                    className="text-black"
                    strokeWidth={1.5}
                  />
                </div>
              </div>
            )}

            {/* Package header */}
            <div className="flex items-start justify-between mb-1 mt-2">
              <div>
                <h3
                  className="text-white"
                  style={{
                    fontFamily: "'Cormorant Garamond', serif",
                    fontSize: "24px",
                    fontWeight: 400,
                  }}
                >
                  {pkg.name}
                </h3>
                <p
                  className="text-white/30 mt-0.5"
                  style={{
                    fontFamily: "'Montserrat', sans-serif",
                    fontSize: "10px",
                    fontWeight: 300,
                    letterSpacing: "0.1em",
                  }}
                >
                  {pkg.tagline}
                </p>
              </div>
              <div className="text-right">
                <p
                  className="text-[#C9A96E]"
                  style={{
                    fontFamily: "'Cormorant Garamond', serif",
                    fontSize: "30px",
                    fontWeight: 300,
                    lineHeight: 1,
                  }}
                >
                  {pkg.price}
                </p>
                <p
                  className="text-white/20 mt-1"
                  style={{
                    fontFamily: "'Montserrat', sans-serif",
                    fontSize: "8px",
                    fontWeight: 300,
                    letterSpacing: "0.1em",
                  }}
                >
                  od
                </p>
              </div>
            </div>

            {/* Divider */}
            <div className="flex items-center gap-2 my-5">
              <div className="flex-1 h-px bg-white/[0.06]" />
              <div className="w-1 h-1 rotate-45 bg-[#C9A96E]/30" />
              <div className="flex-1 h-px bg-white/[0.06]" />
            </div>

            {/* Features */}
            <ul className="space-y-2.5 mb-7 flex-1">
              {pkg.features.map((feature) => (
                <li
                  key={feature}
                  className="flex items-start gap-3"
                >
                  <Check
                    size={11}
                    className="text-[#C9A96E] shrink-0 mt-[3px]"
                    strokeWidth={2}
                  />
                  <span
                    className="text-white/55"
                    style={{
                      fontFamily: "'Montserrat', sans-serif",
                      fontSize: "12px",
                      fontWeight: 300,
                      lineHeight: 1.6,
                    }}
                  >
                    {feature}
                  </span>
                </li>
              ))}
            </ul>

            {/* CTA */}
          </motion.div>
        ))}
      </div>

      {/* Included in all packages */}
      <motion.div
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
        className="mx-auto mb-16 border border-white/[0.06] p-6 max-w-xl"
      >
        <p
          className="text-[#C9A96E] tracking-[0.4em] uppercase text-center mb-4"
          style={{
            fontFamily: "'Montserrat', sans-serif",
            fontSize: "9px",
            fontWeight: 400,
          }}
        >
          Součástí každého balíčku
        </p>
        <div className="grid grid-cols-2 gap-x-6 gap-y-2.5">
          {[
            "Kompletní post-processing",
            "Soukromá online galerie",
            "Soubory připravené k tisku",
            "Bezpečná záloha v cloudu",
            "Souhlas s autorskými právy",
            "Profesionální vedení při focení",
          ].map((item) => (
            <div key={item} className="flex items-center gap-2">
              <div className="w-1 h-1 rotate-45 bg-[#C9A96E]/50 shrink-0" />
              <span
                className="text-white/35"
                style={{
                  fontFamily: "'Montserrat', sans-serif",
                  fontSize: "10px",
                  fontWeight: 300,
                  lineHeight: 1.6,
                }}
              >
                {item}
              </span>
            </div>
          ))}
        </div>
      </motion.div>

      {/* Footer CTA */}
      <motion.div
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
        className="py-16 px-6 text-center border-t border-white/5"
      >
        <div className="flex justify-center mb-6">
          <DiamondLensLogo size={28} />
        </div>
        <h3
          className="text-white mb-3"
          style={{
            fontFamily: "'Cormorant Garamond', serif",
            fontSize: "28px",
            fontWeight: 300,
            lineHeight: 1.2,
          }}
        >
          Dotazy? Rád si{" "}
          <span className="italic">popovídám</span>.
        </h3>
        <p
          className="text-white/30 max-w-[260px] mx-auto mb-8"
          style={{
            fontFamily: "'Montserrat', sans-serif",
            fontSize: "11px",
            fontWeight: 300,
            lineHeight: 1.8,
          }}
        >
          Individuální balíčky jsou k dispozici pro kombinované
          služby a výjezdní focení.
        </p>
        <Link
          to="/"
          state={{ scrollTo: "contact" }}
          className="inline-block px-8 py-3 border border-[#C9A96E]/30 text-[#C9A96E] tracking-[0.3em] uppercase hover:bg-[#C9A96E]/10 hover:border-[#C9A96E]/60 transition-all duration-500"
          style={{
            fontFamily: "'Montserrat', sans-serif",
            fontSize: "10px",
            fontWeight: 400,
          }}
        >
          Napište mi
        </Link>
      </motion.div>
    </div>
  );
}