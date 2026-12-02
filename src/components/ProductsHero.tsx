
import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronRight } from 'lucide-react';
import { Button } from '@/components/ui/button';

// Product Data - Matches the specific 3 categories requested
export const productsData = [
    {
        id: 1,
        title: "Smart Electrical Panels",
        category: "Control & Automation",
        subtitle: "Low Voltage Panel Boards",
        description: "A complete range of Low Voltage panel boards for commercial, residential, institutional and industrial projects. The switchboard design is type-tested at CPRI as per IEC 61439, with ratings up to 5000 A (6300 A on request), and every Smart Panel carries a QR code for instant access to drawings, test reports and guides.",
        image: "/Products/panels-lineup.webp",
        gallery: ["/Products/panel-internals.webp", "/Products/panel-front.webp", "/Products/panel-metering.webp"],
        details: [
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
            "Control & Relay Panels (C&R)"
        ]
    },
    {
        id: 2,
        title: "Cable Management System",
        category: "Infrastructure",
        subtitle: "Organized Cabling Solutions",
        description: "Perforated cable trays, ladder-type cable trays and raceways made in mild steel or pre-galvanised sheet, with hot-dip galvanised, pre-galvanised or powder-coated finish and widths up to 1200 mm. Manufactured to IS 1079:1973 and IS 513:1994 steel sheet standards.",
        image: "/Products/tray-tee.webp",
        gallery: ["/Products/tray-bends.webp", "/Products/tray-elbow.webp"],
        details: [
            "Perforated Cable Tray",
            "Ladder Type Cable Tray",
            "Race Ways",
            "Mild Steel or Pre-Galvanised Sheet",
            "Hot-Dip Galvanised, Pre-Galvanised or Powder-Coated Finish",
            "Widths up to 1200 mm"
        ]
    },
    {
        id: 3,
        title: "Busways & Rising Mains",
        category: "Power Distribution",
        subtitle: "Efficient Power Transmission",
        description: "Bus duct systems for reliable power transmission, from 25 A lighting bus ducts up to 6300 A LV bus duct systems. A compact and flexible alternative to traditional cabling for high-current distribution, supplied together with panels and trays as a complete low-voltage package.",
        image: "/Products/Busways.png",
        gallery: [] as string[],
        details: [
            "Air Insulated Bus Ducts",
            "Conventional Bus Duct",
            "Sandwich Bus Duct",
            "Lighting Bus Duct from 25 A",
            "LV Bus Duct Systems up to 6300 A"
        ]
    }
];

export const ProductsHero = () => {
    const [activeIndex, setActiveIndex] = useState(0);

    useEffect(() => {
        const interval = setInterval(() => {
            setActiveIndex((current) => (current + 1) % productsData.length);
        }, 6000);
        return () => clearInterval(interval);
    }, []);

    const handleManualChange = (index: number) => {
        setActiveIndex(index);
    };

    const currentProduct = productsData[activeIndex];

    return (
        <section className="relative h-[50vh] min-h-[380px] max-h-[460px] w-full bg-background overflow-hidden flex flex-col md:flex-row">
            {/* Background Image with Overlay */}
            <div className="absolute inset-0 z-0">
                <AnimatePresence mode='wait'>
                    <motion.div
                        key={activeIndex}
                        initial={{ opacity: 0, scale: 1.1 }}
                        animate={{ opacity: 1, scale: 1 }}
                        exit={{ opacity: 0 }}
                        transition={{ duration: 1.2, ease: "circOut" }}
                        className="absolute inset-0"
                    >
                        <div
                            className="absolute inset-0 bg-cover bg-center transition-transform duration-[10s]"
                            style={{ backgroundImage: `url(${currentProduct.image})` }}
                        />
                        {/* Premium Overlay Gradients */}
                        <div className="absolute inset-0 bg-gradient-to-r from-[#0a0a0a]/95 via-[#0a0a0a]/70 to-transparent" />
                        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-[#0a0a0a]/80" />
                    </motion.div>
                </AnimatePresence>
            </div>

            {/* Left Navigation (Numbers) */}
            <div className="relative z-20 w-full md:w-32 flex md:flex-col items-center justify-center gap-4 p-4 hidden md:flex border-r border-white/5 bg-black/20 backdrop-blur-sm">
                <div className="flex-1 flex flex-col justify-center gap-4">
                    {productsData.map((product, index) => (
                        <button
                            key={product.id}
                            onClick={() => handleManualChange(index)}
                            className="group relative flex items-center justify-center w-full py-2"
                        >
                            <div className="absolute -right-4 top-1/2 -translate-y-1/2 w-1 h-0 bg-accent transition-all duration-300 opacity-0 group-hover:h-8 group-hover:opacity-100"
                                style={{ height: activeIndex === index ? '32px' : '', opacity: activeIndex === index ? 1 : '' }}
                            />

                            <span className={`text-xl font-mono transition-all duration-500 ${activeIndex === index ? 'text-accent font-bold scale-125' : 'text-white/40 group-hover:text-white/70'}`}>
                                0{index + 1}
                            </span>
                        </button>
                    ))}
                </div>
            </div>

            {/* Mobile Navigation (Dots) */}
            <div className="absolute bottom-6 left-0 right-0 z-20 flex justify-center gap-3 md:hidden">
                {productsData.map((_, index) => (
                    <button
                        key={index}
                        onClick={() => handleManualChange(index)}
                        className={`h-1.5 rounded-full transition-all duration-300 ${activeIndex === index ? 'bg-accent w-8' : 'bg-white/30 w-2'}`}
                    />
                ))}
            </div>

            {/* Main Content */}
            <div className="relative z-10 flex-1 flex flex-col justify-center px-6 md:px-16 lg:px-24 py-6">
                <AnimatePresence mode='wait'>
                    <motion.div
                        key={activeIndex}
                        initial={{ opacity: 0, x: 100 }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, x: -100 }}
                        transition={{ duration: 0.6, ease: "easeOut" }}
                        className="max-w-4xl"
                    >
                        {/* Category Label */}
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.3 }}
                            className="flex items-center gap-3 mb-3"
                        >
                            <span className="h-0.5 w-12 bg-accent shadow-[0_0_10px_rgba(255,165,0,0.5)]" />
                            <span className="text-accent uppercase tracking-[0.2em] text-sm font-bold shadow-black drop-shadow-md">
                                {currentProduct.category}
                            </span>
                        </motion.div>

                        {/* Title */}
                        <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold text-white mb-1 leading-tight tracking-tight drop-shadow-lg">
                            {currentProduct.title}
                        </h1>
                        <h2 className="text-base md:text-xl text-white/70 font-light mb-3 font-sans">
                            {currentProduct.subtitle}
                        </h2>

                        {/* Description - Shortened for Hero */}
                        <p className="text-sm md:text-base text-white/80 mb-4 max-w-2xl leading-relaxed border-l-2 border-white/10 pl-5 line-clamp-2">
                            {currentProduct.description}
                        </p>

                        {/* CTA Buttons */}
                        <motion.div
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            transition={{ delay: 0.8 }}
                            className="flex flex-wrap gap-4"
                        >
                            <Button
                                size="default"
                                onClick={() => {
                                    const element = document.getElementById(`product-${currentProduct.id}`);
                                    element?.scrollIntoView({ behavior: 'smooth' });
                                }}
                                className="bg-accent hover:bg-accent/80 text-white rounded-full px-6 py-2 text-sm shadow-[0_0_20px_rgba(255,165,0,0.3)] hover:shadow-[0_0_30px_rgba(255,165,0,0.5)] transition-all"
                            >
                                Explore Range <ChevronRight className="ml-2 w-5 h-5" />
                            </Button>
                        </motion.div>
                    </motion.div>
                </AnimatePresence>
            </div>

            {/* Aesthetic Decoration */}
            <div className="absolute right-0 bottom-0 w-1/3 h-1/3 bg-gradient-to-t from-accent/10 to-transparent blur-3xl pointer-events-none" />
        </section>
    );
};
