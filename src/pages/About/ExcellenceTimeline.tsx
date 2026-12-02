import { useRef } from "react";
import { motion, useScroll, useSpring } from "framer-motion";
import { Factory, MapPin, ShieldCheck, Building, Users, Zap } from "lucide-react";
import CountUp from "@/components/motion/CountUp";

const milestones = [
  { icon: Zap, text: "Established in 2002 with core Electrical contracting in Hyderabad, Telangana" },
  { icon: MapPin, text: "Expanded operations to Bengaluru, Mumbai, Pune, Gurugram, and Vizag" },
  { icon: ShieldCheck, text: "Super Grade “A” Electrical License Company (authorized up to 132 KV)" },
  { icon: Building, text: "2019 – Established Sai Balaji MEP LLP for complete MEP Turnkey Solutions" },
  { icon: Factory, text: "2024 – Launched Sai Balaji Power Controls LLP (in-house manufacturing)" },
  { icon: Users, text: "270+ professionals and 1000+ workforce across 50+ ongoing projects" },
];

/** Split a leading "2019 – " style year from the sentence so it can be shown as a badge. */
const split = (t: string) => {
  const m = t.match(/^(\d{4}) – (.*)$/);
  return m ? { year: m[1], body: m[2] } : { year: null, body: t };
};

const ExcellenceTimeline = () => {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 75%", "end 60%"] });
  const fill = useSpring(scrollYProgress, { stiffness: 90, damping: 24 });

  return (
    <div className="mb-16 grid gap-12 lg:grid-cols-5 max-w-6xl mx-auto items-start">
      {/* Left: headline with an animated counter */}
      <motion.div
        initial={{ opacity: 0, x: -40 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: false, margin: "-80px" }}
        transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
        className="lg:col-span-2 lg:sticky lg:top-32"
      >
        <div className="relative inline-block">
          <span className="block text-[8rem] md:text-[10rem] font-extrabold leading-none text-primary tabular-nums">
            <CountUp value="24" />
          </span>
          <span className="absolute -right-2 top-4 md:top-8 text-5xl md:text-6xl font-extrabold text-accent">+</span>
          <motion.span
            className="absolute -bottom-1 left-0 h-1.5 rounded-full bg-accent"
            initial={{ width: 0 }}
            whileInView={{ width: "100%" }}
            viewport={{ once: false }}
            transition={{ duration: 1, ease: "easeOut" }}
          />
        </div>
        <h2 className="mt-6 text-3xl md:text-4xl font-bold font-heading text-primary leading-tight">
          Years of Engineering Excellence <span className="text-accent">&amp; Growth</span>
        </h2>
      </motion.div>

      {/* Right: scroll-filled timeline */}
      <div ref={ref} className="relative lg:col-span-3 pl-10 md:pl-12">
        <div className="absolute left-[15px] md:left-[19px] top-2 bottom-2 w-0.5 bg-gray-200" />
        <motion.div
          className="absolute left-[15px] md:left-[19px] top-2 bottom-2 w-0.5 origin-top bg-accent"
          style={{ scaleY: fill }}
        />

        <ul className="space-y-6">
          {milestones.map((m, i) => {
            const { year, body } = split(m.text);
            return (
              <motion.li
                key={i}
                initial={{ opacity: 0, x: 40 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: false, margin: "-60px" }}
                transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
                className="relative"
              >
                <span className="absolute -left-10 md:-left-12 top-3 grid h-8 w-8 md:h-10 md:w-10 place-items-center rounded-full border-2 border-accent bg-white text-accent shadow-md">
                  <m.icon className="h-4 w-4 md:h-5 md:w-5" />
                </span>
                <div className="group rounded-xl border border-gray-100 bg-white p-5 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-accent/40 hover:shadow-lg">
                  {year && (
                    <span className="mb-2 inline-block rounded-full bg-primary px-3 py-0.5 text-xs font-bold tracking-wider text-primary-foreground">
                      {year}
                    </span>
                  )}
                  <p className="text-base md:text-lg font-medium text-gray-800 leading-relaxed">{body}</p>
                </div>
              </motion.li>
            );
          })}
        </ul>
      </div>
    </div>
  );
};

export default ExcellenceTimeline;
