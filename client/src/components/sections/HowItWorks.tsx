import { motion } from "framer-motion";

const STAGES = [
  {
    n: "01",
    title: "AI proposes",
    body: "Agents draft the architecture, the migration path, the hiring plan. They work fast and cheap.",
  },
  {
    n: "02",
    title: "I scrutinize",
    body: "Twenty years of shipping in production tells me which of those drafts are actually load-bearing — and which will explode in six months.",
  },
  {
    n: "03",
    title: "We decide together",
    body: "I sit with your team, talk through the trade-offs, and make calls that fit your runway, your culture, and your customers.",
  },
  {
    n: "04",
    title: "It ships",
    body: "Documented decisions, owned trade-offs, real receipts. No black-box recommendations.",
  },
];

interface HowItWorksProps {
  className?: string;
}

export function HowItWorks({ className = "" }: HowItWorksProps) {
  return (
    <section id="how" className={`py-24 md:py-32 bg-background ${className}`}>
      <div className="max-w-5xl mx-auto px-6">
        <p className="eyebrow mb-4">The loop</p>
        <h2 className="font-display text-4xl md:text-6xl leading-tight mb-16 max-w-3xl">
          AI is fast. <span className="italic">Judgment</span> is slow on purpose.
        </h2>

        <div className="grid gap-px bg-border">
          {STAGES.map((s, i) => (
            <motion.div
              key={s.n}
              className="bg-background grid md:grid-cols-[120px_1fr_2fr] gap-6 md:gap-10 py-10 px-1"
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.6, delay: i * 0.05 }}
            >
              <span className="font-mono text-sm text-muted-foreground tracking-widest">
                {s.n}
              </span>
              <h3 className="font-display italic text-2xl md:text-3xl">{s.title}</h3>
              <p className="text-muted-foreground text-base md:text-lg leading-relaxed max-w-xl">
                {s.body}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
