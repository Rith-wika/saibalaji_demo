import { useRef, type ReactNode } from "react";

/** Wraps a dark section with a soft amber glow that follows the cursor. */
const Spotlight = ({ children, className = "" }: { children: ReactNode; className?: string }) => {
  const ref = useRef<HTMLDivElement>(null);
  const glow = useRef<HTMLDivElement>(null);

  return (
    <div
      ref={ref}
      className={`relative overflow-hidden ${className}`}
      onMouseMove={(e) => {
        if (!ref.current || !glow.current || !window.matchMedia("(hover: hover)").matches) return;
        const r = ref.current.getBoundingClientRect();
        glow.current.style.opacity = "1";
        glow.current.style.background = `radial-gradient(420px circle at ${e.clientX - r.left}px ${e.clientY - r.top}px, hsl(var(--accent) / 0.22), transparent 65%)`;
      }}
      onMouseLeave={() => {
        if (glow.current) glow.current.style.opacity = "0";
      }}
    >
      <div ref={glow} aria-hidden className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-500" />
      <div className="relative">{children}</div>
    </div>
  );
};

export default Spotlight;
