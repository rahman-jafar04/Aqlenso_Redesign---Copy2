"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import gsap from "gsap";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import { labsData } from "@/data/labs";

export default function LabsPage() {
    const [activeTab, setActiveTab] = useState("All");

    const categories = ["All", ...Array.from(new Set(labsData.map((lab) => lab.category)))];

    const filteredLabs =
        activeTab === "All"
            ? labsData
            : labsData.filter((lab) => lab.category === activeTab);

    const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
        const card = e.currentTarget;
        const rect = card.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;
        const centerX = rect.width / 2;
        const centerY = rect.height / 2;
        const rotateX = (centerY - y) / 15;
        const rotateY = (x - centerX) / 15;

        gsap.to(card, {
            rotateX: rotateX,
            rotateY: rotateY,
            scale: 1.03,
            duration: 0.4,
            ease: "power2.out",
        });
    };

    const handleMouseLeave = (e: React.MouseEvent<HTMLDivElement>) => {
        const card = e.currentTarget;
        gsap.to(card, {
            rotateX: 0,
            rotateY: 0,
            scale: 1,
            duration: 0.6,
            ease: "elastic.out(1, 0.3)",
        });
    };

    const handleTabClick = (category: string) => {
        setActiveTab(category);
        // Add a simple fade animation for the content
        gsap.fromTo(
            ".labs-grid-container",
            { opacity: 0, y: 20 },
            { opacity: 1, y: 0, duration: 0.5, ease: "power2.out" }
        );
    };

    return (
        <>
            <Header />
            <main className="pt-32 pb-24 min-h-screen bg-deep-space relative overflow-hidden">
                {/* Background Overlay */}
                <div className="absolute inset-0 z-0 pointer-events-none">
                    <div className="absolute top-0 right-0 w-full h-[50vh] bg-gradient-to-b from-neon-cyan/5 to-transparent blur-3xl rounded-full transform -translate-y-1/2"></div>
                </div>

                <div className="px-8 md:px-24 mb-12 max-w-[1400px] mx-auto relative z-10 text-center md:text-left">
                    <Link
                        href="/#portfolio"
                        className="text-neon-cyan text-xs font-mono uppercase tracking-widest hover:text-white transition-colors mb-6 inline-block"
                    >
                        ← Back to Home
                    </Link>
                    <h1 className="text-4xl md:text-7xl font-display uppercase leading-tight text-white">
                        Innovation <br />
                        <span className="text-white/20">Directory</span>
                    </h1>
                    <p className="mt-4 text-slate-400 max-w-xl font-mono text-sm">
                        Explore our complete portfolio of research and development initiatives segmented by industry and technical vertical.
                    </p>
                </div>

                {/* Tabs */}
                <div className="px-8 md:px-24 mb-16 max-w-[1400px] mx-auto relative z-10">
                    <div className="flex flex-wrap gap-3 border-b border-white/10 pb-4">
                        {categories.map((category) => (
                            <button
                                key={category}
                                onClick={() => handleTabClick(category)}
                                className={`px-5 py-2 rounded-full font-mono text-xs uppercase tracking-wider transition-all duration-300 ${activeTab === category
                                        ? "bg-neon-cyan text-black font-bold shadow-[0_0_15px_rgba(0,243,255,0.4)]"
                                        : "bg-white/5 text-slate-400 hover:bg-white/10 hover:text-white"
                                    }`}
                            >
                                {category}
                            </button>
                        ))}
                    </div>
                </div>

                {/* Labs Grid */}
                <div className="labs-grid-container px-8 md:px-24 max-w-[1400px] mx-auto relative z-10">
                    {filteredLabs.length === 0 ? (
                        <div className="text-center py-20 text-slate-500 font-mono">
                            [NO DATA FOUND FOR CATEGORY]
                        </div>
                    ) : (
                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                            {filteredLabs.map((item) => (
                                <div
                                    key={item.id}
                                    className="relative overflow-hidden rounded-2xl bg-[#0a0a0a] border border-white/5 transition-all duration-500 cursor-pointer h-[400px] group"
                                    onMouseMove={handleMouseMove}
                                    onMouseLeave={handleMouseLeave}
                                    style={{ transformStyle: "preserve-3d" }}
                                >
                                    <Image
                                        src={item.image}
                                        alt={item.title}
                                        fill
                                        className="object-cover opacity-60 filter grayscale-[80%] transition-all duration-800 group-hover:opacity-80 group-hover:grayscale-0 group-hover:scale-105"
                                    />
                                    <div className="absolute inset-0 p-8 flex flex-col justify-end bg-gradient-to-t from-black/95 via-black/40 to-transparent z-10">
                                        <span className="text-neon-cyan font-mono text-[10px] tracking-widest mb-3 block opacity-70">
                                            {item.tag}
                                        </span>
                                        <h4 className="text-2xl font-display font-bold text-white mb-2">
                                            {item.title}
                                        </h4>
                                        {item.description && (
                                            <p className="text-slate-400 text-sm mb-6 line-clamp-2">
                                                {item.description}
                                            </p>
                                        )}
                                        <button className="bg-white text-black font-display text-[9px] font-bold tracking-[0.1em] py-2 px-6 rounded-sm w-fit transition-all duration-300 hover:bg-neon-cyan hover:-translate-y-1 hover:shadow-[0_0_20px_rgba(0,243,255,0.4)]">
                                            EXPLORE
                                        </button>
                                    </div>
                                </div>
                            ))}
                        </div>
                    )}
                </div>
            </main>
            <Footer />
        </>
    );
}
