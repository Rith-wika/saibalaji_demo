
import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

interface JourneyItem {
    year: string;
    title: string;
    description: string;
}

const journeyData: JourneyItem[] = [
    {
        year: "2002",
        title: "Inception",
        description: "Established Sai Balaji Electricals in Hyderabad, marking the beginning of our journey in electrical contracting."
    },
    {
        year: "2006",
        title: "Business Expansion",
        description: "Established Sai Balaji Technologies, expanding our business operations and strengthening our foundation in the electrical sector."
    },
    {
        year: "2011",
        title: "Corporate Incorporation",
        description: "Incorporated Sai Balaji Infra India Pvt. Ltd., marking a significant milestone in our corporate growth and development."
    },
    {
        year: "2012",
        title: "Expansion into Mumbai",
        description: "Extended our project execution capabilities to Mumbai, expanding our presence in a key commercial and infrastructure hub."
    },
    {
        year: "2014",
        title: "Expansion into Bengaluru",
        description: "Entered the Bengaluru market, strengthening our regional presence and expanding our project portfolio."
    },
    {
        year: "2019",
        title: "MEP Diversification",
        description: "Established Sai Balaji MEP LLP, expanding into comprehensive MEP services, including Plumbing, HVAC, Fire Fighting and ELV."
    },
    {
        year: "2021",
        title: "Pan-India Expansion",
        description: "Extended our operational presence to Gurugram and Visakhapatnam, further strengthening our geographical reach."
    },
    {
        year: "2022",
        title: "Expansion into Pune",
        description: "Expanded our project operations to Pune, strengthening our presence in the region's growing infrastructure and industrial sectors."
    },
    {
        year: "2023",
        title: "Strengthening Regional Presence",
        description: "Established full-fledged regional branches in Bengaluru and Mumbai to enhance operational capabilities and project coordination."
    },
    {
        year: "2024",
        title: "Manufacturing Diversification",
        description: "Established Sai Balaji Power Controls LLP, marking our entry into LT Panel, Cable Management Solutions and Busduct manufacturing."
    },
    {
        year: "2025",
        title: "CPRI Certification",
        description: "Achieved CPRI certification for type-tested LT Panels, strengthening our commitment to product quality, safety and compliance."
    },
    {
        year: "2026",
        title: "Entry into Data Centre Infrastructure",
        description: "Expanded into the data centre segment with comprehensive MEP execution capabilities."
    }
];

const JourneySection = () => {
    return (
        <div className="w-full max-w- mx-auto py-10 relative">
            {/* Desktop Snake Layout */}
            <div className="hidden lg:block relative h-[900px] w-full mt-10">
                {/* SVG Connecting Line */}
                <svg
                    className="absolute inset-0 w-full h-full z-0 pointer-events-none"
                    viewBox="0 0 100 900"
                    preserveAspectRatio="none"
                >
                    <defs>
                        <linearGradient id="gradient-line" x1="0" y1="0" x2="1" y2="0">
                            <stop offset="0%" stopColor="hsl(var(--primary))" />
                            <stop offset="100%" stopColor="hsl(var(--accent))" />
                        </linearGradient>
                    </defs>

                    {/* Background Trace */}
                    <path
                        d="M 13 110 L 87 110 C 99 110 99 380 87 380 L 13 380 C 1 380 1 650 13 650 L 87 650"
                        fill="none"
                        stroke="hsl(var(--muted-foreground) / 0.2)"
                        vectorEffect="non-scaling-stroke"
                        style={{ strokeWidth: 4 }}
                    />

                    {/* Animated Line */}
                    <motion.path
                        initial={{ pathLength: 0 }}
                        whileInView={{ pathLength: 1 }}
                        transition={{ duration: 4, ease: "easeInOut" }}
                        d="M 13 110 L 87 110 C 99 110 99 380 87 380 L 13 380 C 1 380 1 650 13 650 L 87 650"
                        fill="none"
                        stroke="hsl(var(--accent))"
                        vectorEffect="non-scaling-stroke"
                        style={{ strokeWidth: 4 }}
                    />
                </svg>

                {/* Nodes Container */}
                {/* Row 1 */}
                <JourneyNode item={journeyData[0]} x="13%" y="110px" delay={0.2} />
                <JourneyNode item={journeyData[1]} x="37.7%" y="110px" delay={0.4} />
                <JourneyNode item={journeyData[2]} x="62.3%" y="110px" delay={0.6} />
                <JourneyNode item={journeyData[3]} x="87%" y="110px" delay={0.8} />

                {/* Row 2 */}
                <JourneyNode item={journeyData[4]} x="87%" y="380px" delay={1.0} />
                <JourneyNode item={journeyData[5]} x="62.3%" y="380px" delay={1.2} />
                <JourneyNode item={journeyData[6]} x="37.7%" y="380px" delay={1.4} />
                <JourneyNode item={journeyData[7]} x="13%" y="380px" delay={1.6} />

                {/* Row 3 */}
                <JourneyNode item={journeyData[8]} x="13%" y="650px" delay={1.8} />
                <JourneyNode item={journeyData[9]} x="37.7%" y="650px" delay={2.0} />
                <JourneyNode item={journeyData[10]} x="62.3%" y="650px" delay={2.2} />
                <JourneyNode item={journeyData[11]} x="87%" y="650px" delay={2.4} />
            </div>

            {/* Mobile Vertical Layout */}
            <div className="lg:hidden flex flex-col gap-8 px-4 relative">
                <div className="absolute left-[27px] top-6 bottom-6 w-0.5 bg-primary/20" />
                {journeyData.map((item, i) => (
                    <motion.div
                        key={i}
                        initial={{ opacity: 0, x: -20 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        transition={{ delay: i * 0.1 }}
                        className="flex gap-6 relative"
                    >
                        <div className="relative z-10 w-14 h-14 shrink-0 rounded-full bg-background border-4 border-accent flex items-center justify-center shadow-lg">
                            <span className="text-xs font-bold text-foreground">{item.year}</span>
                        </div>
                        <div className="pb-8 border-b border-dashed border-gray-200 last:border-0">
                            <h3 className="text-xl font-bold text-primary mb-2">{item.title}</h3>
                            <p className="text-muted-foreground text-sm leading-relaxed">{item.description}</p>
                        </div>
                    </motion.div>
                ))}
            </div>
        </div>
    );
};

const JourneyNode = ({ item, x, y, delay }: { item: JourneyItem, x: string, y: string, delay: number }) => {
    return (
        <div
            className="absolute -translate-x-1/2 -translate-y-1/2 group"
            style={{ left: x, top: y }}
        >
            <motion.div
                initial={{ scale: 0, opacity: 0 }}
                whileInView={{ scale: 1, opacity: 1 }}
                transition={{ type: "spring", stiffness: 260, damping: 20, delay }}
                className="relative z-20 cursor-pointer"
            >
                {/* Circle Node */}
                <div className="w-20 h-20 rounded-full bg-background border-4 border-accent flex items-center justify-center shadow-xl transition-all duration-300 group-hover:scale-110 group-hover:border-primary group-hover:shadow-[0_0_25px_hsl(var(--accent)/0.5)] relative overflow-hidden z-20">
                    <div className="absolute inset-0 bg-accent/10 opacity-0 group-hover:opacity-100 transition-opacity" />
                    <span className="text-sm font-bold text-foreground group-hover:text-primary transition-colors">{item.year}</span>
                </div>

                {/* Title and what that year was special for, always visible below the year */}
                <div className="absolute top-[5.5rem] left-1/2 -translate-x-1/2 w-52 text-center pointer-events-none">
                    <h3 className="text-sm font-bold text-primary group-hover:text-accent transition-colors">{item.title}</h3>
                    <p className="mt-1 text-xs leading-relaxed text-muted-foreground">{item.description}</p>
                </div>
            </motion.div>
        </div>
    );
};

export default JourneySection;
