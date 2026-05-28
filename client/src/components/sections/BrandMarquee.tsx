import { motion } from "framer-motion";

const BRANDS = [
  "Disney",
  "Adult Swim",
  "NBA",
  "HBO",
  "AI Week · Atlanta",
  "AI Week · Nashville",
  "GitHub Dev Days",
  "Atlanta Tech Network",
];

/**
 * Scrolling marquee of brand credibility — italic Instrument Serif
 * names that establish weight without paragraphs of prose.
 */
export function BrandMarquee({ className = "" }: { className?: string }) {
  return (
    <section className={`py-12 border-y border-border bg-background ${className}`}>
      <div className="max-w-6xl mx-auto px-6 mb-6">
        <p className="eyebrow">Past work · stages · communities</p>
      </div>
      <div className="marquee-mask overflow-hidden">
        <motion.div
          className="flex gap-16 whitespace-nowrap will-change-transform"
          animate={{ x: ["0%", "-50%"] }}
          transition={{ duration: 38, repeat: Infinity, ease: "linear" }}
        >
          {[...BRANDS, ...BRANDS].map((b, i) => (
            <span
              key={`${b}-${i}`}
              className="font-display italic text-3xl md:text-5xl text-foreground/80"
            >
              {b}
              <span className="text-primary not-italic ml-8">·</span>
            </span>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
