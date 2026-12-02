import { useState } from "react";
import { motion } from "framer-motion";
import { Building2, Check, Copy, Landmark, ShieldCheck, Zap } from "lucide-react";
import { Reveal } from "@/components/motion/Reveal";

export interface RegistrationItem {
  title: string;
  value: string;
}

type GroupKey = "licence" | "tax" | "statutory" | "corporate";

const GROUPS: { key: GroupKey; label: string; note: string; icon: typeof Zap }[] = [
  { key: "corporate", label: "Corporate Identity", note: "Incorporation", icon: Building2 },
  { key: "licence", label: "Electrical Licences", note: "State licensing boards", icon: Zap },
  { key: "tax", label: "Tax Registrations", note: "PAN and GST", icon: Landmark },
  { key: "statutory", label: "Statutory Compliance", note: "Labour regulations", icon: ShieldCheck },
];

const groupOf = (title: string): GroupKey => {
  const t = title.toUpperCase();
  if (t.includes("ELECTRICAL")) return "licence";
  if (t.includes("GST") || t.includes("PAN")) return "tax";
  if (t.includes("PROVIDENT") || t.includes("ESI")) return "statutory";
  return "corporate";
};

/** Registration numbers are shown without stray spaces ("3 6 A A Q…" becomes "36AAQ…"); licences keep their wording. */
const clean = (g: GroupKey, v: string) => (g === "tax" ? v.replace(/\s+/g, "") : v.replace(/\s{2,}/g, " ").trim());

/** "A-7890/2-1221 UP TO 33KV (“A “Grade)" -> number + a short qualifier line. */
const splitLicence = (v: string) => {
  const m = v.match(/^(.*?)\s+(UP TO\s+.*)$/i);
  return m ? { number: m[1], qualifier: m[2] } : { number: v, qualifier: "" };
};

const CopyButton = ({ value }: { value: string }) => {
  const [done, setDone] = useState(false);
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(value);
      setDone(true);
      setTimeout(() => setDone(false), 1600);
    } catch {
      /* clipboard unavailable: the value stays selectable on screen */
    }
  };
  return (
    <button
      type="button"
      onClick={copy}
      aria-label={done ? "Copied" : `Copy ${value}`}
      className="inline-flex shrink-0 items-center gap-1.5 rounded-md border border-border px-2.5 py-1.5 text-xs font-semibold text-primary transition-colors hover:border-accent hover:bg-accent hover:text-accent-foreground"
    >
      {done ? <Check className="h-3.5 w-3.5" /> : <Copy className="h-3.5 w-3.5" />}
      {done ? "Copied" : "Copy"}
    </button>
  );
};

const Row = ({ item, group }: { item: RegistrationItem; group: GroupKey }) => {
  const value = clean(group, item.value);
  const lic = group === "licence" ? splitLicence(value) : null;
  const text = lic ? lic.number : value;
  return (
    <div className="flex flex-col gap-2 border-t border-border px-5 py-4 transition-colors hover:bg-secondary/40 sm:flex-row sm:items-center sm:justify-between sm:gap-6">
      <div className="min-w-0">
        <div className="text-xs font-semibold uppercase tracking-wide text-muted-foreground">{item.title.replace(/\.$/, "")}</div>
        <div className="mt-1 break-all font-mono text-base font-bold tracking-wide text-primary md:text-lg">{text}</div>
        {lic?.qualifier && (
          <div className="mt-1 inline-block rounded bg-accent/10 px-2 py-0.5 text-xs font-semibold text-accent">{lic.qualifier}</div>
        )}
      </div>
      <CopyButton value={text} />
    </div>
  );
};

const RegistrationPanel = ({ items }: { items: RegistrationItem[] }) => (
  <section className="bg-white py-20 md:py-28">
    <div className="container mx-auto max-w-6xl px-4">
      <Reveal>
        <div className="mb-12 max-w-2xl">
          <div className="mb-3 text-xs font-bold uppercase tracking-[0.2em] text-accent">Statutory Registry</div>
          <h2 className="text-3xl font-bold text-primary md:text-4xl">Company Registration Details</h2>
          <div className="mt-4 h-1 w-20 rounded-full bg-accent" />
        </div>
      </Reveal>

      <div className="space-y-8">
        {GROUPS.map((g, gi) => {
          const rows = items.filter((i) => groupOf(i.title) === g.key);
          if (!rows.length) return null;
          return (
            <motion.div
              key={g.key}
              initial={{ opacity: 0, y: 28 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: false, margin: "-60px" }}
              transition={{ duration: 0.6, delay: gi * 0.05, ease: [0.22, 1, 0.36, 1] }}
              className="grid overflow-hidden rounded-2xl border border-border shadow-sm lg:grid-cols-[280px_1fr]"
            >
              {/* label column */}
              <div className="relative flex items-center gap-4 bg-primary p-6 text-primary-foreground lg:flex-col lg:items-start lg:justify-between">
                <span className="absolute inset-y-0 right-0 hidden w-1 bg-accent lg:block" />
                <span className="grid h-12 w-12 place-items-center rounded-xl bg-accent text-accent-foreground">
                  <g.icon className="h-6 w-6" />
                </span>
                <div>
                  <h3 className="text-xl font-bold">{g.label}</h3>
                  <p className="mt-1 text-sm text-primary-foreground/70">
                    {rows.length} {rows.length === 1 ? "record" : "records"}
                  </p>
                </div>
              </div>

              {/* records */}
              <div className="bg-white [&>div:first-child]:border-t-0">
                {rows.map((r) => (
                  <Row key={r.title} item={r} group={g.key} />
                ))}
              </div>
            </motion.div>
          );
        })}
      </div>
    </div>
  </section>
);

export default RegistrationPanel;
