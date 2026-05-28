import { useState } from "react";
import { Navigation } from "@/components/layout/Navigation";
import { Footer } from "@/components/layout/Footer";
import { Hero } from "@/components/sections/Hero";
import { BrandMarquee } from "@/components/sections/BrandMarquee";
import { HowItWorks } from "@/components/sections/HowItWorks";
import { Engagements } from "@/components/sections/Engagements";
import { About } from "@/components/sections/About";
import { Contact } from "@/components/sections/Contact";

/**
 * v2 Home — composes the new sections in order.
 *
 * Replaces the previous Skills / Testimonials / Services trio with the
 * Loop-first layout: live diagram in hero, How-it-works narrative,
 * Engagements (3 packages), About, Contact.
 */
export default function Home() {
  const [mobileOpen, setMobileOpen] = useState(false);

  const scrollTo = (id: string) => {
    setMobileOpen(false);
    const target = document.getElementById(id) || document.getElementById("hero");
    if (!target) return;
    const top = target.getBoundingClientRect().top + window.scrollY - 56;
    window.scrollTo({ top, behavior: "smooth" });
  };

  return (
    <div id="hero" className="min-h-screen bg-background text-foreground">
      <Navigation
        isMobileMenuOpen={mobileOpen}
        onToggleMobileMenu={() => setMobileOpen((v) => !v)}
        onScrollToSection={scrollTo}
      />
      <main>
        <Hero onScrollToSection={scrollTo} />
        <BrandMarquee />
        <HowItWorks />
        <Engagements />
        <About />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}
