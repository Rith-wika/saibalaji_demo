import { useEffect, useRef, useState } from "react";
import { animate, useInView } from "framer-motion";

/** Counts the leading number of a value like "24+" or "6 Cr. SFT" up when it scrolls into view. The text itself is unchanged. */
const CountUp = ({ value, duration = 1.6 }: { value: string; duration?: number }) => {
  const match = value.match(/^([\d,]+(?:\.\d+)?)(.*)$/);
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: "-40px" });
  const target = match ? parseFloat(match[1].replace(/,/g, "")) : 0;
  const decimals = match && match[1].includes(".") ? match[1].split(".")[1].length : 0;
  const [n, setN] = useState(target); // shows the full value until the animation starts

  useEffect(() => {
    if (!match || !inView) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const controls = animate(0, target, { duration, ease: "easeOut", onUpdate: (v) => setN(v) });
    return () => controls.stop();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [inView]);

  if (!match) return <span ref={ref}>{value}</span>;
  const shown = decimals ? n.toFixed(decimals) : Math.round(n).toLocaleString("en-IN");
  return (
    <span ref={ref}>
      {shown}
      {match[2]}
    </span>
  );
};

export default CountUp;
