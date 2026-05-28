import { Logo } from "@/components/brand/Logo";
import { LoopHero } from "@/components/hero/LoopHero";
import { Button } from "@/components/ui/button";
import { motion } from "framer-motion";
import { useState } from "react";
import { Linkedin, ArrowDown } from "lucide-react";

interface HeroProps {
  onScrollToSection: (sectionId: string) => void;
  className?: string;
}

const fadeUp = {
  initial: { opacity: 0, y: 24 },
  animate: { opacity: 1, y: 0 },
};

/**
 * v2 Hero — giant logo + tagline + live "Human in the AI Loop" diagram.
 * Includes the in-hero "Remove the human" toggle: clicking it inverts
 * `humanInLoop`, the loop diagram decays, and the pitch demonstrates itself.
 */
export function Hero({ onScrollToSection, className = "" }: HeroProps) {
  const [humanInLoop, setHumanInLoop] = useState(true);

  return (
    <section
      className={`hero-gradient min-h-screen flex flex-col items-center justify-center relative overflow-hidden pt-24 pb-16 ${className}`}
    >
      <div className="relative z-10 w-full max-w-6xl mx-auto px-6 grid md:grid-cols-[1.2fr_1fr] gap-12 items-center">
        {/* Left: brand + headline */}
        <div>
          <motion.div
            className="eyebrow mb-6"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.2 }}
          >
            Drew Schillinger · MBA, Mgmt of Tech · Georgia Tech
          </motion.div>

          <Logo variant="loop" size="hero" className="block mb-8" />

          <motion.h1
            className="text-2xl md:text-4xl font-display leading-[1.15] text-foreground max-w-xl"
            {...fadeUp}
            transition={{ duration: 0.7, delay: 0.4, ease: [0.22, 1, 0.36, 1] }}
          >
            The <span className="lime-underline">human</span> in your AI loop.
            <span className="block text-muted-foreground italic">
              Fractional CTO. Agents propose. I dispose.
            </span>
          </motion.h1>

          <motion.div
            className="mt-10 flex flex-wrap gap-3 items-center"
            {...fadeUp}
            transition={{ duration: 0.7, delay: 0.6 }}
          >
            <Button
              size="lg"
              className="bg-foreground text-background hover:bg-foreground/90 px-7 py-6 rounded-md font-medium"
              onClick={() => onScrollToSection("contact")}
              data-testid="cta-book-call"
              data-cursor-label="book →"
            >
              Book a working session
            </Button>
            <Button
              variant="outline"
              size="lg"
              className="border-foreground/20 hover:border-foreground hover:bg-transparent px-7 py-6 rounded-md font-medium"
              onClick={() => onScrollToSection("how")}
              data-testid="cta-loop"
              data-cursor-label="scroll →"
            >
              See how the loop works
              <ArrowDown size={16} className="ml-2" />
            </Button>
            <a
              href="https://www.linkedin.com/in/drewschillinger"
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground transition-colors px-3 py-2"
              data-testid="link-linkedin"
              data-cursor-label="linkedin →"
            >
              <Linkedin size={16} /> LinkedIn
            </a>
          </motion.div>
        </div>

        {/* Right: live loop diagram */}
        <motion.div
          initial={{ opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.5, ease: [0.22, 1, 0.36, 1] }}
        >
          <LoopHero humanInLoop={humanInLoop} />
          <button
            onClick={() => setHumanInLoop((v) => !v)}
            className="mt-4 text-xs font-mono uppercase tracking-[0.18em] text-muted-foreground hover:text-foreground transition-colors"
            data-cursor-label={humanInLoop ? "demo →" : "restore →"}
          >
            {humanInLoop ? "› what happens if you remove the human?" : "› put the human back in the loop"}
          </button>
        </motion.div>
      </div>
    </section>
  );
}
