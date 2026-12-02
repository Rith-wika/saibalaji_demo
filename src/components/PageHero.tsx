import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { cn } from "@/lib/utils";

interface PageHeroProps {
  title: string;
  description: string;
  imageUrl?: string;
  className?: string;
}

export const PageHero = ({
  title,
  description,
  imageUrl = "https://images.unsplash.com/photo-1524178232363-1fb2b075b655?w=1920&h=1080&fit=crop",
  className
}: PageHeroProps) => {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  // Background drifts slower than the page and gently zooms; text lifts and fades as you scroll away.
  const bgY = useTransform(scrollYProgress, [0, 1], ["0%", "25%"]);
  const bgScale = useTransform(scrollYProgress, [0, 1], [1.05, 1.2]);
  const textY = useTransform(scrollYProgress, [0, 1], ["0%", "-30%"]);
  const textOpacity = useTransform(scrollYProgress, [0, 0.8], [1, 0]);

  return (
    <section ref={ref} className={cn("relative h-[50vh] flex items-center justify-center overflow-hidden", className)}>
      <motion.div
        className="absolute inset-0 bg-cover bg-center will-change-transform"
        style={{ backgroundImage: `url('${imageUrl}')`, y: bgY, scale: bgScale }}
      />
      <div className="absolute inset-0 bg-gradient-to-b from-primary/50 via-primary/40 to-primary/60" />
      {/* Amber light sweep along the bottom edge */}
      <motion.div
        aria-hidden
        className="absolute bottom-0 left-0 h-[3px] w-1/3 bg-gradient-to-r from-transparent via-accent to-transparent"
        initial={{ x: "-100%" }}
        animate={{ x: "300%" }}
        transition={{ duration: 2.4, ease: "easeInOut", repeat: Infinity, repeatDelay: 2 }}
      />

      <motion.div
        style={{ y: textY, opacity: textOpacity }}
        className="relative z-10 container mx-auto px-4 text-center"
      >
        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-6"
        >
          {title}
        </motion.h1>
        <motion.p
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
          className="text-xl md:text-2xl text-white/90 max-w-3xl mx-auto"
        >
          {description}
        </motion.p>
      </motion.div>
    </section>
  );
};
