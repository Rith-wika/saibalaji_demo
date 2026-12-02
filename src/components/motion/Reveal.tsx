import { motion, type Variants } from "framer-motion";
import { createContext, useContext, type ReactNode } from "react";

/** When false (set by a provider), scroll animations replay every time they re-enter the viewport. */
export const AnimateOnceContext = createContext(true);
export const useAnimateOnce = () => useContext(AnimateOnceContext);

type Dir = "up" | "down" | "left" | "right" | "none";

const offset = (dir: Dir, d: number) =>
  dir === "up" ? { y: d } : dir === "down" ? { y: -d } : dir === "left" ? { x: d } : dir === "right" ? { x: -d } : {};

/** Fades and slides content in once as it scrolls into view. */
export const Reveal = ({
  children,
  dir = "up",
  delay = 0,
  distance = 32,
  className,
}: {
  children: ReactNode;
  dir?: Dir;
  delay?: number;
  distance?: number;
  className?: string;
}) => {
  const once = useAnimateOnce();
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, ...offset(dir, distance) }}
      whileInView={{ opacity: 1, x: 0, y: 0 }}
      viewport={{ once, margin: "-60px" }}
      transition={{ duration: 0.7, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  );
};

const container: Variants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.09 } },
};
const item: Variants = {
  hidden: { opacity: 0, y: 28 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] } },
};

/** Wrap a grid in <Stagger> and each child in <StaggerItem> so they appear one after another. */
export const Stagger = ({ children, className }: { children: ReactNode; className?: string }) => {
  const once = useAnimateOnce();
  return (
    <motion.div
      className={className}
      variants={container}
      initial="hidden"
      whileInView="show"
      viewport={{ once, margin: "-60px" }}
    >
      {children}
    </motion.div>
  );
};

export const StaggerItem = ({ children, className }: { children: ReactNode; className?: string }) => (
  <motion.div className={className} variants={item}>
    {children}
  </motion.div>
);

/** Section title with an amber underline that draws itself in. */
export const AnimatedHeading = ({ children, className = "" }: { children: ReactNode; className?: string }) => {
  const once = useAnimateOnce();
  return (
  <motion.div
    className="text-center mb-12"
    initial="hidden"
    whileInView="show"
    viewport={{ once, margin: "-60px" }}
  >
    <motion.h2
      variants={{ hidden: { opacity: 0, y: 24 }, show: { opacity: 1, y: 0, transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] } } }}
      className={className}
    >
      {children}
    </motion.h2>
    <motion.span
      variants={{ hidden: { scaleX: 0 }, show: { scaleX: 1, transition: { duration: 0.8, delay: 0.25, ease: "easeOut" } } }}
      className="block mx-auto mt-4 h-1 w-20 origin-center rounded-full bg-accent"
    />
  </motion.div>
  );
};
