import { Logo } from "@/components/brand/Logo";
import { Linkedin } from "lucide-react";

interface FooterProps {
  className?: string;
}

export function Footer({ className = "" }: FooterProps) {
  return (
    <footer className={`bg-background border-t border-border py-12 ${className}`}>
      <div className="max-w-6xl mx-auto px-6 grid md:grid-cols-3 gap-8 items-start">
        <div>
          <Logo variant="wordmark" size="md" static />
          <p className="text-muted-foreground text-sm mt-3 max-w-xs">
            The human in your AI loop. Fractional CTO services for founders, scale-ups, and PE portfolios.
          </p>
        </div>
        <div>
          <p className="eyebrow mb-3">Loop</p>
          <ul className="space-y-2 text-sm">
            <li><a href="#how" className="text-foreground hover:text-primary transition-colors">How it works</a></li>
            <li><a href="#services" className="text-foreground hover:text-primary transition-colors">Engagements</a></li>
            <li><a href="#about" className="text-foreground hover:text-primary transition-colors">About</a></li>
            <li><a href="#contact" className="text-foreground hover:text-primary transition-colors">Book a session</a></li>
          </ul>
        </div>
        <div>
          <p className="eyebrow mb-3">Reach</p>
          <ul className="space-y-2 text-sm">
            <li><a href="mailto:drew@cto2go.co" className="text-foreground hover:text-primary transition-colors">drew@cto2go.co</a></li>
            <li>
              <a
                href="https://www.linkedin.com/in/drewschillinger"
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 text-foreground hover:text-primary transition-colors"
              >
                <Linkedin size={14} /> LinkedIn
              </a>
            </li>
          </ul>
        </div>
      </div>
      <div className="max-w-6xl mx-auto px-6 mt-10 pt-6 border-t border-border flex flex-col md:flex-row md:items-center md:justify-between gap-3 text-xs font-mono uppercase tracking-[0.16em] text-muted-foreground">
        <span>© {new Date().getFullYear()} CTO2Go.co · Drew Schillinger</span>
        <span>agents propose · humans dispose</span>
      </div>
    </footer>
  );
}
