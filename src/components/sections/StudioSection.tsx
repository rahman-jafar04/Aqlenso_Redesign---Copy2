"use client";

import { useRef } from "react";
import gsap from "gsap";

const services = [
    {
        id: "01",
        icon: "✦",
        title: "AI Creative Studio",
        subtitle: "Brand Intelligence",
        description:
            "AI-powered branding systems, generative content pipelines, and marketing automation engines that operate at scale — converting creative vision into high-velocity output.",
        tags: ["AI Branding", "Content Creation", "Marketing Automation"],
        accent: "#00f3ff",
    },
    {
        id: "02",
        icon: "◈",
        title: "AI Agents & Chatbots",
        subtitle: "Autonomous Intelligence",
        description:
            "Deploy intelligent conversational agents for customer support, AI sales assistants, and multi-step automation bots that integrate seamlessly into your existing infrastructure.",
        tags: ["Support Bots", "AI Sales Agents", "Automation Pipelines"],
        accent: "#bd00ff",
    },
    {
        id: "03",
        icon: "⬡",
        title: "AI Business Systems",
        subtitle: "Operational Command",
        description:
            "AI-powered CRM platforms, executive management dashboards, and intelligent workflow automation that transforms operational complexity into strategic clarity.",
        tags: ["AI CRM", "Management Dashboards", "Workflow Automation"],
        accent: "#00f3ff",
    },
];

export default function StudioSection() {
    const cardsRef = useRef<(HTMLDivElement | null)[]>([]);

    const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>, index: number) => {
        const card = cardsRef.current[index];
        if (!card) return;
        const rect = card.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;
        const centerX = rect.width / 2;
        const centerY = rect.height / 2;
        const rotateX = (centerY - y) / 20;
        const rotateY = (x - centerX) / 20;

        gsap.to(card, {
            rotateX,
            rotateY,
            duration: 0.4,
            ease: "power2.out",
            transformStyle: "preserve-3d",
        });
    };

    const handleMouseLeave = (index: number) => {
        const card = cardsRef.current[index];
        if (!card) return;
        gsap.to(card, {
            rotateX: 0,
            rotateY: 0,
            duration: 0.8,
            ease: "elastic.out(1, 0.3)",
        });
    };

    return (
        <section className="studio-section" id="studio" data-scroll-section>
            {/* Background grid overlay */}
            <div className="studio-grid-bg" aria-hidden="true" />

            <div className="studio-inner">
                {/* Header */}
                <div className="py-24 px-6 text-center">
                    <h2 className="text-xs font-mono tracking-[0.3em] uppercase mb-4 text-neon-cyan">
                        Creative Intelligence Division
                    </h2>
                    <p className="text-5xl md:text-7xl font-display uppercase leading-tight text-white mb-4">
                        Aqlenso Studio
                    </p>
                    <div className="h-1 w-24 bg-neon-cyan mx-auto mb-8" />
                    <p className="text-slate-400 text-base md:text-lg max-w-2xl mx-auto leading-relaxed">
                        Aqlenso Studio combines creativity with artificial intelligence to build scalable digital
                        products and automated business systems — turning ideas into intelligent, revenue-generating machines.
                    </p>
                </div>

                {/* Service Cards */}
                <div className="studio-cards-grid">
                    {services.map((service, index) => (
                        <div
                            key={service.id}
                            ref={(el) => { cardsRef.current[index] = el; }}
                            className="studio-card"
                            onMouseMove={(e) => handleMouseMove(e, index)}
                            onMouseLeave={() => handleMouseLeave(index)}
                        >
                            {/* Top accent line */}
                            <div className="studio-card-accent-line" />

                            <div className="studio-card-inner">
                                <div className="flex items-start justify-between mb-6">
                                    <span className="studio-card-icon">{service.icon}</span>
                                    <span className="font-mono text-xs text-white/20 tracking-widest">{service.id}</span>
                                </div>

                                <span className="block font-mono text-[10px] tracking-[0.3em] text-neon-cyan uppercase mb-2">
                                    {service.subtitle}
                                </span>
                                <h3 className="text-2xl md:text-3xl font-display font-bold text-white mb-4">
                                    {service.title}
                                </h3>
                                <p className="text-slate-400 text-sm leading-relaxed mb-6">
                                    {service.description}
                                </p>

                                {/* Tags */}
                                <div className="flex flex-wrap gap-2 mt-auto">
                                    {service.tags.map((tag) => (
                                        <span key={tag} className="studio-tag">
                                            {tag}
                                        </span>
                                    ))}
                                </div>
                            </div>

                            {/* Hover glow */}
                            <div className="studio-card-glow" aria-hidden="true" />
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
