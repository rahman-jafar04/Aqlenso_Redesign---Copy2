"use client";

import { useState, useRef } from "react";
import gsap from "gsap";

const tracks = [
    {
        id: "01",
        icon: "▶",
        title: "AI Courses",
        description:
            "Structured on-demand courses covering machine learning fundamentals, neural networks, LLMs, and applied AI engineering — built for both beginners and advanced practitioners.",
        level: "All Levels",
        duration: "Self-Paced",
    },
    {
        id: "02",
        icon: "⚡",
        title: "AI Bootcamps",
        description:
            "Intensive, cohort-based programs that take you from concept to deployment in accelerated cycles. Real projects, real mentorship, real outcomes.",
        level: "Intermediate",
        duration: "8–12 Weeks",
    },
    {
        id: "03",
        icon: "◉",
        title: "Prompt Engineering",
        description:
            "Master the language of AI. Learn systematic prompt design, chain-of-thought reasoning, and advanced techniques to unlock the full power of large language models.",
        level: "Beginner–Advanced",
        duration: "4 Weeks",
    },
    {
        id: "04",
        icon: "✦",
        title: "AI for Businesses",
        description:
            "Practical AI literacy and implementation strategy for teams and executives. Learn how to identify AI opportunities, evaluate tools, and lead AI transformation initiatives.",
        level: "Business Leaders",
        duration: "2–4 Weeks",
    },
    {
        id: "05",
        icon: "⬡",
        title: "Resources & Tools",
        description:
            "Curated libraries of AI templates, prompt toolkits, automation blueprints, datasets, and developer resources — continuously updated by the Aqlenso research team.",
        level: "All Levels",
        duration: "Ongoing",
    },
];

export default function AcademySection() {
    const [hoveredId, setHoveredId] = useState<string | null>(null);
    const rowsRef = useRef<(HTMLDivElement | null)[]>([]);

    const handleMouseEnter = (index: number) => {
        const el = rowsRef.current[index];
        if (!el) return;
        gsap.to(el, { x: 6, duration: 0.3, ease: "power2.out" });
    };

    const handleMouseLeave = (index: number) => {
        const el = rowsRef.current[index];
        if (!el) return;
        gsap.to(el, { x: 0, duration: 0.5, ease: "elastic.out(1, 0.4)" });
        setHoveredId(null);
    };

    return (
        <section className="academy-section" id="academy" data-scroll-section>
            <div className="academy-inner">
                {/* Header */}
                <div className="py-24 px-6 text-center">
                    <h2 className="text-xs font-mono tracking-[0.3em] uppercase mb-4 text-neon-cyan">
                        AI Learning Platform
                    </h2>
                    <p className="text-5xl md:text-7xl font-display uppercase leading-tight text-white mb-4">
                        Aqlenso Academy
                    </p>
                    <div className="h-1 w-24 bg-neon-cyan mx-auto mb-8" />
                    <p className="text-slate-400 text-base md:text-lg max-w-2xl mx-auto leading-relaxed">
                        Training developers and businesses to build, deploy, and scale AI systems.
                        From foundational courses to advanced bootcamps — we develop the next generation
                        of AI practitioners and AI-native organizations.
                    </p>
                </div>

                {/* Learning Tracks */}
                <div className="academy-tracks px-6 md:px-24 max-w-[1400px] mx-auto pb-24">
                    {tracks.map((track, index) => (
                        <div
                            key={track.id}
                            ref={(el) => { rowsRef.current[index] = el; }}
                            className={`academy-track-row ${hoveredId === track.id ? "active" : ""}`}
                            onMouseEnter={() => { handleMouseEnter(index); setHoveredId(track.id); }}
                            onMouseLeave={() => handleMouseLeave(index)}
                        >
                            <div className="academy-track-number">{track.id}</div>

                            <div className="academy-track-icon">{track.icon}</div>

                            <div className="academy-track-content">
                                <h3 className="text-xl md:text-2xl font-display font-bold text-white mb-1">
                                    {track.title}
                                </h3>
                                <p className="text-slate-400 text-sm leading-relaxed max-w-xl">
                                    {track.description}
                                </p>
                            </div>

                            <div className="academy-track-meta">
                                <span className="academy-meta-badge">{track.level}</span>
                                <span className="academy-meta-badge">{track.duration}</span>
                            </div>

                            <div className="academy-track-arrow">→</div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
