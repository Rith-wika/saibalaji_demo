import { motion, useScroll, useSpring } from "framer-motion";

/** Thin amber bar showing how far down the page the visitor has scrolled. */
const ScrollProgress = () => {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 140, damping: 28, restDelta: 0.001 });
  return (
    <motion.div
      aria-hidden
      style={{ scaleX }}
      className="fixed top-0 left-0 right-0 z-[60] h-[3px] origin-left bg-accent"
    />
  );
};

export default ScrollProgress;
