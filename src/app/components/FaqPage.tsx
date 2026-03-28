import { useEffect, useState } from "react";
import { Link } from "react-router";
import { motion, AnimatePresence } from "motion/react";
import { ArrowLeft, ChevronDown } from "lucide-react";
import { DiamondLensLogo } from "./DiamondLensLogo";

const faqCategories = [
  {
    label: "Booking & Availability",
    questions: [
      {
        q: "How far in advance should I book?",
        a: "For weddings, 6 to 12 months out is ideal. Portrait sessions typically need 2 to 4 months of lead time. Peak season runs May through October and fills up fast, so reaching out early gives you the best shot at your preferred date.",
      },
      {
        q: "How do I reserve my date?",
        a: "After we talk through the details and you pick your package, we send over a contract and an invoice for a 30% retainer. Your date is locked in once both are complete. The rest is due 14 days before the session.",
      },
      {
        q: "Do you travel for destination shoots?",
        a: "Yes. Travel within 50 miles of Pittsburgh is included. Beyond that, we charge a flat travel fee based on distance. For destination weddings, we put together a custom quote covering travel, lodging, and a buffer day on each side.",
      },
      {
        q: "What is your cancellation policy?",
        a: "The retainer is non-refundable, but it can be applied to a rescheduled date within 12 months. Cancellations within 30 days of the session are subject to the full fee. If something comes up, we will do our best to work with you.",
      },
    ],
  },
  {
    label: "Sessions & Coverage",
    questions: [
      {
        q: "What should I wear to my session?",
        a: "We send a style guide after booking. Short version: solid colors and classic cuts photograph best. Skip logos and busy patterns. For couples and families, coordinating (not matching) outfits in neutrals, earth tones, or jewel tones tend to look great.",
      },
      {
        q: "How long does a typical session last?",
        a: "Portrait and engagement sessions run about 60 to 90 minutes, enough time for multiple setups and locations. Maternity sessions are around 45 to 60 minutes. Wedding coverage depends on the package, anywhere from 8 hours to a full day.",
      },
      {
        q: "Can I bring props or pets?",
        a: "Absolutely. Pets, heirlooms, sentimental locations, all welcome. Just give us a heads-up beforehand so we can plan the session flow around it.",
      },
      {
        q: "What happens if it rains on the day of my session?",
        a: "We keep an eye on the forecast and reach out 48 hours ahead if weather looks rough. We can reschedule at no charge, move to a covered backup location, or shoot through it. Overcast and rainy light actually produces some of our strongest work.",
      },
    ],
  },
  {
    label: "Photos & Delivery",
    questions: [
      {
        q: "How many photos will I receive?",
        a: "Portrait and engagement sessions deliver around 12 to 40 edited images. Weddings range from 200 to 480+ depending on the package and length of coverage. Every image is individually edited before delivery.",
      },
      {
        q: "How long until I receive my images?",
        a: "Portrait and engagement galleries go out within 10 to 14 business days. Wedding galleries take 6 to 8 weeks. We send a handful of sneak peeks within 48 hours of the event.",
      },
      {
        q: "Do I get the raw, unedited files?",
        a: "No. RAW files are unfinished and do not represent the quality of our final product. Every image we deliver is color-graded and retouched to our signature look. You receive high-resolution, print-ready files.",
      },
      {
        q: "Do I get full print rights?",
        a: "Yes. Every package includes a personal print release. Print them, post them, share them however you like. We just ask for a tag when you post on social media.",
      },
    ],
  },
  {
    label: "Pricing & Packages",
    questions: [
      {
        q: "What are your starting prices?",
        a: "Weddings start at $2,400 (Essential), $3,100 (Signature), and $3,700 (Premiere). Engagement sessions start at $350, $650, or $1,100 depending on coverage. Maternity sessions begin at $250, $450, or $750. Event coverage starts at $800, $1,500, or $2,800. Full package details are on the Pricing page.",
      },
      {
        q: "Are your prices negotiable?",
        a: "Our pricing reflects the time, skill, and care behind every session. We do not discount packages, but we are glad to build a custom package around your needs and budget. Get in touch and we will figure it out.",
      },
      {
        q: "Do you offer payment plans?",
        a: "Yes. For weddings and larger packages, we offer plans that split the cost into 2 to 4 installments before your date. No interest, no fees. A 30% retainer is due at booking to hold your date.",
      },
      {
        q: "What's included in every package?",
        a: "Every package includes pre-session planning, professional editing, a private online gallery with downloads, and a full personal print release. Wedding Signature and Premiere packages also include a complimentary engagement session. Higher tiers add extended coverage hours, additional edited images, and premium album options.",
      },
      {
        q: "Do you offer mini sessions?",
        a: "A few times a year, usually spring and fall. They run about 20 to 30 minutes at a curated location with a smaller gallery. Follow us on social media or join our mailing list for booking announcements.",
      },
    ],
  },
];

function AccordionItem({
  question,
  answer,
  isOpen,
  onToggle,
  index,
}: {
  question: string;
  answer: string;
  isOpen: boolean;
  onToggle: () => void;
  index: number;
}) {
  return (
    <motion.div
      className="border-b border-white/[0.06] last:border-b-0"
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-40px" }}
      transition={{ duration: 0.5, delay: index * 0.05 }}
    >
      <button
        onClick={onToggle}
        className="w-full flex items-center justify-between gap-4 py-5 sm:py-6 text-left group"
      >
        <span
          className="text-white/80 group-hover:text-white transition-colors duration-300"
          style={{
            fontFamily: "'Cormorant Garamond', serif",
            fontSize: "clamp(16px, 2.2vw, 20px)",
            fontWeight: 400,
            lineHeight: 1.4,
          }}
        >
          {question}
        </span>
        <motion.div
          className="shrink-0 w-7 h-7 sm:w-8 sm:h-8 border border-[#C9A96E]/20 flex items-center justify-center group-hover:border-[#C9A96E]/40 transition-colors duration-300"
          animate={{ rotate: isOpen ? 180 : 0 }}
          transition={{ duration: 0.35, ease: [0.76, 0, 0.24, 1] }}
        >
          <ChevronDown size={14} className="text-[#C9A96E]/60" strokeWidth={1.5} />
        </motion.div>
      </button>
      <AnimatePresence initial={false}>
        {isOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.35, ease: [0.76, 0, 0.24, 1] }}
            className="overflow-hidden"
          >
            <p
              className="text-white/45 pb-5 sm:pb-7 pr-10 sm:pr-16"
              style={{
                fontFamily: "'Montserrat', sans-serif",
                fontSize: "13px",
                fontWeight: 300,
                lineHeight: 1.9,
              }}
            >
              {answer}
            </p>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}

function FaqCategory({
  category,
  categoryIndex,
}: {
  category: (typeof faqCategories)[0];
  categoryIndex: number;
}) {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  return (
    <motion.div
      className="mb-12 sm:mb-16 lg:mb-20"
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.6, delay: categoryIndex * 0.1 }}
    >
      {/* Category label */}
      <div className="flex items-center gap-4 mb-6 sm:mb-8">
        <div className="w-8 h-px bg-[#C9A96E]/30" />
        <span
          className="text-[#C9A96E] tracking-[0.35em] uppercase"
          style={{
            fontFamily: "'Montserrat', sans-serif",
            fontSize: "9px",
            fontWeight: 500,
          }}
        >
          {category.label}
        </span>
        <div className="flex-1 h-px bg-white/[0.04]" />
      </div>

      {/* Questions */}
      <div className="relative border border-white/[0.06] p-4 sm:p-6 lg:p-10 group hover:border-[#C9A96E]/10 transition-colors duration-500">
        {/* Corner accents */}
        <div className="absolute top-0 left-0 w-5 h-5 lg:w-7 lg:h-7 border-t border-l border-[#C9A96E]/15 group-hover:border-[#C9A96E]/35 transition-colors duration-500" />
        <div className="absolute top-0 right-0 w-5 h-5 lg:w-7 lg:h-7 border-t border-r border-[#C9A96E]/15 group-hover:border-[#C9A96E]/35 transition-colors duration-500" />
        <div className="absolute bottom-0 left-0 w-5 h-5 lg:w-7 lg:h-7 border-b border-l border-[#C9A96E]/15 group-hover:border-[#C9A96E]/35 transition-colors duration-500" />
        <div className="absolute bottom-0 right-0 w-5 h-5 lg:w-7 lg:h-7 border-b border-r border-[#C9A96E]/15 group-hover:border-[#C9A96E]/35 transition-colors duration-500" />

        {category.questions.map((item, i) => (
          <AccordionItem
            key={i}
            question={item.q}
            answer={item.a}
            isOpen={openIndex === i}
            onToggle={() => setOpenIndex(openIndex === i ? null : i)}
            index={i}
          />
        ))}
      </div>
    </motion.div>
  );
}

export function FaqPage() {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="min-h-screen bg-[#0A0A0A]">
      {/* Ambient glow */}
      <div className="fixed inset-0 pointer-events-none z-0">
        <div
          className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[600px] lg:w-[1200px] lg:h-[800px]"
          style={{
            background:
              "radial-gradient(ellipse, rgba(201,169,110,0.03) 0%, transparent 70%)",
          }}
        />
      </div>

      {/* Content */}
      <div className="relative z-10 px-4 sm:px-6 lg:px-20 pt-28 sm:pt-32 lg:pt-40 pb-16 sm:pb-24 lg:pb-32">
        <div className="max-w-3xl mx-auto">
          {/* Back link */}
          <motion.div
            initial={{ opacity: 0, x: -12 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5 }}
          >
            <Link
              to="/"
              className="inline-flex items-center gap-2.5 text-white/40 hover:text-[#C9A96E] transition-colors duration-300 mb-12 sm:mb-16"
              style={{
                fontFamily: "'Montserrat', sans-serif",
                fontSize: "10px",
                fontWeight: 400,
                letterSpacing: "0.2em",
                textTransform: "uppercase",
              }}
            >
              <ArrowLeft size={14} strokeWidth={1.5} />
              Back to Home
            </Link>
          </motion.div>

          {/* Page heading */}
          <motion.div
            className="text-center mb-14 sm:mb-20"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.1 }}
          >
            <div className="flex items-center justify-center gap-3 mb-5">
              <div className="w-10 h-px bg-[#C9A96E]/25" />
              <DiamondLensLogo size={20} />
              <div className="w-10 h-px bg-[#C9A96E]/25" />
            </div>
            <p
              className="text-[#C9A96E] tracking-[0.4em] uppercase mb-4"
              style={{
                fontFamily: "'Montserrat', sans-serif",
                fontSize: "10px",
                fontWeight: 400,
              }}
            >
              Common Questions
            </p>
            <h1
              className="text-white mb-5"
              style={{
                fontFamily: "'Cormorant Garamond', serif",
                fontSize: "clamp(32px, 5vw, 56px)",
                fontWeight: 300,
                lineHeight: 1.1,
              }}
            >
              Frequently <span className="italic text-[#C9A96E]">Asked</span>
            </h1>
            <p
              className="text-white/40 max-w-md mx-auto"
              style={{
                fontFamily: "'Montserrat', sans-serif",
                fontSize: "13px",
                fontWeight: 300,
                lineHeight: 1.9,
              }}
            >
              Everything you need to know before booking. If your question isn't
              listed here, just reach out.
            </p>
          </motion.div>

          {/* FAQ Categories */}
          {faqCategories.map((category, i) => (
            <FaqCategory key={category.label} category={category} categoryIndex={i} />
          ))}

          {/* Bottom CTA */}
          <motion.div
            className="text-center mt-16 sm:mt-20"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <div className="w-12 h-px bg-[#C9A96E]/20 mx-auto mb-8" />
            <p
              className="text-white/50 mb-6"
              style={{
                fontFamily: "'Cormorant Garamond', serif",
                fontSize: "clamp(18px, 2.5vw, 24px)",
                fontWeight: 300,
                fontStyle: "italic",
                lineHeight: 1.5,
              }}
            >
              Still have questions?
            </p>
            <Link
              to="/"
              onClick={() => {
                setTimeout(() => {
                  const el = document.getElementById("contact");
                  if (el) el.scrollIntoView({ behavior: "smooth" });
                }, 400);
              }}
              className="inline-flex items-center gap-2 text-[#C9A96E] border border-[#C9A96E]/30 px-6 py-3 tracking-[0.3em] uppercase hover:bg-[#C9A96E]/10 hover:border-[#C9A96E]/60 transition-all duration-500"
              style={{
                fontFamily: "'Montserrat', sans-serif",
                fontSize: "10px",
                fontWeight: 400,
              }}
            >
              Get in Touch
            </Link>
          </motion.div>
        </div>
      </div>
    </div>
  );
}