import { motion } from "framer-motion";

interface LogoProps {
  /** loop = wordmark with dotted orbit and human-node accent (default)
   *  monogram = compact "C2G" mark
   *  wordmark = type-only, no orbit */
  variant?: "loop" | "monogram" | "wordmark";
  size?: "sm" | "md" | "lg" | "hero";
  className?: string;
  /** Disable entrance animation (e.g. for nav usage) */
  static?: boolean;
}

const sizeMap = {
  sm: "text-2xl",
  md: "text-4xl",
  lg: "text-6xl md:text-7xl",
  hero: "text-[clamp(96px,22vw,320px)]",
} as const;

/**
 * CTO2Go brand mark.
 * - "cto" set in italic Instrument Serif
 * - "2" centered inside a slowly-rotating dotted orbit (the loop)
 * - "go" closes the wordmark, paired with a tiny ".co" tag in mono
 * - A lime "human" node sits off-axis on the orbit — that's you in the loop
 */
export function Logo({
  variant = "loop",
  size = "md",
  className = "",
  static: isStatic = false,
}: LogoProps) {
  const textSize = sizeMap[size];

  if (variant === "monogram") {
    return (
      <div className={`inline-flex items-center gap-2 ${className}`}>
        <div className="relative inline-flex items-center justify-center">
          <span
            className="orbit-ring animate-orbit absolute inset-0"
            aria-hidden
          />
          <span className="font-display italic text-foreground px-3 py-1 relative z-10">
            C<span className="text-primary not-italic font-mono text-[0.85em]">2</span>G
          </span>
        </div>
      </div>
    );
  }

  if (variant === "wordmark") {
    return (
      <span
        className={`font-display italic leading-none text-foreground ${textSize} ${className}`}
      >
        cto2go<span className="font-mono not-italic text-[0.4em] align-super text-muted-foreground ml-1">.co</span>
      </span>
    );
  }

  // Default — "loop" variant with orbital "2"
  const Wrapper: any = isStatic ? "div" : motion.div;
  const wrapperProps = isStatic
    ? {}
    : {
        initial: { opacity: 0, y: 12 },
        animate: { opacity: 1, y: 0 },
        transition: { duration: 0.8, ease: [0.22, 1, 0.36, 1] },
      };

  return (
    <Wrapper
      className={`inline-flex items-baseline leading-none font-display italic text-foreground ${textSize} ${className}`}
      {...wrapperProps}
    >
      <span className="relative z-10">cto</span>

      {/* Orbital "2" — the loop */}
      <span
        className="relative inline-flex items-center justify-center mx-[0.05em]"
        style={{ width: "1em", height: "1em" }}
      >
        {/* Outer dotted orbit */}
        <span
          className="absolute inset-0 orbit-ring animate-orbit"
          aria-hidden
        />
        {/* Inner counter-rotating ring (subtle) */}
        <span
          className="absolute orbit-ring animate-orbit-reverse"
          style={{ inset: "12%", opacity: 0.18 }}
          aria-hidden
        />
        {/* Lime human node — off-axis */}
        <motion.span
          className="absolute rounded-full bg-primary"
          style={{
            width: "0.14em",
            height: "0.14em",
            top: "8%",
            right: "16%",
            boxShadow: "0 0 0 0.04em hsl(75 85% 63% / 0.35)",
          }}
          animate={{ scale: [1, 1.35, 1] }}
          transition={{ duration: 2.4, repeat: Infinity, ease: "easeInOut" }}
          aria-hidden
        />
        {/* The "2" */}
        <span className="relative z-10 not-italic font-display">2</span>
      </span>

      <span className="relative z-10">go</span>
      <span className="font-mono not-italic text-[0.22em] align-super text-muted-foreground ml-[0.15em] tracking-wider">
        .co
      </span>
    </Wrapper>
  );
}

export default Logo;
