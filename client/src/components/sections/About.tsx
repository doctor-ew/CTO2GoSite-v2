import { motion } from "framer-motion";
import { Linkedin } from "lucide-react";

const CREDS = [
  { label: "Past work", value: "Disney · Adult Swim · NBA · HBO" },
  { label: "Education", value: "MBA, Mgmt of Tech — Georgia Tech" },
  { label: "Speaking", value: "AI Week (ATL & Nashville) · GitHub Dev Days" },
  { label: "Community", value: "Founder, Atlanta Tech Community Network" },
  { label: "Stage fit", value: "Seed → Series C, plus PE portfolios" },
  { label: "Loop philosophy", value: "Agents propose. Humans dispose." },
];

interface AboutProps {
  className?: string;
}

export function About({ className = "" }: AboutProps) {
  return (
    <section id="about" className={`py-24 md:py-32 bg-background ${className}`}>
      <div className="max-w-6xl mx-auto px-6 grid md:grid-cols-[1fr_1.4fr] gap-12">
        <div>
          <p className="eyebrow mb-4">About</p>
          <h2 className="font-display text-4xl md:text-5xl leading-tight mb-6">
            <span className="italic">Drew Schillinger</span> — the human in your AI loop.
          </h2>
          <p className="text-muted-foreground leading-relaxed mb-6">
            Twenty years building production systems at Disney, Adult Swim, NBA, and HBO. Now I help founders and PE-backed companies use AI without losing the plot.
          </p>
          <a
            href="https://www.linkedin.com/in/drewschillinger"
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 text-sm font-mono uppercase tracking-[0.18em] text-foreground hover:text-primary transition-colors"
            data-cursor-label="linkedin →"
          >
            <Linkedin size={14} /> Full background on LinkedIn ↗
          </a>
        </div>

        <div className="grid sm:grid-cols-2 gap-px bg-border">
          {CREDS.map((c, i) => (
            <motion.div
              key={c.label}
              className="bg-background p-6"
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.45, delay: i * 0.05 }}
            >
              <p className="eyebrow mb-2">{c.label}</p>
              <p className="font-display text-lg italic leading-snug">{c.value}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
