import { motion } from "framer-motion";

const PACKAGES = [
  {
    label: "Loop · Audit",
    price: "from $12k",
    duration: "2 weeks",
    body: "I review your AI stack, your build pipeline, your hiring plan. You get a written set of decisions ranked by reversibility and risk.",
    bullets: ["Architecture & cost review", "AI tooling fit assessment", "Written decision log", "30-min team debrief"],
  },
  {
    label: "Loop · Embedded",
    price: "from $24k/mo",
    duration: "ongoing",
    body: "I sit in your standups, your roadmap reviews, your hiring loops. Your team builds with agents; I keep the calls human.",
    bullets: ["2 days/week embedded", "Eng leadership coaching", "Vendor & hire interviews", "Quarterly trade-off review"],
  },
  {
    label: "Loop · Portfolio",
    price: "custom",
    duration: "PE / VC",
    body: "Drop me into a portfolio company that's slipping. I diagnose, stabilize, and either run point on the rebuild or hand it to a permanent CTO.",
    bullets: ["Full diagnostic in 10 days", "Interim CTO if needed", "CTO recruiting & handoff", "Board-ready reporting"],
  },
];

interface EngagementsProps {
  className?: string;
}

export function Engagements({ className = "" }: EngagementsProps) {
  return (
    <section id="services" className={`py-24 md:py-32 bg-muted/40 ${className}`}>
      <div className="max-w-6xl mx-auto px-6">
        <p className="eyebrow mb-4">Engagements</p>
        <h2 className="font-display text-4xl md:text-6xl leading-tight mb-16 max-w-3xl">
          Three shapes of help.
        </h2>

        <div className="grid md:grid-cols-3 gap-6">
          {PACKAGES.map((p, i) => (
            <motion.div
              key={p.label}
              className="service-card rounded-lg p-7 flex flex-col"
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.5, delay: i * 0.08 }}
            >
              <div className="flex items-baseline justify-between mb-2">
                <h3 className="font-display italic text-2xl">{p.label}</h3>
                <span className="font-mono text-xs uppercase tracking-wider text-muted-foreground">
                  {p.duration}
                </span>
              </div>
              <p className="font-mono text-sm text-primary mb-5">{p.price}</p>
              <p className="text-muted-foreground leading-relaxed mb-6">{p.body}</p>
              <ul className="mt-auto space-y-2 text-sm">
                {p.bullets.map((b) => (
                  <li key={b} className="flex gap-2">
                    <span className="text-primary">›</span>
                    <span className="text-foreground/80">{b}</span>
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
