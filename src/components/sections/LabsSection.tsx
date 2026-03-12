"use client";

import Image from "next/image";
import Link from "next/link";
import gsap from "gsap";
import { labsData } from "@/data/labs";

export default function LabsSection() {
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

    return (
        <section className="labs-section" id="portfolio" data-scroll-section>
            <div className="px-8 md:px-24 mb-8 max-w-[1400px] mx-auto relative z-10 flex flex-col md:flex-row md:items-end justify-between gap-8">
                <div>
                    <h2 className="text-xs font-mono tracking-[0.3em] uppercase mb-4 text-neon-cyan">
                        Advanced R&amp;D Division
                    </h2>
                    <p className="text-5xl md:text-7xl font-display uppercase leading-tight text-white">
                        Aqlenso <br />
                        <span className="text-white/20">Labs</span>
                    </p>
                </div>
                <p className="text-slate-400 text-sm md:text-base max-w-md leading-relaxed md:text-right">
                    Aqlenso Labs focuses on advanced AI engineering, scalable infrastructure, 
                    and experimental technologies — pushing the boundaries of what intelligent 
                    systems can achieve.
                </p>
            </div>

            <div className="labs-grid relative z-10">
                {labsData.map((item) => (
                    <div
                        key={item.id}
                        className={`gallery-item ${item.className} group`}
                        onMouseMove={handleMouseMove}
                        onMouseLeave={handleMouseLeave}
                    >
                        <Image
                            src={item.image}
                            alt={item.title}
                            fill
                            className="object-cover"
                        />
                        <div className="gallery-item-content">
                            <span className="text-neon-cyan font-mono text-[10px] tracking-widest mb-2 block opacity-50">
                                {item.tag}
                            </span>
                            <h4
                                className={`${
                                    item.largeText
                                        ? "text-3xl md:text-5xl font-bold mb-2"
                                        : "text-xl md:text-2xl font-bold mb-1"
                                } font-display text-white`}
                            >
                                {item.title}
                            </h4>
                            {item.description && (
                                <p
                                    className={`${
                                        item.largeText
                                            ? "text-slate-400 max-w-sm text-sm mb-4"
                                            : "text-slate-400 text-xs mb-4"
                                    }`}
                                >
                                    {item.description}
                                </p>
                            )}
                            <Link href="/labs" className="mt-4 block w-fit">
                                <button
                                    className={`btn-solid-mission ${
                                        item.largeText
                                            ? "py-2 px-6 text-[10px]"
                                            : "py-1.5 px-4 text-[9px]"
                                    }`}
                                >
                                    EXPLORE
                                </button>
                            </Link>
                        </div>
                    </div>
                ))}
            </div>

            {/* View All Labs Button */}
            <div className="text-center mt-16 relative z-10 flex justify-center">
                <Link
                    href="/labs"
                    className="btn-cyber border-2 border-neon-cyan bg-transparent text-neon-cyan hover:bg-neon-cyan hover:text-black transition-all"
                >
                    VIEW ALL LABS
                </Link>
            </div>
        </section>
    );
}
