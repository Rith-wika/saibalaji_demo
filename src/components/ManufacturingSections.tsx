import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { Zap, Layers, Cable, Grid3x3, PaintBucket, ShieldCheck, ArrowRight } from "lucide-react";
import data from "@/data/manufacturing.json";
import { Reveal, Stagger, StaggerItem, AnimatedHeading, AnimateOnceContext } from "@/components/motion/Reveal";
import CountUp from "@/components/motion/CountUp";
import TiltCard from "@/components/motion/TiltCard";
import CircuitDivider from "@/components/motion/CircuitDivider";

const icons: Record<string, typeof Zap> = { zap: Zap, layers: Layers, cable: Cable, grid: Grid3x3, paint: PaintBucket };

/** Vertical timeline: the amber line fills as you scroll, and each stage lights up when reached. */
const PanelTimeline = () => {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 75%", "end 60%"] });
  const fill = useTransform(scrollYProgress, [0, 1], ["0%", "100%"]);
  const { stages } = data.panelProcess;

  return (
    <div ref={ref} className="relative max-w-4xl mx-auto">
      <div className="absolute left-5 md:left-1/2 top-0 bottom-0 w-0.5 -translate-x-1/2 bg-border" aria-hidden />
      <motion.div
        className="absolute left-5 md:left-1/2 top-0 w-0.5 -translate-x-1/2 bg-accent shadow-[0_0_12px_hsl(var(--accent))]"
        style={{ height: fill }}
        aria-hidden
      />
      <ol className="space-y-10">
        {stages.map((s, i) => {
          const left = i % 2 === 0;
          return (
            <motion.li
              key={s.stage}
              initial={{ opacity: 0, x: left ? -40 : 40 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: false, margin: "-80px" }}
              transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
              className="relative pl-14 md:pl-0 md:grid md:grid-cols-2 md:gap-14"
            >
              <span className="absolute left-5 md:left-1/2 top-4 -translate-x-1/2 z-10 grid place-items-center w-9 h-9 rounded-full bg-background border-2 border-accent text-accent text-sm font-bold shadow-md">
                {i + 1}
              </span>
              <div className={left ? "md:col-start-1 md:text-right" : "md:col-start-2"}>
                <div className="rounded-2xl border border-border/60 bg-card p-5 shadow-sm hover:shadow-lg hover:border-accent/40 transition-all duration-300">
                  <h4 className="text-lg font-bold text-primary mb-2">{s.stage}</h4>
                  <p className="text-sm text-muted-foreground leading-relaxed">{s.activity}</p>
                  <span className="inline-block mt-3 text-xs font-semibold uppercase tracking-wide text-accent bg-accent/10 rounded-full px-3 py-1">
                    {s.machinery}
                  </span>
                </div>
              </div>
            </motion.li>
          );
        })}
      </ol>
    </div>
  );
};

const PhotoGrid = ({ images, alt, className = "" }: { images: string[]; alt: string; className?: string }) => (
  <Stagger className={`grid grid-cols-2 md:grid-cols-3 gap-4 ${className}`}>
    {images.map((src, i) => (
      <StaggerItem key={src}>
        <TiltCard className="rounded-xl overflow-hidden border border-border/50 bg-card shadow-md">
          <img src={src} alt={`${alt} ${i + 1}`} loading="lazy" className="w-full h-56 md:h-64 object-cover hover:scale-105 transition-transform duration-700" />
        </TiltCard>
      </StaggerItem>
    ))}
  </Stagger>
);

const ManufacturingSections = () => {
  const { intro, typeTested, trayProcess, machinery, quality, photos, clients } = data;

  return (
    <AnimateOnceContext.Provider value={false}>
      <CircuitDivider className="mt-8" />

      {/* Intro */}
      <section className="container mx-auto px-4 py-20 text-center max-w-4xl">
        <Reveal>
          <span className="text-accent font-semibold tracking-wider uppercase text-sm">{intro.eyebrow}</span>
          <h2 className="text-3xl md:text-5xl font-bold text-foreground mt-3 mb-6">{intro.title}</h2>
          <p className="text-lg text-muted-foreground leading-relaxed">{intro.text}</p>
          <p className="mt-6 inline-block px-6 py-2 rounded-full border-2 border-accent text-accent font-bold tracking-wide">
            {intro.motto}
          </p>
        </Reveal>
      </section>

      {/* Type-tested design */}
      <section className="bg-primary text-primary-foreground py-20">
        <div className="container mx-auto px-4">
          <AnimatedHeading className="text-3xl md:text-4xl font-bold">{typeTested.title}</AnimatedHeading>
          <Reveal>
            <p className="text-center text-primary-foreground/80 max-w-3xl mx-auto mb-12">{typeTested.text}</p>
          </Reveal>
          <Stagger className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-12">
            {typeTested.highlights.map((h) => (
              <StaggerItem key={h.label}>
                <TiltCard className="rounded-2xl bg-white/5 border border-white/10 p-6 text-center backdrop-blur-sm">
                  <div className="text-3xl md:text-4xl font-extrabold text-accent mb-1">
                    <CountUp value={h.value} />
                  </div>
                  <div className="font-semibold">{h.label}</div>
                  <div className="text-xs text-primary-foreground/70 mt-1">{h.note}</div>
                </TiltCard>
              </StaggerItem>
            ))}
          </Stagger>
          <Reveal>
            <div className="max-w-3xl mx-auto rounded-2xl overflow-hidden border border-white/10 divide-y divide-white/10">
              {typeTested.parameters.map((p) => (
                <div key={p.parameter} className="grid sm:grid-cols-[220px_1fr] gap-1 sm:gap-6 px-5 py-3 hover:bg-white/5 transition-colors">
                  <span className="font-semibold text-accent">{p.parameter}</span>
                  <span className="text-primary-foreground/90">{p.value}</span>
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      {/* Product photos */}
      <section className="container mx-auto px-4 py-20">
        <AnimatedHeading className="text-3xl md:text-4xl font-bold text-foreground">Product Photos</AnimatedHeading>
        <h3 className="text-xl font-semibold text-primary mb-4">LV Panel Boards</h3>
        <PhotoGrid images={photos.panels} alt="LV panel board" />
        <h3 className="text-xl font-semibold text-primary mt-12 mb-4">Cable Trays & Raceways</h3>
        <PhotoGrid images={photos.trays} alt="Cable tray fittings" />
      </section>

      {/* Panel process */}
      <section className="bg-secondary/40 py-20">
        <div className="container mx-auto px-4">
          <AnimatedHeading className="text-3xl md:text-4xl font-bold text-foreground">{data.panelProcess.title}</AnimatedHeading>
          <p className="text-center text-muted-foreground -mt-6 mb-12">{data.panelProcess.text}</p>
          <PanelTimeline />
        </div>
      </section>

      {/* Tray process */}
      <section className="container mx-auto px-4 py-20">
        <AnimatedHeading className="text-3xl md:text-4xl font-bold text-foreground">{trayProcess.title}</AnimatedHeading>
        <Stagger className="flex flex-wrap items-stretch justify-center gap-3">
          {trayProcess.stages.map((s, i) => (
            <StaggerItem key={s.stage} className="flex items-center gap-3">
              <div className="w-56 h-full rounded-2xl border border-border/60 bg-card p-5 text-center shadow-sm hover:shadow-lg hover:border-accent/40 transition-all duration-300">
                <div className="mx-auto mb-3 grid place-items-center w-9 h-9 rounded-full bg-accent text-accent-foreground font-bold">{i + 1}</div>
                <div className="font-bold text-primary">{s.stage}</div>
                <div className="text-sm text-muted-foreground mt-1">{s.detail}</div>
              </div>
              {i < trayProcess.stages.length - 1 && <ArrowRight className="hidden xl:block w-5 h-5 text-accent shrink-0" />}
            </StaggerItem>
          ))}
        </Stagger>
      </section>

      {/* Machinery */}
      <section className="bg-secondary/40 py-20">
        <div className="container mx-auto px-4">
          <AnimatedHeading className="text-3xl md:text-4xl font-bold text-foreground">{machinery.title}</AnimatedHeading>
          <Stagger className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mb-16">
            {machinery.items.map((m) => {
              const Icon = icons[m.icon] ?? Zap;
              return (
                <StaggerItem key={m.name}>
                  <TiltCard className="rounded-2xl overflow-hidden border border-border/60 bg-card shadow-md">
                    {"image" in m && m.image ? (
                      <img src={m.image} alt={m.name} loading="lazy" className="w-full h-48 object-cover" />
                    ) : (
                      <div className="h-48 grid place-items-center bg-gradient-to-br from-primary to-primary/70">
                        <Icon className="w-14 h-14 text-accent" strokeWidth={1.5} />
                      </div>
                    )}
                    <div className="p-5">
                      <h4 className="font-bold text-primary mb-1">{m.name}</h4>
                      <p className="text-sm text-muted-foreground">{m.use}</p>
                    </div>
                  </TiltCard>
                </StaggerItem>
              );
            })}
          </Stagger>
          <h3 className="text-xl font-semibold text-primary mb-4 text-center">Our Factory</h3>
          <Stagger className="grid grid-cols-2 lg:grid-cols-4 gap-4">
            {machinery.factory.map((f) => (
              <StaggerItem key={f.image}>
                <figure className="group relative rounded-xl overflow-hidden shadow-md">
                  <img src={f.image} alt={f.caption} loading="lazy" className="w-full h-44 object-cover group-hover:scale-110 transition-transform duration-700" />
                  <figcaption className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/70 to-transparent text-white text-sm font-medium px-3 py-2">
                    {f.caption}
                  </figcaption>
                </figure>
              </StaggerItem>
            ))}
          </Stagger>
        </div>
      </section>

      {/* Quality */}
      <section className="container mx-auto px-4 py-20">
        <AnimatedHeading className="text-3xl md:text-4xl font-bold text-foreground">{quality.title}</AnimatedHeading>
        <div className="grid lg:grid-cols-2 gap-10 items-start">
          <Stagger className="space-y-3">
            {quality.standards.map((s) => (
              <StaggerItem key={s} className="flex gap-3 items-start rounded-xl border border-border/60 bg-card p-4 hover:border-accent/40 transition-colors">
                <ShieldCheck className="w-5 h-5 text-accent shrink-0 mt-0.5" />
                <span className="text-foreground/90">{s}</span>
              </StaggerItem>
            ))}
          </Stagger>
          <div className="grid sm:grid-cols-2 gap-6">
            {[
              { title: "Incoming Inspection", items: quality.incoming },
              { title: "Outgoing Inspection", items: quality.outgoing },
            ].map((g) => (
              <Reveal key={g.title}>
                <div className="rounded-2xl bg-primary text-primary-foreground p-6 h-full">
                  <h4 className="font-bold text-lg mb-4 text-accent">{g.title}</h4>
                  <ol className="space-y-3">
                    {g.items.map((it, i) => (
                      <li key={it} className="flex gap-3 text-sm">
                        <span className="grid place-items-center w-6 h-6 rounded-full bg-accent text-accent-foreground text-xs font-bold shrink-0">{i + 1}</span>
                        {it}
                      </li>
                    ))}
                  </ol>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Clients */}
      <section className="container mx-auto px-4 py-20 text-center">
        <AnimatedHeading className="text-3xl md:text-4xl font-bold text-foreground">List of Major Clients</AnimatedHeading>
        <Stagger className="flex flex-wrap justify-center gap-3">
          {clients.map((c) => (
            <StaggerItem key={c}>
              <span className="inline-block rounded-full border border-border bg-card px-6 py-3 font-semibold text-primary shadow-sm hover:border-accent hover:text-accent hover:-translate-y-0.5 transition-all duration-300">
                {c}
              </span>
            </StaggerItem>
          ))}
        </Stagger>
      </section>
    </AnimateOnceContext.Provider>
  );
};

export default ManufacturingSections;
