import { motion } from "framer-motion";
import { useAnimateOnce } from "@/components/motion/Reveal";

/** Decorative circuit line that draws itself as it scrolls into view, with a node at each bend. */
const CircuitDivider = ({ className = "" }: { className?: string }) => {
  const once = useAnimateOnce();
  return (
  <div aria-hidden className={`w-full overflow-hidden ${className}`}>
    <svg viewBox="0 0 1200 40" preserveAspectRatio="none" className="block w-full h-8 md:h-10">
      <motion.path
        d="M0 20 H380 L410 6 H790 L820 20 H1200"
        fill="none"
        stroke="hsl(var(--accent))"
        strokeWidth="2"
        strokeLinecap="round"
        vectorEffect="non-scaling-stroke"
        initial={{ pathLength: 0, opacity: 0.2 }}
        whileInView={{ pathLength: 1, opacity: 1 }}
        viewport={{ once, margin: "-40px" }}
        transition={{ duration: 1.6, ease: "easeInOut" }}
      />
      {[380, 410, 790, 820].map((x, i) => (
        <motion.circle
          key={x}
          cx={x}
          cy={i % 2 === 0 ? (i === 0 ? 20 : 6) : i === 1 ? 6 : 20}
          r="3.5"
          fill="hsl(var(--accent))"
          initial={{ scale: 0, opacity: 0 }}
          whileInView={{ scale: 1, opacity: 1 }}
          viewport={{ once }}
          transition={{ delay: 0.5 + i * 0.3, duration: 0.3 }}
        />
      ))}
    </svg>
  </div>
  );
};

export default CircuitDivider;
