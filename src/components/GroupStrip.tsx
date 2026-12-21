import { Link } from "react-router-dom";
import { motion } from "framer-motion";

const companies = [
  { name: "Sai Balaji Infra India Private Limited", path: "/about-company" },
  { name: "Sai Balaji MEP LLP", path: "/group-companies/mep-llp" },
  { name: "Sai Balaji Power Control LLP", path: "/group-companies/power-control-llp" },
];

/** Centred banner that names the group and its companies, shown between the navbar and the hero. */
const GroupStrip = () => (
  <div className="relative shrink-0 border-b border-border bg-white py-4 text-center">
    <motion.div
      initial={{ opacity: 0, y: -8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
      className="container mx-auto px-4"
    >
      <div className="flex items-center justify-center gap-3 md:gap-5">
        <span className="h-px w-4 bg-gradient-to-r from-transparent to-accent md:w-24" />
        <h2 className="whitespace-nowrap text-[13px] font-extrabold uppercase leading-none tracking-[0.1em] min-[400px]:text-base min-[400px]:tracking-[0.14em] text-primary md:text-2xl md:tracking-[0.26em]">
          Sai Balaji Group of Companies
        </h2>
        <span className="h-px w-4 bg-gradient-to-l from-transparent to-accent md:w-24" />
      </div>
      <nav aria-label="Group companies" className="mt-1 flex flex-wrap items-center justify-center gap-x-3 gap-y-1 text-[11px] font-semibold leading-none text-muted-foreground md:text-xs">
        {companies.map((c, i) => (
          <span key={c.path} className="flex items-center gap-3">
            {i > 0 && <span aria-hidden className="h-1 w-1 rounded-full bg-accent" />}
            <Link to={c.path} className="transition-colors hover:text-accent">
              {c.name}
            </Link>
          </span>
        ))}
      </nav>
    </motion.div>
  </div>
);

export default GroupStrip;
