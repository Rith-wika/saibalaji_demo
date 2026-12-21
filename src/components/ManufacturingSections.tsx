import { Zap, Layers, Cable, Grid3x3, PaintBucket, ShieldCheck } from "lucide-react";
import data from "@/data/manufacturing.json";
import { Reveal, Stagger, StaggerItem, AnimatedHeading, AnimateOnceContext } from "@/components/motion/Reveal";
import TiltCard from "@/components/motion/TiltCard";
import CircuitDivider from "@/components/motion/CircuitDivider";

const icons: Record<string, typeof Zap> = { zap: Zap, layers: Layers, cable: Cable, grid: Grid3x3, paint: PaintBucket };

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
  const { machinery, quality, photos, clients } = data;

  return (
    <AnimateOnceContext.Provider value={false}>
      <CircuitDivider className="mt-8" />

      {/* Product photos */}
      <section className="container mx-auto px-4 py-20">
        <AnimatedHeading className="text-3xl md:text-4xl font-bold text-foreground">Product Photos</AnimatedHeading>
        <h3 className="text-xl font-semibold text-primary mb-4">LV Panel Boards</h3>
        <PhotoGrid images={photos.panels} alt="LV panel board" />
        <h3 className="text-xl font-semibold text-primary mt-12 mb-4">Cable Trays & Raceways</h3>
        <PhotoGrid images={photos.trays} alt="Cable tray fittings" />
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
