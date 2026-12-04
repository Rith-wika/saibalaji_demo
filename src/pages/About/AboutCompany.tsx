import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { Carousel, CarouselContent, CarouselItem, type CarouselApi } from "@/components/ui/carousel";
import { Card, CardContent } from "@/components/ui/card";
import { BadgeCheck, ShieldCheck, Clock, TrendingUp, Lightbulb, CheckCircle2, Award, ChevronLeft, ChevronRight, Repeat, Factory, Wrench, Handshake, MapPin } from "lucide-react";
import CountUp from "@/components/motion/CountUp";
import { PageHero } from "@/components/PageHero";

const AboutCompany = () => {
    const [api, setApi] = useState<CarouselApi>();
    const [current, setCurrent] = useState(0);

    useEffect(() => {
        if (!api) return;
        const onSelect = () => setCurrent(api.selectedScrollSnap());
        onSelect();
        api.on('select', onSelect);
        const timer = setInterval(() => api.scrollNext(), 8000);
        return () => {
            clearInterval(timer);
            api.off('select', onSelect);
        };
    }, [api]);

    const segments = [
        "Residential High-Rise Projects",
        "Commercial & Corporate Buildings",
        "IT/ITES & Data Centers",
        "Hotels",
        "Hospitals",
        "Industrial & Manufacturing Facilities",
        "Warehousing & Logistics Parks",
        "Retail & Mixed-Use Developments",
        "Institutional & Infrastructure Works"
    ];

    const values = [
        {
            icon: <BadgeCheck className="w-10 h-10 text-accent" />,
            title: "Quality",
            description: "Excellence at every stage, ensuring projects meet the highest engineering standards."
        },
        {
            icon: <ShieldCheck className="w-10 h-10 text-accent" />,
            title: "Safety",
            description: "A safe environment for employees, clients, and communities through strict protocols."
        },
        {
            icon: <Clock className="w-10 h-10 text-accent" />,
            title: "Timely Project Delivery",
            description: "Structured planning, efficient scheduling, and discipline to meet deadlines."
        },
        {
            icon: <TrendingUp className="w-10 h-10 text-accent" />,
            title: "Value Engineering",
            description: "Smart engineering solutions that optimize material usage and reduce cost without affecting quality."
        },
        {
            icon: <Lightbulb className="w-10 h-10 text-accent" />,
            title: "Innovation",
            description: "Adoption of modern tools and techniques that enhance productivity and project performance."
        }
    ];

    const expertise = [
        "Electrical Installations (Internal, External & ELV Systems)",
        "Substations 11KV, 33/11KV & 66/11KV – AIS, GIS & Hybrid",
        "Fire Fighting & Life Safety Solutions",
        "Plumbing, Sanitary, HTP, WTP Works",
        "HVAC & Basement Ventilation Systems"
    ];

    const benefits = [
        "Improved coordination and design accuracy",
        "Reduced rework, delays, and material wastage",
        "Faster installation planning and execution",
        "Better cost control and predictable project delivery"
    ];

    const messages = [
        {
            title: "MESSAGE FROM THE MANAGING DIRECTOR",
            name: "Ramaprabhu",
            role: "Managing Director",
            image: "/persons/ramaprabhu.jpg",
            paragraphs: (
                <>
                    <p className="text-base">
                        It is a privilege to introduce <span className="font-semibold text-foreground">Sai Balaji Infra (India) Pvt. Ltd.</span>, a company built over <span className="font-semibold text-accent">24 years</span> on trust, quality, and committed teamwork. Our growth has been driven by continuous improvement, disciplined execution, and long-standing relationships with our clients and partners.
                    </p>
                    <p className="text-base">
                        Our strength lies in our dedicated team, whose professionalism supports our core values of quality, timely delivery, safety, and transparency. These principles guide every decision we make and define the way we approach each project.
                    </p>
                    <p className="text-base">
                        As we move ahead, our focus remains on strengthening systems, adopting better practices, and delivering work that reflects reliability and integrity. I am grateful to our clients, partners, and team members for their constant support, which motivates us to achieve new milestones with confidence.
                    </p>
                </>
            ),
        },
        {
            title: "MESSAGE FROM THE EXECUTIVE DIRECTOR",
            name: "Purshottam",
            role: "Executive Director",
            image: "/persons/purshottamu.jpg",
            paragraphs: (
                <>
                    <p className="text-base">
                        At <span className="font-semibold text-foreground">Sai Balaji Infra (India) Pvt. Ltd.</span>  we are committed to turning every project requirement into successful outcomes through effective planning, seamless coordination, dedicated teamwork, and reliable execution. Our strength lies in understanding client expectations, delivering practical solutions, and ensuring every project is carried out with responsibility, precision, and consistent quality.
                    </p>
                    <p className="text-base">
                        We believe that successful execution builds lasting business relationships. From initial planning to on-site execution and final delivery, we focus on maintaining high standards, meeting commitments, and achieving results.
                    </p>
                    <p className="text-base">
                        As we move forward, we remain dedicated to strengthening our capabilities, empowering our teams, and upholding the values that define Sai Balaji. We sincerely appreciate our employees, clients, and partners for their continued dedication, trust, and support.
                    </p>
                </>
            ),
        },
    ];

    return (
        <div className="min-h-screen">
            <PageHero
                title="About Company"
                description="Engineering Excellence & Innovation"
                imageUrl="https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=1920&h=1080&fit=crop"
            />

            {/* Vision & Mission */}
            <section className="py-20 bg-white">
                <div className="container mx-auto px-4">
                    <div className="grid md:grid-cols-2 gap-12">
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.6 }}
                            className="bg-secondary/5 p-8 rounded-2xl border-l-4 border-accent"
                        >
                            <h2 className="text-3xl font-bold mb-4 font-heading">VISION</h2>
                            <p className="text-lg text-gray-700 leading-relaxed">
                                To be the most trusted and innovative MEP contracting company, delivering sustainable, efficient, and future-ready engineering solutions.
                            </p>
                        </motion.div>

                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.6, delay: 0.2 }}
                            className="bg-secondary/5 p-8 rounded-2xl border-l-4 border-accent"
                        >
                            <h2 className="text-3xl font-bold mb-4 font-heading">MISSION</h2>
                            <p className="text-lg text-gray-700 leading-relaxed">
                                We are committed to providing high-quality project execution that exceeds client expectations. Our mission is to leverage advanced technologies, sustainable practices, and a skilled workforce to deliver superior results on time, with precision, and within budget.
                            </p>
                        </motion.div>
                    </div>
                </div>
            </section>

            {/* Managing Director's Message */}
            <section className="py-20 bg-gradient-to-br from-slate-50 to-white relative overflow-hidden">
                {/* Decorative Background Elements */}
                <div className="absolute top-0 right-0 w-96 h-96 bg-accent/5 rounded-full blur-3xl" />
                <div className="absolute bottom-0 left-0 w-96 h-96 bg-primary/5 rounded-full blur-3xl" />

                <div className="container mx-auto px-4 relative z-10">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6 }}
                        className="max-w-6xl mx-auto"
                    >
                        <Carousel setApi={setApi} opts={{ loop: true }} className="w-full">
                            <CarouselContent>
                                {messages.map((m) => (
                                    <CarouselItem key={m.title}>
                                        <div className="px-1 pb-10">
                                            {/* Section Title */}
                                            <div className="text-center mb-12">
                                                <h2 className="text-2xl md:text-3xl font-bold mb-3 font-heading text-foreground">
                                                    {m.title}
                                                </h2>
                                                <div className="w-24 h-1 bg-accent mx-auto rounded-full" />
                                            </div>

                                            {/* Content Grid */}
                                            <div className="grid lg:grid-cols-5 gap-12 items-center">
                                                {/* Photo */}
                                                <div className="lg:col-span-2 max-w-md mx-auto w-full">
                                                    <div className="relative group">
                                                        <div className="absolute -inset-4 bg-gradient-to-br from-accent/20 to-primary/20 rounded-2xl blur-xl group-hover:blur-2xl transition-all duration-500" />
                                                        <div className="relative bg-white p-2 rounded-2xl shadow-xl">
                                                            <img
                                                                src={m.image}
                                                                alt={m.role}
                                                                className="w-auto max-w-full h-auto max-h-[26rem] mx-auto rounded-xl block"
                                                            />
                                                            <div className="mt-2 bg-white p-4 rounded-lg border border-accent/20 text-center">
                                                                <h3 className="font-bold text-lg text-foreground">{m.name}</h3>
                                                                <p className="text-sm text-accent font-semibold">{m.role}</p>
                                                            </div>
                                                        </div>
                                                    </div>
                                                </div>

                                                {/* Message Content */}
                                                <div className="lg:col-span-3">
                                                    <div className="relative">
                                                        <div className="absolute -top-4 -left-2 text-6xl text-accent/20 font-serif leading-none">"</div>

                                                        <div className="bg-white rounded-2xl p-8 shadow-lg border-l-4 border-accent relative">
                                                            <div className="space-y-4 text-gray-700 leading-relaxed">
                                                                {m.paragraphs}
                                                            </div>

                                                            {/* Signature Section */}
                                                            <div className="mt-8 pt-6 border-t border-gray-200">
                                                                <div className="flex items-end justify-between">
                                                                    <div>
                                                                        <div className="font-heading text-xl font-bold tracking-wide text-primary">
                                                                            {m.name}
                                                                        </div>
                                                                        <div className="w-10 h-0.5 bg-accent my-2 rounded-full" />
                                                                        <p className="text-sm text-muted-foreground font-semibold tracking-wide">
                                                                            {m.role}
                                                                        </p>
                                                                    </div>
                                                                    <div className="hidden sm:block">
                                                                        <div className="w-16 h-16 rounded-full bg-accent/10 flex items-center justify-center">
                                                                            <Award className="w-8 h-8 text-accent" />
                                                                        </div>
                                                                    </div>
                                                                </div>
                                                            </div>
                                                        </div>

                                                        <div className="absolute -bottom-8 -right-2 text-6xl text-accent/20 font-serif leading-none">"</div>
                                                    </div>
                                                </div>
                                            </div>
                                        </div>
                                    </CarouselItem>
                                ))}
                            </CarouselContent>
                        </Carousel>

                        {/* Carousel Controls */}
                        <div className="flex items-center justify-center gap-4 mt-2">
                            <button
                                type="button"
                                aria-label="Previous message"
                                onClick={() => api?.scrollPrev()}
                                className="w-10 h-10 rounded-full border border-accent/40 bg-white text-accent flex items-center justify-center hover:bg-accent hover:text-white transition-colors shadow-sm"
                            >
                                <ChevronLeft className="w-5 h-5" />
                            </button>
                            <div className="flex items-center gap-2">
                                {messages.map((m, i) => (
                                    <button
                                        key={m.role}
                                        type="button"
                                        aria-label={`Show message from the ${m.role}`}
                                        onClick={() => api?.scrollTo(i)}
                                        className={`h-2.5 rounded-full transition-all ${current === i ? "w-8 bg-accent" : "w-2.5 bg-gray-300 hover:bg-gray-400"}`}
                                    />
                                ))}
                            </div>
                            <button
                                type="button"
                                aria-label="Next message"
                                onClick={() => api?.scrollNext()}
                                className="w-10 h-10 rounded-full border border-accent/40 bg-white text-accent flex items-center justify-center hover:bg-accent hover:text-white transition-colors shadow-sm"
                            >
                                <ChevronRight className="w-5 h-5" />
                            </button>
                        </div>
                    </motion.div>
                </div>
            </section>

            {/* Segments We Serve */}
            <section className="py-20 bg-gray-50">
                <div className="container mx-auto px-4">
                    <motion.h2
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        className="text-3xl font-bold mb-12 text-center font-heading"
                    >
                        SEGMENTS WE SERVE
                    </motion.h2>
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                        {segments.map((segment, index) => (
                            <motion.div
                                key={index}
                                initial={{ opacity: 0, scale: 0.9 }}
                                whileInView={{ opacity: 1, scale: 1 }}
                                transition={{ duration: 0.5, delay: index * 0.1 }}
                                whileHover={{ scale: 1.05 }}
                                className="bg-white p-6 rounded-xl shadow-sm hover:shadow-md transition-all flex items-center border border-gray-100"
                            >
                                <div className="h-2 w-2 bg-accent rounded-full mr-4"></div>
                                <span className="font-semibold text-gray-800">{segment}</span>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Core Values */}
            <section className="py-20 bg-white">
                <div className="container mx-auto px-4">
                    <motion.h2
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        className="text-3xl font-bold mb-12 text-center font-heading"
                    >
                        CORE VALUES
                    </motion.h2>
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 justify-center">
                        {values.map((value, index) => (
                            <motion.div
                                key={index}
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                transition={{ duration: 0.5, delay: index * 0.1 }}
                                whileHover={{ scale: 1.05 }}
                                className="bg-white p-8 rounded-xl shadow-lg border border-gray-100 hover:shadow-xl transition-all"
                            >
                                <div className="mb-6 bg-accent/10 w-fit p-4 rounded-full">{value.icon}</div>
                                <h3 className="text-xl font-bold mb-3">{value.title}</h3>
                                <p className="text-gray-600">{value.description}</p>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Our Expertise */}
            <section className="py-20 bg-slate-900 text-white relative overflow-hidden">
                <div className="container mx-auto px-4 relative z-10">
                    <motion.h2
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        className="text-3xl font-bold mb-12 text-center font-heading text-white"
                    >
                        OUR EXPERTISE
                    </motion.h2>
                    <div className="max-w-5xl mx-auto grid md:grid-cols-2 gap-6">
                        {expertise.map((item, index) => (
                            <motion.div
                                key={index}
                                initial={{ opacity: 0, x: -20 }}
                                whileInView={{ opacity: 1, x: 0 }}
                                transition={{ delay: index * 0.1 }}
                                className="flex items-center p-6 bg-white/10 rounded-xl backdrop-blur-md border border-white/10 hover:bg-white/20 transition-all"
                            >
                                <BadgeCheck className="w-8 h-8 text-accent mr-4 flex-shrink-0" />
                                <span className="text-lg font-medium text-white">{item}</span>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Benefits */}
            <section className="py-20 bg-gray-50">
                <div className="container mx-auto px-4">
                    <motion.h2
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        className="text-3xl font-bold mb-12 text-center font-heading"
                    >
                        BENEFITS OF MEP TURNKEY SOLUTION PROVIDER
                    </motion.h2>
                    <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
                        {benefits.map((benefit, index) => (
                            <motion.div
                                key={index}
                                initial={{ opacity: 0, scale: 0.95 }}
                                whileInView={{ opacity: 1, scale: 1 }}
                                transition={{ delay: index * 0.1 }}
                                className="flex items-center p-6 bg-white rounded-xl shadow-sm border-l-4 border-accent"
                            >
                                <CheckCircle2 className="w-6 h-6 text-accent mr-4 flex-shrink-0" />
                                <span className="text-lg font-semibold text-gray-800">{benefit}</span>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Why Sai Balaji */}
            <section className="py-24 bg-primary text-primary-foreground relative overflow-hidden">
                {/* blueprint grid + glows */}
                <div
                    aria-hidden
                    className="absolute inset-0 opacity-[0.06]"
                    style={{
                        backgroundImage:
                            "linear-gradient(#fff 1px, transparent 1px), linear-gradient(to right, #fff 1px, transparent 1px)",
                        backgroundSize: "44px 44px",
                    }}
                />
                <motion.div
                    aria-hidden
                    className="absolute -top-24 -left-24 h-80 w-80 rounded-full bg-accent/25 blur-[110px]"
                    animate={{ x: [0, 40, 0], y: [0, 30, 0] }}
                    transition={{ duration: 12, repeat: Infinity, ease: "easeInOut" }}
                />
                <div className="container mx-auto px-4 relative z-10">
                    <div className="max-w-5xl mx-auto">
                        <motion.div
                            initial="hidden"
                            whileInView="show"
                            viewport={{ once: false, margin: "-60px" }}
                            className="text-center mb-12"
                        >
                            <motion.h2
                                variants={{ hidden: { opacity: 0, y: 24 }, show: { opacity: 1, y: 0, transition: { duration: 0.7 } } }}
                                className="text-3xl md:text-4xl font-bold font-heading"
                            >
                                WHY SAI BALAJI
                            </motion.h2>
                            <motion.span
                                variants={{ hidden: { scaleX: 0 }, show: { scaleX: 1, transition: { duration: 0.8, delay: 0.25 } } }}
                                className="block mx-auto mt-4 h-1 w-20 origin-center rounded-full bg-accent"
                            />
                        </motion.div>

                        {/* pillars, taken from the paragraph below */}
                        <motion.div
                            initial="hidden"
                            whileInView="show"
                            viewport={{ once: false, margin: "-60px" }}
                            variants={{ hidden: {}, show: { transition: { staggerChildren: 0.1 } } }}
                            className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4 mb-10"
                        >
                            {[
                                { icon: BadgeCheck, label: "Quality" },
                                { icon: Clock, label: "Timely Delivery" },
                                { icon: ShieldCheck, label: "Client Trust" },
                                { icon: Lightbulb, label: "Sustainability" },
                                { icon: TrendingUp, label: "Value Engineering" },
                                { icon: Repeat, label: "Repeat Customers" },
                            ].map((p) => (
                                <motion.div
                                    key={p.label}
                                    variants={{ hidden: { opacity: 0, y: 30, scale: 0.9 }, show: { opacity: 1, y: 0, scale: 1, transition: { duration: 0.5 } } }}
                                    whileHover={{ y: -8 }}
                                    className="group rounded-2xl border border-white/10 bg-white/5 p-5 text-center backdrop-blur-sm transition-colors hover:border-accent/60 hover:bg-white/10"
                                >
                                    <div className="mx-auto mb-3 grid h-14 w-14 place-items-center rounded-xl bg-accent/15 text-accent transition-all duration-300 group-hover:bg-accent group-hover:text-accent-foreground group-hover:rotate-6">
                                        <p.icon className="h-7 w-7" />
                                    </div>
                                    <div className="text-sm font-semibold">{p.label}</div>
                                </motion.div>
                            ))}
                        </motion.div>

                        {/* repeat customers share */}
                        <motion.div
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: false, margin: "-60px" }}
                            transition={{ duration: 0.7 }}
                            className="mb-10 grid items-center gap-8 rounded-2xl border border-white/10 bg-white/5 p-6 backdrop-blur-sm md:grid-cols-[auto_1fr] md:p-10"
                        >
                            <motion.div initial="hidden" whileInView="show" viewport={{ once: false, margin: "-60px" }} className="relative mx-auto h-52 w-52">
                                <svg viewBox="0 0 120 120" className="h-full w-full -rotate-90" role="img" aria-label="80% repeat customers, 20% new customers">
                                    <circle cx="60" cy="60" r="48" fill="none" stroke="hsl(var(--accent) / 0.25)" strokeWidth="16" />
                                    <motion.circle
                                        cx="60" cy="60" r="48" fill="none" stroke="hsl(var(--accent))" strokeWidth="16" strokeLinecap="round"
                                        strokeDasharray={2 * Math.PI * 48}
                                        variants={{ hidden: { strokeDashoffset: 2 * Math.PI * 48 }, show: { strokeDashoffset: 2 * Math.PI * 48 * 0.2, transition: { duration: 1.4, ease: "easeOut" } } }}
                                    />
                                </svg>
                                <div className="absolute inset-0 flex flex-col items-center justify-center">
                                    <span className="text-4xl font-extrabold text-accent"><CountUp value="80%" /></span>
                                    <span className="text-xs font-semibold uppercase tracking-wider text-primary-foreground/70">Repeat</span>
                                </div>
                            </motion.div>
                            <div>
                                <h3 className="mb-6 text-2xl font-bold">Our Customer Mix</h3>
                                {[
                                    { label: "Repeat Customers", pct: 80, bar: "bg-accent" },
                                    { label: "New Additions", pct: 20, bar: "bg-white/70" },
                                ].map((r, i) => (
                                    <div key={r.label} className="mb-5 last:mb-0">
                                        <div className="mb-2 flex justify-between text-sm font-semibold">
                                            <span>{r.label}</span>
                                            <span>{r.pct}%</span>
                                        </div>
                                        <div className="h-3 overflow-hidden rounded-full bg-white/10">
                                            <motion.div
                                                initial={{ width: 0 }}
                                                whileInView={{ width: `${r.pct}%` }}
                                                viewport={{ once: false, margin: "-60px" }}
                                                transition={{ duration: 1.2, delay: 0.2 + i * 0.2, ease: "easeOut" }}
                                                className={`h-full rounded-full ${r.bar}`}
                                            />
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </motion.div>

                        {/* what sets us apart */}
                        <div className="border-t border-white/10 pt-10">
                            <motion.p
                                initial={{ opacity: 0, y: 24 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: false, margin: "-60px" }}
                                transition={{ duration: 0.7 }}
                                className="text-center text-xl md:text-2xl font-semibold leading-snug max-w-3xl mx-auto mb-10"
                            >
                                Sai Balaji stands apart for{" "}
                                <span className="text-accent">quality, timely delivery, client trust, sustainability</span> and{" "}
                                <span className="text-accent">value engineering</span>.
                            </motion.p>

                            <motion.div
                                initial="hidden"
                                whileInView="show"
                                viewport={{ once: false, margin: "-60px" }}
                                variants={{ hidden: {}, show: { transition: { staggerChildren: 0.15 } } }}
                                className="grid gap-6 md:grid-cols-3"
                            >
                                {[
                                    { icon: Factory, title: "Integrated In-House Capabilities", text: "Design, manufacturing and execution under one roof for better control of quality and schedule." },
                                    { icon: Wrench, title: "Strong Technical Expertise", text: "Experienced engineers and specialists across electrical, mechanical, plumbing and low-current systems." },
                                    { icon: Handshake, title: "Repeat Business from Leading Developers", text: "Long-standing relationships built on trust, with most of our work coming from returning clients." },
                                ].map((c) => (
                                    <motion.div
                                        key={c.title}
                                        variants={{ hidden: { opacity: 0, y: 30 }, show: { opacity: 1, y: 0, transition: { duration: 0.6 } } }}
                                        whileHover={{ y: -6 }}
                                        className="relative overflow-hidden rounded-2xl border border-white/10 bg-white/5 p-7 backdrop-blur-sm transition-colors hover:border-accent/60"
                                    >
                                        <span className="absolute left-0 top-0 h-1 w-full bg-gradient-to-r from-accent to-transparent" />
                                        <div className="mb-4 grid h-12 w-12 place-items-center rounded-xl bg-accent/15 text-accent">
                                            <c.icon className="h-6 w-6" />
                                        </div>
                                        <h4 className="mb-2 text-lg font-bold">{c.title}</h4>
                                        <p className="text-sm leading-relaxed text-primary-foreground/75">{c.text}</p>
                                    </motion.div>
                                ))}
                            </motion.div>

                            <motion.div
                                initial={{ opacity: 0, y: 24 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: false, margin: "-60px" }}
                                transition={{ duration: 0.7, delay: 0.2 }}
                                className="mt-10 flex flex-col items-center gap-4 rounded-2xl bg-gradient-to-r from-accent/25 via-accent/10 to-accent/25 border border-accent/30 p-6 text-center md:flex-row md:text-left md:gap-6 md:p-8"
                            >
                                <MapPin className="h-10 w-10 shrink-0 text-accent" />
                                <p className="text-lg md:text-xl leading-relaxed">
                                    We deliver <strong className="text-accent">coordinated, reliable and high-performance</strong> engineering solutions across India.
                                </p>
                            </motion.div>
                        </div>
                    </div>
                </div>
            </section>


        </div>
    );
};

export default AboutCompany;
