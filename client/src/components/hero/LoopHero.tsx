import { useEffect, useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

/**
 * Live "Human in the AI Loop" diagram.
 *
 * - 4 AI agents (Plan → Build → Review → Ship) cycle continuously
 * - A Human Gate below pulses, flashing "reviewing… → approved ✓"
 * - A live monospace feed shows decisions over time
 * - Toggle `humanInLoop=false` and the demo decays:
 *   agents jump randomly, gate goes offline, feed devolves
 *
 * The pitch demonstrates itself.
 */

interface LoopHeroProps {
  /** Default true — the human is in the loop. Pass false (toggleable from parent) to demo what breaks. */
  humanInLoop?: boolean;
  className?: string;
}

const AGENTS = [
  { id: "plan", label: "PLAN" },
  { id: "build", label: "BUILD" },
  { id: "review", label: "REVIEW" },
  { id: "ship", label: "SHIP" },
] as const;

const HUMAN_FEED = [
  "drew: hold — wrong abstraction",
  "drew: ship behind feature flag",
  "drew: revert. talk to support first.",
  "drew: approved — within risk budget",
  "drew: this is a hiring problem, not a code problem",
  "drew: cut scope. ship monday.",
  "drew: pause — costs are climbing",
  "drew: green-light. log the trade-off.",
];

const NO_HUMAN_FEED = [
  "loop.iter(47) no convergence",
  "review: LGTM ✓ (3rd self-approval)",
  "build: refactor → refactor → refactor",
  "plan: re-deriving requirements (12)",
  "ship: deployed, deployed, deployed",
  "review: approved by review-bot-v2",
  "loop.iter(94) cost: $4,210",
  "build: untested edge case ignored",
];

export function LoopHero({ humanInLoop = true, className = "" }: LoopHeroProps) {
  const [activeAgent, setActiveAgent] = useState(0);
  const [feed, setFeed] = useState<string[]>([]);
  const [gateState, setGateState] = useState<"idle" | "reviewing" | "approved">("idle");
  const tickRef = useRef(0);

  // Agent cycling
  useEffect(() => {
    const id = setInterval(() => {
      tickRef.current += 1;
      if (humanInLoop) {
        setActiveAgent((a) => (a + 1) % AGENTS.length);
      } else {
        // Without the human, agents jump erratically
        setActiveAgent(Math.floor(Math.random() * AGENTS.length));
      }
    }, humanInLoop ? 1400 : 600);
    return () => clearInterval(id);
  }, [humanInLoop]);

  // Gate state machine
  useEffect(() => {
    if (!humanInLoop) {
      setGateState("idle");
      return;
    }
    if (activeAgent === 2) {
      // Hit Review — gate kicks in
      setGateState("reviewing");
      const t = setTimeout(() => setGateState("approved"), 800);
      return () => clearTimeout(t);
    } else {
      setGateState("idle");
    }
  }, [activeAgent, humanInLoop]);

  // Feed updates
  useEffect(() => {
    const pool = humanInLoop ? HUMAN_FEED : NO_HUMAN_FEED;
    const id = setInterval(() => {
      setFeed((f) => {
        const next = pool[Math.floor(Math.random() * pool.length)];
        return [next, ...f].slice(0, 5);
      });
    }, humanInLoop ? 2200 : 900);
    return () => clearInterval(id);
  }, [humanInLoop]);

  return (
    <div className={`relative w-full ${className}`}>
      {/* Status row */}
      <div className="flex items-center justify-between mb-6 font-mono text-xs uppercase tracking-[0.18em] text-muted-foreground">
        <span className="flex items-center gap-2">
          <motion.span
            className={`inline-block w-2 h-2 rounded-full ${humanInLoop ? "bg-primary" : "bg-destructive"}`}
            animate={{ opacity: [0.3, 1, 0.3] }}
            transition={{ duration: 1.4, repeat: Infinity }}
          />
          {humanInLoop ? "loop active · human attached" : "loop active · human detached"}
        </span>
        <span>iter.{String(tickRef.current).padStart(3, "0")}</span>
      </div>

      {/* Agent rail */}
      <div className="relative bg-card border border-border rounded-lg p-6 md:p-8">
        <div className="grid grid-cols-4 gap-3 md:gap-6 relative">
          {/* Connecting line */}
          <div className="absolute top-1/2 left-0 right-0 h-px bg-border -translate-y-1/2" />
          {/* Particle traveling the rail */}
          {humanInLoop && (
            <motion.div
              className="absolute top-1/2 -translate-y-1/2 w-1.5 h-1.5 rounded-full bg-primary"
              style={{ boxShadow: "0 0 12px hsl(75 85% 63%)" }}
              animate={{ left: ["0%", "100%"] }}
              transition={{ duration: 5.6, repeat: Infinity, ease: "linear" }}
            />
          )}
          {AGENTS.map((agent, i) => {
            const active = i === activeAgent;
            return (
              <div key={agent.id} className="relative flex flex-col items-center gap-2">
                <motion.div
                  className={`w-12 h-12 md:w-14 md:h-14 rounded-full flex items-center justify-center font-mono text-[0.6rem] md:text-xs uppercase tracking-wider border-2 relative z-10 ${
                    active
                      ? "bg-primary border-primary text-primary-foreground"
                      : "bg-card border-border text-muted-foreground"
                  }`}
                  animate={
                    active
                      ? { scale: [1, 1.12, 1], boxShadow: ["0 0 0 0 hsl(75 85% 63% / 0.5)", "0 0 0 14px hsl(75 85% 63% / 0)", "0 0 0 0 hsl(75 85% 63% / 0)"] }
                      : { scale: 1 }
                  }
                  transition={{ duration: 1.2, repeat: active ? Infinity : 0 }}
                >
                  AI
                </motion.div>
                <span className={`font-mono text-[0.65rem] uppercase tracking-[0.15em] ${active ? "text-foreground" : "text-muted-foreground"}`}>
                  {agent.label}
                </span>
              </div>
            );
          })}
        </div>

        {/* Vertical connector to gate */}
        <div className="flex justify-center my-4">
          <motion.div
            className="w-px h-10 bg-gradient-to-b from-border to-primary"
            animate={{ opacity: humanInLoop ? [0.3, 1, 0.3] : 0.15 }}
            transition={{ duration: 1.4, repeat: Infinity }}
          />
        </div>

        {/* Human Gate */}
        <div className="flex justify-center">
          <motion.div
            className={`relative px-5 py-3 rounded-md border-2 font-mono text-xs uppercase tracking-[0.18em] flex items-center gap-3 ${
              !humanInLoop
                ? "border-destructive/40 text-destructive/70 bg-destructive/5"
                : gateState === "reviewing"
                ? "border-primary text-foreground bg-primary/10"
                : gateState === "approved"
                ? "border-primary text-foreground bg-primary/20"
                : "border-border text-muted-foreground bg-card"
            }`}
            animate={
              humanInLoop
                ? { scale: gateState === "reviewing" ? [1, 1.04, 1] : 1 }
                : { x: [0, -2, 2, 0] }
            }
            transition={
              humanInLoop
                ? { duration: 0.8, repeat: gateState === "reviewing" ? Infinity : 0 }
                : { duration: 0.3, repeat: Infinity, repeatDelay: 2 }
            }
          >
            <span className="relative flex items-center justify-center w-4 h-4">
              <span className={`absolute inset-0 rounded-full ${humanInLoop ? "bg-primary" : "bg-destructive"} opacity-30`} />
              <span className={`w-2 h-2 rounded-full ${humanInLoop ? "bg-primary" : "bg-destructive"}`} />
            </span>
            <span>
              {!humanInLoop ? "human gate offline" : gateState === "reviewing" ? "human reviewing…" : gateState === "approved" ? "human approved ✓" : "human gate idle"}
            </span>
          </motion.div>
        </div>
      </div>

      {/* Live feed */}
      <div className="mt-6 bg-foreground text-background rounded-lg p-5 font-mono text-xs leading-relaxed min-h-[160px]">
        <div className="flex items-center gap-2 mb-3 text-background/50">
          <span className="w-2 h-2 rounded-full bg-primary" />
          <span className="uppercase tracking-[0.18em]">decision feed</span>
          <span className="ml-auto">/live</span>
        </div>
        <AnimatePresence mode="popLayout">
          {feed.map((line, i) => (
            <motion.div
              key={`${line}-${i}-${tickRef.current}`}
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1 - i * 0.18, y: 0 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.3 }}
              className={!humanInLoop ? "text-destructive/80" : ""}
            >
              <span className="text-background/40">›</span> {line}
            </motion.div>
          ))}
        </AnimatePresence>
      </div>
    </div>
  );
}

export default LoopHero;
