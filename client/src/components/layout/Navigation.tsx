import { Logo } from "@/components/brand/Logo";
import { Linkedin } from "lucide-react";
import { Menu, X } from "lucide-react";
import ThemeToggle from "@/components/ui/ThemeToggle";

interface NavigationProps {
  isMobileMenuOpen: boolean;
  onToggleMobileMenu: () => void;
  onScrollToSection: (sectionId: string) => void;
  className?: string;
}

const NAV_ITEMS = [
  { id: "how", label: "Loop", testId: "nav-loop" },
  { id: "services", label: "Engagements", testId: "nav-engagements" },
  { id: "about", label: "About", testId: "nav-about" },
  { id: "contact", label: "Contact", testId: "nav-contact" },
];

/**
 * v2 Navigation — uses the new <Logo /> wordmark instead of an image asset.
 * Same prop signature as the original so it drops into <Home /> with no changes.
 */
export function Navigation({
  isMobileMenuOpen,
  onToggleMobileMenu,
  onScrollToSection,
  className = "",
}: NavigationProps) {
  return (
    <nav
      className={`fixed top-0 w-full bg-background/85 backdrop-blur-md z-50 border-b border-border ${className}`}
    >
      <div className="max-w-6xl mx-auto px-6 py-3.5">
        <div className="flex items-center justify-between">
          <button
            onClick={() => onScrollToSection("hero")}
            className="flex items-center"
            data-testid="logo-button"
            data-cursor-label="top →"
          >
            <Logo variant="wordmark" size="sm" static />
          </button>

          <div className="hidden md:flex items-center gap-8">
            {NAV_ITEMS.map((item) => (
              <button
                key={item.id}
                onClick={() => onScrollToSection(item.id)}
                className="nav-link text-sm font-mono uppercase tracking-[0.16em] text-muted-foreground"
                data-testid={item.testId}
              >
                {item.label}
              </button>
            ))}
            <a
              href="https://www.linkedin.com/in/drewschillinger"
              target="_blank"
              rel="noreferrer"
              className="text-muted-foreground hover:text-primary transition-colors"
              data-cursor-label="linkedin →"
            >
              <Linkedin size={16} />
            </a>
            <ThemeToggle />
          </div>

          <div className="md:hidden flex items-center gap-2">
            <ThemeToggle />
            <button
              onClick={onToggleMobileMenu}
              className="p-2 text-muted-foreground hover:text-foreground"
              data-testid="mobile-menu-button"
            >
              {isMobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>

        {isMobileMenuOpen && (
          <div className="md:hidden mt-4 pb-2 border-t border-border">
            <div className="flex flex-col gap-1 pt-4">
              {NAV_ITEMS.map((item) => (
                <button
                  key={`m-${item.id}`}
                  onClick={() => onScrollToSection(item.id)}
                  className="text-left py-2 px-3 font-mono text-sm uppercase tracking-[0.14em] text-muted-foreground hover:text-foreground hover:bg-muted rounded"
                >
                  {item.label}
                </button>
              ))}
            </div>
          </div>
        )}
      </div>
    </nav>
  );
}
