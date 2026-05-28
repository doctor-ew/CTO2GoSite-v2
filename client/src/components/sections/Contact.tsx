import { Button } from "@/components/ui/button";
import { Logo } from "@/components/brand/Logo";

interface ContactProps {
  className?: string;
}

export function Contact({ className = "" }: ContactProps) {
  return (
    <section
      id="contact"
      className={`py-24 md:py-40 bg-foreground text-background relative overflow-hidden ${className}`}
    >
      <div className="max-w-4xl mx-auto px-6 text-center">
        <p className="font-mono text-xs uppercase tracking-[0.18em] text-background/50 mb-6">
          Bring me into your loop
        </p>
        <h2 className="font-display text-5xl md:text-7xl leading-[1.05] mb-8">
          Got an AI roadmap that <span className="italic lime-underline">needs a human</span>?
        </h2>
        <p className="text-background/70 text-lg md:text-xl max-w-2xl mx-auto mb-12 leading-relaxed">
          Send me the messy draft. I'll send back the decision tree, the risks, and a calendar invite.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
          <Button
            size="lg"
            className="bg-primary text-primary-foreground hover:bg-primary/90 px-8 py-6 rounded-md font-medium"
            data-cursor-label="book →"
            onClick={() => window.open("https://cal.com/drewschillinger", "_blank")}
          >
            Book a working session
          </Button>
          <a
            href="mailto:drew@cto2go.co"
            className="font-mono text-sm uppercase tracking-[0.18em] text-background/70 hover:text-primary transition-colors px-4 py-2"
            data-cursor-label="email →"
          >
            drew@cto2go.co ↗
          </a>
        </div>

        <div className="mt-24 opacity-30">
          <Logo variant="wordmark" size="md" className="text-background" />
        </div>
      </div>
    </section>
  );
}
