import { useEffect, useRef, useState } from "react";

/**
 * Custom cursor — replaces the previous react-animated-cursor implementation.
 *
 * - Small ink dot that **stretches and rotates with velocity**
 *   (faster movement = more elongation along the travel axis)
 * - Lazy-following outer ring with mix-blend-mode: difference for visibility
 *   on light AND dark backgrounds
 * - On links/buttons: dot disappears, ring expands and fills with lime
 *
 * Disabled on touch devices and when prefers-reduced-motion is set.
 */
export function CustomCursor() {
  const dotRef = useRef<HTMLDivElement>(null);
  const ringRef = useRef<HTMLDivElement>(null);
  const labelRef = useRef<HTMLDivElement>(null);
  const [enabled, setEnabled] = useState(false);

  useEffect(() => {
    if (typeof window === "undefined") return;

    const isFinePointer = window.matchMedia("(pointer: fine)").matches;
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!isFinePointer || reducedMotion) return;

    setEnabled(true);

    const dot = dotRef.current!;
    const ring = ringRef.current!;
    const label = labelRef.current!;

    let mx = window.innerWidth / 2;
    let my = window.innerHeight / 2;
    let dx = mx;
    let dy = my;
    let rx = mx;
    let ry = my;
    let lastX = mx;
    let lastY = my;
    let velocity = 0;
    let angle = 0;
    let hovering = false;
    let raf = 0;

    const move = (e: MouseEvent) => {
      mx = e.clientX;
      my = e.clientY;
      const vx = mx - lastX;
      const vy = my - lastY;
      velocity = Math.min(Math.sqrt(vx * vx + vy * vy), 60);
      if (velocity > 2) angle = (Math.atan2(vy, vx) * 180) / Math.PI;
      lastX = mx;
      lastY = my;
    };

    const tick = () => {
      // dot follows immediately with slight lag
      dx += (mx - dx) * 0.55;
      dy += (my - dy) * 0.55;
      // ring lags more
      rx += (mx - rx) * 0.18;
      ry += (my - ry) * 0.18;

      const stretch = 1 + velocity * 0.025;
      const squish = 1 / Math.max(stretch * 0.7, 0.6);

      dot.style.transform = `translate3d(${dx}px, ${dy}px, 0) translate(-50%, -50%) rotate(${angle}deg) scale(${stretch}, ${squish})`;
      ring.style.transform = `translate3d(${rx}px, ${ry}px, 0) translate(-50%, -50%) scale(${hovering ? 2.1 : 1})`;
      label.style.transform = `translate3d(${rx}px, ${ry + 36}px, 0) translate(-50%, 0)`;

      raf = requestAnimationFrame(tick);
    };

    raf = requestAnimationFrame(tick);
    window.addEventListener("mousemove", move);

    // Hover state on interactive elements
    const interactiveSelector = 'a, button, [role="button"], input, textarea, select, label[for], .cursor-pointer';
    const onOver = (e: MouseEvent) => {
      const target = (e.target as HTMLElement)?.closest(interactiveSelector);
      if (target) {
        hovering = true;
        ring.dataset.hover = "true";
        const labelText = target.getAttribute("data-cursor-label");
        if (labelText) {
          label.textContent = labelText;
          label.style.opacity = "1";
        }
      }
    };
    const onOut = () => {
      hovering = false;
      ring.dataset.hover = "false";
      label.style.opacity = "0";
    };
    document.addEventListener("mouseover", onOver);
    document.addEventListener("mouseout", onOut);

    const onLeave = () => {
      dot.style.opacity = "0";
      ring.style.opacity = "0";
    };
    const onEnter = () => {
      dot.style.opacity = "1";
      ring.style.opacity = "1";
    };
    document.addEventListener("mouseleave", onLeave);
    document.addEventListener("mouseenter", onEnter);

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("mousemove", move);
      document.removeEventListener("mouseover", onOver);
      document.removeEventListener("mouseout", onOut);
      document.removeEventListener("mouseleave", onLeave);
      document.removeEventListener("mouseenter", onEnter);
    };
  }, []);

  if (!enabled) return null;

  return (
    <>
      <style>{`
        html, body, a, button { cursor: none !important; }
        .__cc-dot, .__cc-ring, .__cc-label {
          position: fixed; top: 0; left: 0; pointer-events: none; z-index: 9999;
          will-change: transform;
        }
        .__cc-dot {
          width: 8px; height: 8px; border-radius: 9999px;
          background: hsl(40 8% 7%);
          mix-blend-mode: difference;
          transition: opacity 0.2s;
        }
        .dark .__cc-dot { background: hsl(50 20% 95%); }
        .__cc-ring {
          width: 32px; height: 32px; border-radius: 9999px;
          border: 1.5px solid hsl(40 8% 7% / 0.8);
          mix-blend-mode: difference;
          transition: background-color 0.2s, border-color 0.2s, opacity 0.2s, scale 0.2s;
        }
        .dark .__cc-ring { border-color: hsl(50 20% 95% / 0.8); }
        .__cc-ring[data-hover="true"] {
          background: hsl(75 85% 63% / 0.15);
          border-color: hsl(75 85% 63%);
          mix-blend-mode: normal;
        }
        .__cc-label {
          font-family: 'JetBrains Mono', Menlo, monospace;
          font-size: 0.7rem;
          letter-spacing: 0.1em;
          text-transform: uppercase;
          color: hsl(40 8% 7%);
          background: hsl(75 85% 63%);
          padding: 4px 8px;
          border-radius: 4px;
          opacity: 0;
          transition: opacity 0.2s;
        }
      `}</style>
      <div ref={dotRef} className="__cc-dot" />
      <div ref={ringRef} className="__cc-ring" data-hover="false" />
      <div ref={labelRef} className="__cc-label" />
    </>
  );
}

export default CustomCursor;
