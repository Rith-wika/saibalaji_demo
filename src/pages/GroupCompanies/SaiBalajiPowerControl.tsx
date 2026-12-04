import { useState, useEffect } from "react";
import { PageHero } from "@/components/PageHero";
import { MobileLauncher } from "@/components/FloatingButtons";
import { motion } from "framer-motion";
import { Card, CardContent } from "@/components/ui/card";
import {
    CheckCircle2, Zap, ShieldCheck, Gauge, Award, Factory, Target, Eye, Lightbulb, BadgeCheck,
    ClipboardCheck, Truck, Headset, QrCode, FileText, BookOpen, Download, MapPin, Phone, Mail,
    Wrench, Droplets, Package, Users, ChevronUp
} from "lucide-react";

const ASSET = "/power-controls";
const BROCHURE = `${ASSET}/Sai-Balaji-Power-Controls-Brochure.pdf`;
const PROFILE = `${ASSET}/Sai-Balaji-Power-Controls-Profile.pdf`;

const fadeUp = {
    initial: { opacity: 0, y: 24 },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true },
    transition: { duration: 0.6 },
};

const stats = [
    { icon: Award, value: "ISO 9001:2015", label: "Certified Company" },
    { icon: ShieldCheck, value: "70 kA", label: "CPRI Tested Short Circuit" },
    { icon: Gauge, value: "IP65", label: "Degree of Protection" },
    { icon: Users, value: "25+ Years", label: "Team Experience" },
];

const pillars = [
    {
        icon: Eye,
        title: "Vision",
        image: `${ASSET}/vision.jpg`,
        text: "To provide cost effective Engineered Smart Panel Board solutions to match our customer requirements. We adopt a complete modular design that fits as a plug and play system, adapts to the space available, and uses energy conservation methods and safety systems that meet international standards.",
    },
    {
        icon: Target,
        title: "Mission",
        image: `${ASSET}/mission.jpg`,
        text: "To be the most preferred panel builder for our clients. We empower our clients with efficient, reliable and innovative solutions through our expertise in manufacturing Smart Panels.",
    },
    {
        icon: Lightbulb,
        title: "Philosophy",
        image: `${ASSET}/philosophy.jpg`,
        text: "We believe in the philosophy of consistency in delivering the right product to our customer. Quality is not a tick box. It is our philosophy, spread through every stage of our operations and ingrained in every endeavour.",
    },
    {
        icon: BadgeCheck,
        title: "Quality Policy",
        image: `${ASSET}/quality.jpg`,
        text: "We aim to achieve total customer satisfaction through manufacture and supply of quality products as per agreed specifications, through continual improvement of all our processes and Quality Management Systems.",
    },
];

const lvPanels = [
    "Power Control Centre (PCC) Panels",
    "Intelligent Power Control Centre (iPCC) Panels",
    "Motor Control Centre (MCC) Panels",
    "Intelligent Motor Control Centre (iMCC) Panels",
    "DG Sync Panels",
    "Auto Mains Failure (AMF) Panels",
    "Automation Panels",
    "Drive Control Panels",
    "Hybrid APFC Panels",
    "Thyristor Controlled APFC Panels",
    "APFC Panels with Detuned Filters",
    "Power Distribution Boards (PDB)",
    "Floor Metering Panels",
    "Control & Relay Panels (C&R)",
];

const productLines = [
    {
        title: "Cable Management Systems",
        image: `${ASSET}/tray-perforated.jpg`,
        items: ["Perforated Cable Tray", "Ladder Type Cable Tray", "Race Ways"],
    },
    {
        title: "Bus Ways",
        image: `${ASSET}/busway.jpg`,
        items: ["Air Insulated Bus Ducts", "Conventional Bus Duct", "Sandwich Bus Duct", "From 25A lighting busducts to 6300A LV busduct systems"],
    },
];

const cpriSpecs = [
    { k: "Short Circuit Resilience", v: "Short circuit rating of 70 kA" },
    { k: "High Current Ratings", v: "Available in 5000 A and 6300 A upon request" },
    { k: "Degree of Protection", v: "Multiple IP ratings up to IP65" },
    { k: "Forms of Design", v: "Choose from 2B, 3B or 4B designs" },
];

const trayDetails = [
    {
        title: "Perforated Cable Tray",
        image: `${ASSET}/tray-perforated.jpg`,
        rows: [
            ["Design", "As per IS 1079:1973, IS 513:1994"],
            ["Materials", "Mild Steel (MS) / Pre-Galvanized (GI)"],
            ["Finish", "Hot dip galvanized / Pre-galvanized / Powder coated"],
            ["Thickness", "1.6 / 2 / 2.5 / 3 mm"],
            ["Length", "2.5 mtrs"],
            ["Width", "50 to 1200 mm (customizable)"],
            ["Height", "25 / 40 / 50 / 75 / 100 mm (customizable)"],
            ["Punch Pattern", "40 x 8 mm"],
        ],
    },
    {
        title: "Ladder Type Cable Tray",
        image: `${ASSET}/tray-ladder.jpg`,
        rows: [
            ["Design", "As per IS 1079:1973, IS 513:1994"],
            ["Materials", "Mild Steel (MS) / Pre-Galvanized (GI)"],
            ["Finish", "Hot dip galvanized / Pre-galvanized / Powder coated"],
            ["Thickness", "1.6 / 2 / 2.5 / 3 mm"],
            ["Length", "2.5 mtrs"],
            ["Width", "200 to 1200 mm (customizable)"],
            ["Runner Height", "50 / 75 / 100 / 120 mm (customizable)"],
            ["Rung Size", "30x15, 40x20, 50x20 mm"],
            ["Rung Spacing", "300 mm interval (customizable)"],
        ],
    },
    {
        title: "Race Ways",
        image: `${ASSET}/raceway.jpg`,
        rows: [
            ["Tray Width", "50 mm to 1000 mm"],
            ["Tray Height", "25 mm to 100 mm"],
            ["Tray Collar", "15 mm to 25 mm"],
            ["Thickness", "1.6 mm to 3.00 mm"],
            ["Material", "Mild Steel (MS)"],
            ["Finish", "Hot dip galvanized / Pre-galvanized / Powder coated"],
        ],
    },
];

const inward = ["Inspection at vendor premises along with test certificates (TC)", "Physical inspection the moment it reaches our premises", "Functional / measurement test at our premises"];
const outbound = ["Each vertical goes for an inspection for visual and wiring", "Complete panel inspection for visual and wiring", "Functional test of every panel before dispatching"];

const smartFeatures = ["Instant access to drawings", "Access test reports", "Installation & commissioning guides / videos", "Easy maintenance & troubleshooting", "Effortless audits & inspections", "FAQs"];

const machines = [
    { name: "NC Control Hydraulic Shearing Machine", image: `${ASSET}/mc-shear.jpg` },
    { name: "CNC Servo 3-in-1 Bus Bar Processing Machine", image: `${ASSET}/mc-busbar.jpg` },
    { name: "100 Ton 7 Axis CNC Hydraulic Press Brake", image: `${ASSET}/mc-pressbrake.jpg` },
    { name: "Perforation Machine for Cable Tray, punching area up to 1200 mm", image: `${ASSET}/mc-perforation.jpg` },
];

const operations = [
    {
        icon: Wrench,
        title: "Process Expertise",
        image: `${ASSET}/process.jpg`,
        text: "Every panel board manufactured in our factory is built to exceed expectations. Continuous training of our team keeps us the best at delivering the best panel boards.",
    },
    {
        icon: Truck,
        title: "Timely Delivery",
        image: `${ASSET}/delivery.jpg`,
        text: "Our commitment to efficiency shows in a streamlined process from fabrication to assembly to testing. The careful transformation of raw material into smart panel boards ensures quality and timely delivery.",
    },
    {
        icon: Package,
        title: "Packing & Shipping",
        image: `${ASSET}/packing.jpg`,
        text: "Meticulous packing and shipping safeguard the integrity of every switchboard until it reaches your doorstep.",
    },
    {
        icon: Headset,
        title: "Post-Sales Support",
        image: `${ASSET}/support.jpg`,
        text: "Dedicated post-sales and service engineers, site assessments, expert commissioning, hands-on training for your maintenance team, and a standard warranty covering manufacturing defects. We value your feedback in improving our products and services.",
    },
];

const clients = [
    ["Aparna", "Aparna Logo.png"], ["Godrej Properties", "Godrej Properties.jfif"], ["My Home", "Myhome Logo.jpg"],
    ["Indiabulls", "indiabulls-logo.png"], ["BSCPL", "BSCPL logo.jpeg"], ["Brigade", "Brigade_Group_Logo.jpeg"],
    ["Honer Homes", "Honor Homes.jpg"], ["House of Hiranandani", "Hiranandani Group Logo.jpeg"], ["Kessaku", "Kessaku.png"],
    ["IVRCL", "IVRCL Logo.jpg"], ["Dr. Reddy's", "Dr. Labs Logo.png"], ["Aurobindo", "Aurobindo Logo.jpg"],
    ["Maytas", "Maytas-Logo.jpg"], ["Pooja Crafted Homes", "Pooja Crafted Homes Logo.jpg"], ["Lodha", "Lodha---New-LOgo.png"],
    ["IL&FS", "ilfs lOgo.jpg"], ["Mahindra Lifespaces", "Mahindra Life spaces Logo.jpg"], ["Chidrupi Towers", "Chidrupi Towers.png"],
];

const presence = [
    { city: "Hyderabad", note: "Corporate Office & Manufacturing Unit" },
    { city: "Bengaluru", note: "Regional Office" },
    { city: "Mumbai", note: "Regional Office" },
    { city: "Delhi", note: "Works in progress" },
    { city: "Visakhapatnam", note: "Works in progress" },
    { city: "Pune", note: "Works in progress" },
];

const SectionTitle = ({ title, subtitle, light = false }: { title: string; subtitle?: string; light?: boolean }) => (
    <div className="text-center mb-14 max-w-3xl mx-auto">
        <h2 className={`text-3xl md:text-4xl font-bold mb-4 ${light ? "text-primary-foreground" : "text-foreground"}`}>{title}</h2>
        <div className="w-20 h-1 bg-accent mx-auto mb-5" />
        {subtitle && <p className={`text-lg leading-relaxed ${light ? "text-primary-foreground/80" : "text-muted-foreground"}`}>{subtitle}</p>}
    </div>
);

const DownloadButtons = ({ className = "" }: { className?: string }) => (
    <div className={`flex flex-wrap gap-4 ${className}`}>
        <a
            href={BROCHURE}
            download="Sai Balaji Power Controls LLP - Brochure.pdf"
            className="inline-flex items-center gap-2 rounded-full bg-accent px-6 py-3 font-semibold text-white shadow-lg transition-all hover:shadow-xl hover:-translate-y-0.5"
        >
            <Download className="w-5 h-5" /> Download Brochure
        </a>
        <a
            href={PROFILE}
            download="Sai Balaji Power Controls LLP - Profile.pdf"
            className="inline-flex items-center gap-2 rounded-full border-2 border-accent bg-white px-6 py-3 font-semibold text-accent shadow-lg transition-all hover:shadow-xl hover:-translate-y-0.5"
        >
            <FileText className="w-5 h-5" /> Download Profile
        </a>
    </div>
);

const SaiBalajiPowerControl = () => {
    const [showTop, setShowTop] = useState(false);
    useEffect(() => {
        const onScroll = () => setShowTop(window.scrollY > 600);
        window.addEventListener("scroll", onScroll, { passive: true });
        return () => window.removeEventListener("scroll", onScroll);
    }, []);

    return (
        <div className="min-h-screen bg-background text-foreground font-sans">
            <PageHero
                title="Sai Balaji Power Controls LLP"
                description="Our Panels, Your Trust. Powering efficiency, safety & sustainability."
                imageUrl={`${ASSET}/hero.jpg`}
            />

            {/* Floating downloads (same idea as the home page) */}
            <div className="md:hidden">
                <MobileLauncher docsOnly docs={{ brochureHref: BROCHURE, brochureName: "Sai Balaji Power Controls LLP - Brochure.pdf", profileHref: PROFILE, profileName: "Sai Balaji Power Controls LLP - Profile.pdf" }} />
            </div>
            <div className="hidden md:flex fixed right-6 bottom-24 z-40 flex-col gap-3">
                <a
                    href={BROCHURE}
                    download="Sai Balaji Power Controls LLP - Brochure.pdf"
                    title="Download Our Brochure"
                    aria-label="Download brochure"
                    className="flex items-center justify-center bg-white text-accent border-2 border-accent rounded-full w-12 h-12 md:w-14 md:h-14 shadow-lg hover:scale-110 hover:shadow-2xl transition-all duration-300"
                >
                    <BookOpen className="w-6 h-6 md:w-7 md:h-7" />
                </a>
                <a
                    href={PROFILE}
                    download="Sai Balaji Power Controls LLP - Profile.pdf"
                    title="Download Our Profile"
                    aria-label="Download profile"
                    className="flex items-center justify-center bg-accent text-white rounded-full w-12 h-12 md:w-14 md:h-14 shadow-lg hover:scale-110 hover:shadow-2xl transition-all duration-300"
                >
                    <FileText className="w-6 h-6 md:w-7 md:h-7" />
                </a>
            </div>
            {showTop && (
                <button
                    aria-label="Back to top"
                    onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
                    className="fixed left-3 md:left-6 bottom-6 z-40 grid h-11 w-11 place-items-center rounded-full bg-primary text-primary-foreground shadow-lg"
                >
                    <ChevronUp className="w-5 h-5" />
                </button>
            )}

            {/* About */}
            <section className="py-24 container mx-auto px-4">
                <div className="grid lg:grid-cols-2 gap-16 items-center">
                    <motion.div {...fadeUp}>
                        <h2 className="text-3xl md:text-4xl font-bold mb-6 tracking-tight">About Us</h2>
                        <div className="w-20 h-1 bg-accent mb-8" />
                        <p className="text-lg text-muted-foreground leading-relaxed mb-5">
                            The Sai Balaji Group has provided MEP (Mechanical, Electrical &amp; Plumbing) contracting services from Hyderabad for over 20 years. We are a preferred MEP contractor for many leading builders across India, with offices in Hyderabad, Bengaluru, Mumbai and Delhi.
                        </p>
                        <p className="text-lg text-muted-foreground leading-relaxed mb-5">
                            With growing demand from customers and a focus on delivering the best quality, we ventured into manufacturing Smart Panel Boards and Switchboards (PCC, MCC, iPCC, iMCC, floor panels and more), and incorporated Sai Balaji Power Controls LLP in 2024.
                        </p>
                        <p className="text-lg text-muted-foreground leading-relaxed mb-8">
                            Our design is tested and approved by CPRI as per IEC 61439 for 70 kA short circuit, IP65 and temperature rise.
                        </p>
                        <DownloadButtons />
                    </motion.div>

                    <motion.div {...fadeUp} className="relative grid grid-cols-2 gap-4">
                        <img src={`${ASSET}/about-1.jpg`} alt="Telecom tower engineers" className="rounded-xl shadow-xl w-full h-56 object-cover" />
                        <img src={`${ASSET}/about-2.jpg`} alt="Panel testing" className="rounded-xl shadow-xl w-full h-56 object-cover mt-10" />
                        <img src={`${ASSET}/commissioning.jpg`} alt="Panel commissioning" className="rounded-xl shadow-xl w-full h-56 object-cover -mt-4" />
                        <img src={`${ASSET}/lineup.jpg`} alt="LV panel line-up" className="rounded-xl shadow-xl w-full h-56 object-cover mt-6" />
                    </motion.div>
                </div>
            </section>

            {/* Key facts */}
            <section className="py-14 bg-primary text-primary-foreground">
                <div className="container mx-auto px-4 grid grid-cols-2 lg:grid-cols-4 gap-8">
                    {stats.map((s, i) => (
                        <motion.div key={s.label} {...fadeUp} transition={{ duration: 0.5, delay: i * 0.1 }} className="text-center">
                            <s.icon className="w-9 h-9 mx-auto mb-3 text-accent" />
                            <div className="text-2xl md:text-3xl font-bold">{s.value}</div>
                            <div className="text-sm md:text-base text-primary-foreground/80 mt-1">{s.label}</div>
                        </motion.div>
                    ))}
                </div>
            </section>

            {/* Journey */}
            <section className="py-20 bg-secondary/30">
                <div className="container mx-auto px-4">
                    <SectionTitle title="Our Humble Journey" />
                    <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4 max-w-6xl mx-auto">
                        {[
                            ["2006", "Started Sai Balaji Technologies as Electrical Contractor"],
                            ["2011", "Registered as Sai Balaji Infra India Pvt Ltd"],
                            ["2019", "Added Plumbing and Fire Fighting & Alarm contracting services"],
                            ["2019", "Started Sai Balaji MEP LLP for Electrical Turnkey Services"],
                            ["2024", "Started Sai Balaji Power Controls LLP for manufacturing LV Panels, Cable Trays, Bus Ways"],
                            ["2025", "Tested at CPRI for 70 kA short circuit, IP65 and temperature rise as per IEC 61439"],
                        ].map(([year, text], i) => (
                            <motion.div key={i} {...fadeUp} transition={{ duration: 0.5, delay: i * 0.08 }} className="bg-white rounded-xl border-t-4 border-accent p-5 shadow-sm">
                                <div className="text-2xl font-bold text-accent mb-2">{year}</div>
                                <p className="text-sm text-muted-foreground leading-relaxed">{text}</p>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Vision, Mission, Philosophy, Quality */}
            <section className="py-24 container mx-auto px-4">
                <SectionTitle title="Vision, Mission & Philosophy" subtitle="The principles behind every panel we build." />
                <div className="grid md:grid-cols-2 gap-8">
                    {pillars.map((p, i) => (
                        <motion.div key={p.title} {...fadeUp} transition={{ duration: 0.6, delay: i * 0.1 }}>
                            <Card className="overflow-hidden h-full hover:shadow-xl transition-shadow">
                                <div className="h-48 overflow-hidden">
                                    <img src={p.image} alt={p.title} className="w-full h-full object-cover" />
                                </div>
                                <CardContent className="p-6">
                                    <div className="flex items-center gap-3 mb-3">
                                        <div className="w-10 h-10 rounded-lg bg-accent/15 flex items-center justify-center text-accent">
                                            <p.icon className="w-5 h-5" />
                                        </div>
                                        <h3 className="text-2xl font-bold text-accent">{p.title}</h3>
                                    </div>
                                    <p className="text-muted-foreground leading-relaxed">{p.text}</p>
                                </CardContent>
                            </Card>
                        </motion.div>
                    ))}
                </div>
            </section>

            {/* Product portfolio */}
            <section className="py-24 bg-secondary/30">
                <div className="container mx-auto px-4">
                    <SectionTitle title="Products Portfolio" subtitle="Low voltage panel boards, cable management systems and bus ways, designed and manufactured in-house." />

                    <div className="grid lg:grid-cols-5 gap-10 items-center mb-16">
                        <motion.div {...fadeUp} className="lg:col-span-2">
                            <img src={`${ASSET}/panel-main.jpg`} alt="Low voltage panel board" className="rounded-xl shadow-xl w-full" />
                            <div className="grid grid-cols-2 gap-3 mt-4 text-sm font-semibold text-primary">
                                {["Timely Delivery", "Smart Panel", "Post-Sales Support", "Tested to 70 kA, IP65 & Temp. Rise (IEC 61439)"].map((t) => (
                                    <div key={t} className="flex items-start gap-2 rounded-lg bg-white p-3 shadow-sm">
                                        <CheckCircle2 className="w-4 h-4 text-accent mt-0.5 shrink-0" /> {t}
                                    </div>
                                ))}
                            </div>
                        </motion.div>
                        <motion.div {...fadeUp} className="lg:col-span-3">
                            <h3 className="text-2xl font-bold mb-6">Low Voltage Panel Boards</h3>
                            <ul className="grid sm:grid-cols-2 gap-x-8 gap-y-3">
                                {lvPanels.map((item) => (
                                    <li key={item} className="flex items-start gap-3">
                                        <Zap className="w-5 h-5 text-accent mt-0.5 shrink-0" />
                                        <span className="text-foreground">{item}</span>
                                    </li>
                                ))}
                            </ul>
                        </motion.div>
                    </div>

                    <div className="grid md:grid-cols-2 gap-8">
                        {productLines.map((line) => (
                            <motion.div key={line.title} {...fadeUp}>
                                <Card className="overflow-hidden h-full">
                                    <div className="bg-accent/10 p-4 flex justify-center">
                                        <img src={line.image} alt={line.title} className="h-56 w-full object-contain" />
                                    </div>
                                    <CardContent className="p-6">
                                        <h3 className="text-xl font-bold text-accent mb-4">{line.title}</h3>
                                        <ul className="space-y-2">
                                            {line.items.map((it) => (
                                                <li key={it} className="flex items-start gap-3 text-muted-foreground">
                                                    <CheckCircle2 className="w-4 h-4 text-accent mt-1 shrink-0" /> {it}
                                                </li>
                                            ))}
                                        </ul>
                                    </CardContent>
                                </Card>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>

            {/* CPRI certified switchboard */}
            <section className="py-24 container mx-auto px-4">
                <SectionTitle title="CPRI Certified IEC 61439 70 kA Short Circuit Low Voltage Switch Board" />
                <div className="grid lg:grid-cols-2 gap-12 items-start">
                    <motion.div {...fadeUp}>
                        <h3 className="text-xl font-bold text-accent mb-4">Technical Specifications</h3>
                        <div className="rounded-xl border border-border overflow-hidden mb-8">
                            {cpriSpecs.map((r, i) => (
                                <div key={r.k} className={`grid grid-cols-5 ${i % 2 ? "bg-secondary/30" : "bg-white"}`}>
                                    <div className="col-span-2 p-4 font-semibold text-primary">{r.k}</div>
                                    <div className="col-span-3 p-4 text-muted-foreground">{r.v}</div>
                                </div>
                            ))}
                        </div>
                        <h3 className="text-xl font-bold text-accent mb-3">Salient Features</h3>
                        <p className="text-muted-foreground leading-relaxed">
                            Fully integrated bolted framework. Modular scalable design. Options for single front and double front design. Multi-tier compartmentalized circuit breaker panel. Efficient load distribution via ACBs and MCCBs. Supply intake provision for power cables as well as bus duct systems.
                        </p>
                    </motion.div>
                    <motion.div {...fadeUp} className="grid grid-cols-2 gap-4">
                        <img src={`${ASSET}/panel-lt.jpg`} alt="LT panel" className="rounded-xl shadow-lg w-full h-64 object-cover" />
                        <img src={`${ASSET}/panel-acb.jpg`} alt="Panel with ACBs" className="rounded-xl shadow-lg w-full h-64 object-cover" />
                        <img src={`${ASSET}/panel-room.jpg`} alt="Switchgear room" className="rounded-xl shadow-lg w-full h-64 object-cover" />
                        <img src={`${ASSET}/panel-orange.jpg`} alt="Powder coated panel" className="rounded-xl shadow-lg w-full h-64 object-cover" />
                    </motion.div>
                </div>
            </section>

            {/* Cable management specs */}
            <section className="py-24 bg-primary text-primary-foreground">
                <div className="container mx-auto px-4">
                    <SectionTitle title="Cable Management Specifications" light />
                    <div className="grid lg:grid-cols-3 gap-8">
                        {trayDetails.map((t) => (
                            <motion.div key={t.title} {...fadeUp} className="bg-white text-foreground rounded-xl overflow-hidden shadow-xl">
                                <div className="bg-secondary/40 p-4">
                                    <img src={t.image} alt={t.title} className="h-48 w-full object-contain" />
                                </div>
                                <div className="p-6">
                                    <h3 className="text-xl font-bold text-accent mb-4">{t.title}</h3>
                                    <dl className="text-sm divide-y divide-border">
                                        {t.rows.map(([k, v]) => (
                                            <div key={k} className="grid grid-cols-5 gap-2 py-2">
                                                <dt className="col-span-2 font-semibold text-primary">{k}</dt>
                                                <dd className="col-span-3 text-muted-foreground">{v}</dd>
                                            </div>
                                        ))}
                                    </dl>
                                </div>
                            </motion.div>
                        ))}
                    </div>
                    <motion.div {...fadeUp} className="mt-10 grid md:grid-cols-2 gap-8 items-center bg-white/5 border border-white/10 rounded-xl p-6">
                        <img src={`${ASSET}/busduct.jpg`} alt="Busduct system" className="rounded-lg w-full h-56 object-cover" />
                        <div>
                            <h3 className="text-2xl font-bold mb-3">Busduct Solutions</h3>
                            <p className="text-primary-foreground/80 leading-relaxed">
                                From 25 A lighting busducts to 6300 A LV busduct systems, including air insulated, conventional and sandwich bus ducts.
                            </p>
                        </div>
                    </motion.div>
                </div>
            </section>

            {/* Methodology */}
            <section className="py-24 container mx-auto px-4">
                <SectionTitle
                    title="Methodology"
                    subtitle="Our team has up to 25 years of experience across design (electrical & mechanical), planning, manufacturing, quality and execution. All products are tested as per the latest IEC 61439 at NABL accredited laboratories."
                />
                <div className="grid md:grid-cols-2 gap-8 mb-10">
                    {[
                        { title: "3-Stage Inspection of Inward Materials", items: inward },
                        { title: "3-Stage Inspection of Outbound Materials", items: outbound },
                    ].map((b) => (
                        <motion.div key={b.title} {...fadeUp}>
                            <Card className="h-full border-t-4 border-t-accent">
                                <CardContent className="p-8">
                                    <div className="flex items-center gap-3 mb-5">
                                        <ClipboardCheck className="w-7 h-7 text-accent" />
                                        <h3 className="text-xl font-bold">{b.title}</h3>
                                    </div>
                                    <ol className="space-y-4">
                                        {b.items.map((it, i) => (
                                            <li key={it} className="flex gap-4 items-start">
                                                <span className="w-8 h-8 rounded-full bg-accent text-white font-bold flex items-center justify-center shrink-0">{i + 1}</span>
                                                <span className="text-muted-foreground pt-1">{it}</span>
                                            </li>
                                        ))}
                                    </ol>
                                </CardContent>
                            </Card>
                        </motion.div>
                    ))}
                </div>
                <div className="grid grid-cols-3 gap-4 mb-10">
                    {[["insp-1", "Vertical inspection for visual and wiring"], ["insp-2", "Complete panel inspection"], ["insp-3", "Functional test before dispatch"]].map(([img, cap]) => (
                        <motion.figure key={img} {...fadeUp} className="text-center">
                            <img src={`${ASSET}/${img}.jpg`} alt={cap} className="rounded-xl shadow-lg w-full h-40 md:h-56 object-cover" />
                            <figcaption className="mt-3 text-sm text-muted-foreground">{cap}</figcaption>
                        </motion.figure>
                    ))}
                </div>
                <motion.p {...fadeUp} className="text-center text-muted-foreground max-w-4xl mx-auto leading-relaxed">
                    Our clients rely on our core capabilities to execute the entire project from design, engineering, supply, testing and deployment through installation onsite, using branded raw materials and strict vendor inspection and approval.
                </motion.p>
            </section>

            {/* Smart troubleshooting */}
            <section className="py-24 bg-secondary/30">
                <div className="container mx-auto px-4 grid lg:grid-cols-2 gap-12 items-center">
                    <motion.div {...fadeUp}>
                        <div className="flex items-center gap-3 mb-4">
                            <QrCode className="w-8 h-8 text-accent" />
                            <h2 className="text-3xl font-bold">Smart Troubleshooting</h2>
                        </div>
                        <div className="w-20 h-1 bg-accent mb-6" />
                        <p className="text-lg text-muted-foreground leading-relaxed mb-6">
                            Our Smart Panels are enabled with QR codes. Scan the code with a smartphone to access complete drawings and test reports at any time, making installation, maintenance, troubleshooting and technical audits simpler for us and for our customers.
                        </p>
                        <ul className="grid sm:grid-cols-2 gap-3">
                            {smartFeatures.map((f) => (
                                <li key={f} className="flex items-start gap-3">
                                    <CheckCircle2 className="w-5 h-5 text-accent mt-0.5 shrink-0" />
                                    <span className="font-medium">{f}</span>
                                </li>
                            ))}
                        </ul>
                    </motion.div>
                    <motion.div {...fadeUp} className="relative">
                        <img src={`${ASSET}/engineer.jpg`} alt="Engineer using a tablet at a panel" className="rounded-xl shadow-2xl w-full max-h-[420px] object-cover" />
                        <div className="absolute inset-0 border-2 border-accent/30 translate-x-4 translate-y-4 -z-10 rounded-xl" />
                    </motion.div>
                </div>
            </section>

            {/* Infrastructure */}
            <section className="py-24 container mx-auto px-4">
                <SectionTitle
                    title="Infrastructure: State of the Art Machinery"
                    subtitle="Sheet metal processing, powder coating and busbar processing machinery form the backbone of our manufacturing expertise."
                />
                <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
                    {machines.map((m, i) => (
                        <motion.div key={m.name} {...fadeUp} transition={{ duration: 0.5, delay: i * 0.1 }}>
                            <Card className="h-full overflow-hidden hover:shadow-xl transition-shadow">
                                <div className="bg-white p-3 h-48 flex items-center justify-center border-b border-border">
                                    <img src={m.image} alt={m.name} className="max-h-full object-contain" />
                                </div>
                                <CardContent className="p-5">
                                    <h3 className="font-bold text-primary leading-snug">{m.name}</h3>
                                </CardContent>
                            </Card>
                        </motion.div>
                    ))}
                </div>

                <motion.div {...fadeUp} className="grid md:grid-cols-2 gap-8 rounded-xl bg-primary text-primary-foreground p-8 md:p-10">
                    <div>
                        <div className="flex items-center gap-3 mb-4">
                            <Droplets className="w-7 h-7 text-accent" />
                            <h3 className="text-2xl font-bold">7 Tank Surface Cleaning Process</h3>
                        </div>
                        <p className="text-primary-foreground/80 leading-relaxed">
                            Proper surface cleaning before powder coating is key to longevity and finish quality.
                        </p>
                    </div>
                    <ul className="space-y-3">
                        {[
                            ["Surface Preparation", "A key factor for powder coating."],
                            ["Pre-Treatment", "7 tank process: degreasing, derusting, activation, phosphating, passivation."],
                            ["Drying / Air Blasting", "Removes remaining residues."],
                            ["Powder Coating", "State of the art machinery for longevity and aesthetic appeal."],
                        ].map(([t, d]) => (
                            <li key={t} className="flex gap-3 items-start">
                                <CheckCircle2 className="w-5 h-5 text-accent mt-0.5 shrink-0" />
                                <span><strong>{t}:</strong> <span className="text-primary-foreground/80">{d}</span></span>
                            </li>
                        ))}
                    </ul>
                </motion.div>
            </section>

            {/* Operations & support */}
            <section className="py-24 bg-secondary/30">
                <div className="container mx-auto px-4">
                    <SectionTitle title="From Factory to Site" subtitle="Streamlined operations, reliable delivery and dedicated support." />
                    <div className="grid md:grid-cols-2 gap-8">
                        {operations.map((o, i) => (
                            <motion.div key={o.title} {...fadeUp} transition={{ duration: 0.6, delay: i * 0.1 }}>
                                <Card className="overflow-hidden h-full flex flex-col sm:flex-row">
                                    <img src={o.image} alt={o.title} className="w-full sm:w-2/5 h-48 sm:h-auto object-cover" />
                                    <CardContent className="p-6 flex-1">
                                        <div className="flex items-center gap-2 mb-3">
                                            <o.icon className="w-5 h-5 text-accent" />
                                            <h3 className="text-xl font-bold text-accent">{o.title}</h3>
                                        </div>
                                        <p className="text-sm text-muted-foreground leading-relaxed">{o.text}</p>
                                    </CardContent>
                                </Card>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Clientele */}
            <section className="py-24 container mx-auto px-4">
                <SectionTitle title="Esteemed Clientele" subtitle="Trusted by leading developers and institutions across India." />
                <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-6 gap-4">
                    {clients.map(([name, file], i) => (
                        <motion.div
                            key={name}
                            initial={{ opacity: 0, scale: 0.9 }}
                            whileInView={{ opacity: 1, scale: 1 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.4, delay: (i % 6) * 0.05 }}
                            className="h-24 rounded-xl border-2 border-accent/30 bg-white p-3 flex items-center justify-center hover:border-accent hover:shadow-lg transition-all"
                        >
                            <img src={`/clients/${encodeURIComponent(file)}`} alt={name} loading="lazy" className="max-h-full max-w-full object-contain" />
                        </motion.div>
                    ))}
                </div>
            </section>

            {/* Presence */}
            <section className="py-24 bg-primary text-primary-foreground">
                <div className="container mx-auto px-4">
                    <SectionTitle title="Our Presence" light />
                    <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6">
                        {presence.map((p, i) => (
                            <motion.div key={p.city} {...fadeUp} transition={{ duration: 0.5, delay: i * 0.08 }} className="text-center p-5 rounded-xl bg-white/5 border border-white/10">
                                <MapPin className="w-8 h-8 mx-auto mb-3 text-accent" />
                                <div className="font-bold text-lg">{p.city}</div>
                                <div className="text-sm text-primary-foreground/70 mt-1">{p.note}</div>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Contact + downloads */}
            <section className="py-24 container mx-auto px-4">
                <motion.div {...fadeUp} className="rounded-2xl bg-gradient-to-br from-accent to-accent/80 text-white p-8 md:p-14 shadow-2xl">
                    <div className="grid lg:grid-cols-2 gap-10 items-center">
                        <div>
                            <h2 className="text-3xl md:text-4xl font-bold mb-4">Make your panel powerful and alive</h2>
                            <p className="text-white/90 mb-8 leading-relaxed">
                                Download our brochure and company profile for complete specifications, product range and capabilities.
                            </p>
                            <div className="flex flex-wrap gap-4">
                                <a href={BROCHURE} download="Sai Balaji Power Controls LLP - Brochure.pdf" className="inline-flex items-center gap-2 rounded-full bg-white px-6 py-3 font-semibold text-accent shadow-lg hover:-translate-y-0.5 transition-all">
                                    <Download className="w-5 h-5" /> Brochure (PDF)
                                </a>
                                <a href={PROFILE} download="Sai Balaji Power Controls LLP - Profile.pdf" className="inline-flex items-center gap-2 rounded-full border-2 border-white px-6 py-3 font-semibold text-white hover:bg-white hover:text-accent transition-all">
                                    <Download className="w-5 h-5" /> Profile (PDF)
                                </a>
                            </div>
                        </div>
                        <div className="space-y-5 text-white/95">
                            <div className="flex gap-3 items-start">
                                <Factory className="w-6 h-6 shrink-0 mt-1" />
                                <div>
                                    <div className="font-bold">Manufacturing Unit</div>
                                    <div className="text-sm">Survey No. 177/Part, Laxminagar Colony, Suraram Village, Quthbullapur (M), Medchal-Malkajgiri Dist., Hyderabad - 55</div>
                                </div>
                            </div>
                            <div className="flex gap-3 items-start">
                                <MapPin className="w-6 h-6 shrink-0 mt-1" />
                                <div>
                                    <div className="font-bold">Corporate Office</div>
                                    <div className="text-sm">1st Floor, Plot No. 135, Laxmi Nagar, Kala Puram Basti, Miyapur, Serilingampally (M), Ranga Reddy Dist., Hyderabad - 49</div>
                                </div>
                            </div>
                            <a href="tel:+919848246533" className="flex gap-3 items-center hover:underline"><Phone className="w-6 h-6" /> +91 98482 46533</a>
                            <a href="mailto:infra@saibalajiinfra.com" className="flex gap-3 items-center hover:underline"><Mail className="w-6 h-6" /> infra@saibalajiinfra.com</a>
                        </div>
                    </div>
                </motion.div>
            </section>
        </div>
    );
};

export default SaiBalajiPowerControl;
