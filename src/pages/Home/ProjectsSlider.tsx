import { useMemo } from "react";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";
import projectData from "@/data/project.json";

interface CategoryCard {
    label: string;
    /** category values used in project.json */
    match: string[];
    /** title of the project whose photo is used as the card background */
    coverTitle: string;
}

// Only categories that actually have projects in project.json are listed.
const CATEGORIES: CategoryCard[] = [
    { label: "Commercial", match: ["Commercial"], coverTitle: "One09 Commercial" },
    { label: "Residential", match: ["Residential"], coverTitle: "Prestige Park Grove" },
    { label: "Hospitality", match: ["Hotel"], coverTitle: "Ginger Hotel" },
    { label: "Data Centre", match: ["Datacenter"], coverTitle: "CtrlS Datacenters Project" },
];

const allProjects = [...projectData.ongoingProjects, ...projectData.completedProjects];

const ProjectsSlider = () => {
    const cards = useMemo(
        () =>
            CATEGORIES.map((c) => {
                const inCategory = allProjects.filter((p) => c.match.includes(p.category));
                const cover = inCategory.find((p) => p.title === c.coverTitle) ?? inCategory[0];
                return { ...c, count: inCategory.length, image: cover?.image ?? "", filterValue: c.match[0] };
            }).filter((c) => c.count > 0),
        []
    );

    return (
        <section className="py-20 md:py-24 bg-white overflow-hidden">
            <div className="container mx-auto px-4">
                <div className="mb-10 md:mb-12">
                    <h2 className="text-4xl md:text-5xl font-bold text-primary mb-4">Our Projects</h2>
                    <div className="w-20 h-1 bg-accent"></div>
                </div>

                <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 md:gap-6">
                    {cards.map((c, index) => (
                        <motion.div
                            key={c.label}
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true, margin: "-40px" }}
                            transition={{ duration: 0.6, delay: index * 0.1 }}
                        >
                            <Link
                                to={`/projects?category=${encodeURIComponent(c.filterValue)}`}
                                className="group relative block h-[340px] sm:h-[420px] lg:h-[480px] overflow-hidden"
                                aria-label={`View ${c.label} projects`}
                            >
                                <img
                                    src={c.image}
                                    alt={`${c.label} projects`}
                                    className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                                />
                                <div className="absolute inset-0 bg-gradient-to-b from-black/55 via-black/10 to-black/70 transition-colors duration-500 group-hover:from-black/70 group-hover:to-black/80" />

                                <h3 className="absolute top-5 left-4 right-4 text-2xl sm:text-3xl lg:text-2xl font-bold text-white leading-tight drop-shadow">
                                    {c.label}
                                </h3>

                                <div className="absolute bottom-5 left-4 right-4 flex items-end justify-between gap-2 text-accent">
                                    <div>
                                        <span className="block text-base sm:text-lg font-semibold">View Projects</span>
                                        <span className="block text-xs sm:text-sm text-white/80 mt-0.5">{c.count} {c.count === 1 ? "project" : "projects"}</span>
                                    </div>
                                    <ArrowRight className="w-6 h-6 shrink-0 transition-transform duration-300 group-hover:translate-x-2" />
                                </div>
                            </Link>
                        </motion.div>
                    ))}
                </div>

                <div className="mt-10">
                    <Link
                        to="/projects"
                        className="inline-flex items-center gap-3 text-lg font-bold text-orange-500 hover:text-orange-600 transition-colors group"
                    >
                        Explore all Projects
                        <ArrowRight className="w-6 h-6 transition-transform group-hover:translate-x-2" />
                    </Link>
                </div>
            </div>
        </section>
    );
};

export default ProjectsSlider;
