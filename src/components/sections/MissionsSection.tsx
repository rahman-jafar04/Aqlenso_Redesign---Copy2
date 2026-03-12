"use client";

import { useState } from "react";
import Image from "next/image";
import gsap from "gsap";

type Mission = {
    id: number;
    tag: string;
    title: string;
    description: string;
    image: string;
    hiddenFromStart: boolean;
};

const missionsData: Mission[] = [
    {
        id: 1,
        tag: "01_SYNTHESIS",
        title: "AI Product Development",
        description:
            "Precision engineering of MVPs and Proof of Concepts to accelerate market entry.",
        image:
            "/assets/Mobile App/Chip Photos - Download Free High-Quality Pictures _ Freepik.jpg",
        hiddenFromStart: false,
    },
    {
        id: 2,
        tag: "02_STRATEGY",
        title: "AI Consulting",
        description:
            "Strategic roadmapping and architectural advisory for enterprise AI ecosystems.",
        image: "/assets/AI consulting/consulting.jpg",
        hiddenFromStart: false,
    },
    {
        id: 3,
        tag: "03_VITALITY",
        title: "AI Healthcare",
        description:
            "Predictive diagnostics and patient care optimization powered by neural analysis.",
        image:
            "/assets/healthcare/AI in Healthcare _ How Artificial Intelligence is Transforming Medicine #ai #healthcare.jpg",
        hiddenFromStart: true,
    },
    {
        id: 4,
        tag: "04_COGNITION",
        title: "Data Insights",
        description:
            "Transforming high-velocity raw data into dominant and actionable market intelligence.",
        image: "/assets/data analytics/download.jpg",
        hiddenFromStart: false,
    },
    {
        id: 5,
        tag: "05_EVOLUTION",
        title: "Digital Transformation",
        description:
            "Re-engineering legacy systems into autonomous, AI-driven cloud infrastructures.",
        image:
            "/assets/cloud computing/Futuristic Cloud Computing Concept_ AI, Big Data & Technology Innovation, cloud computing concept Stock Photo _ Adobe Stock.jpg",
        hiddenFromStart: true,
    },
    {
        id: 6,
        tag: "06_CAPITAL",
        title: "Fintech Platforms",
        description:
            "Decentralized finance systems and high-throughput algorithmic trading cores.",
        image:
            "/assets/Fintech/My Top 3 Cryptocurrencies to Buy Right Now _ The Motley Fool.jpg",
        hiddenFromStart: true,
    },
    {
        id: 7,
        tag: "07_ACADEMY",
        title: "Next-Gen Edutech",
        description:
            "Adaptive learning algorithms and immersive AI tutors for global education scale.",
        image:
            "/assets/edutech/Unlocking New Horizons_ AI Applications Revolutionize Education.jpg",
        hiddenFromStart: true,
    },
];

export default function MissionsSection() {
    const [showAll, setShowAll] = useState(false);
    const [selectedMission, setSelectedMission] = useState<Mission | null>(null);

    const openModal = (mission: Mission) => {
        setSelectedMission(mission);
        setTimeout(() => {
            gsap.fromTo(
                ".modal-3d-block",
                { opacity: 0, rotateX: 30, z: -100 },
                { opacity: 1, rotateX: 10, z: 50, duration: 0.8, ease: "power4.out" }
            );
        }, 10);
    };

    const closeModal = () => {
        gsap.to(".modal-3d-block", {
            opacity: 0,
            rotateX: 30,
            z: -100,
            duration: 0.5,
            ease: "power2.in",
            onComplete: () => {
                setSelectedMission(null);
            },
        });
    };

    const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
        const card = e.currentTarget;
        const rect = card.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;
        const centerX = rect.width / 2;
        const centerY = rect.height / 2;
        const rotateX = (centerY - y) / 10;
        const rotateY = (x - centerX) / 10;

        gsap.to(card, {
            rotateX: rotateX,
            rotateY: rotateY,
            duration: 0.5,
            ease: "power2.out",
        });
    };

    const handleMouseLeave = (e: React.MouseEvent<HTMLDivElement>) => {
        const card = e.currentTarget;
        gsap.to(card, {
            rotateX: 0,
            rotateY: 0,
            duration: 0.8,
            ease: "elastic.out(1, 0.3)",
        });
    };

    return (
        <section className="missions-3d-section" id="work" data-scroll-section>
            {/* Detail Modal */}
            <div
                id="detail-modal"
                className={selectedMission ? "flex" : "hidden"}
            >
                <div className="modal-3d-block">
                    <div className="modal-close" onClick={closeModal}>
                        ✕
                    </div>
                    <div className="modal-content-inner">
                        <span
                            id="modal-tag"
                            className="text-neon-cyan font-mono text-xs tracking-[0.3em] mb-4 block"
                        >
                            TAG::{selectedMission?.tag}
                        </span>
                        <h2
                            id="modal-title"
                            className="text-4xl md:text-5xl font-display font-bold text-white mb-6"
                        >
                            {selectedMission?.title}
                        </h2>
                        <p
                            id="modal-description"
                            className="text-slate-400 text-lg leading-relaxed mb-8"
                        >
                            {selectedMission?.description}
                        </p>
                        <div className="h-px w-full bg-white/10 mb-8"></div>
                        <button
                            className="modal-close-btn btn-solid-mission"
                            onClick={closeModal}
                        >
                            INITIALIZE RETURN
                        </button>
                    </div>
                </div>
            </div>

            <div className="py-24 px-6 text-center">
                <h2 className="text-xs font-mono tracking-[0.3em] uppercase mb-4 text-neon-cyan">
                    The Core Matrix
                </h2>
                <p className="text-5xl md:text-7xl font-display uppercase leading-tight text-white mb-4">
                    Core Missions
                </p>
                <div className="h-1 w-24 bg-neon-cyan mx-auto"></div>
            </div>

            <div className="missions-3d-grid gap-y-12">
                {missionsData.map((mission) => (
                    <div
                        key={mission.id}
                        className={`mission-3d-card ${mission.hiddenFromStart && !showAll ? "mission-hidden" : "show"
                            }`}
                        onClick={() => openModal(mission)}
                        onMouseMove={handleMouseMove}
                        onMouseLeave={handleMouseLeave}
                    >
                        <Image
                            src={mission.image}
                            alt={mission.title}
                            fill
                            className="object-cover"
                        />
                        <div className="mission-3d-content">
                            <span className="text-neon-cyan font-mono text-[10px] tracking-widest mb-3 block">
                                {mission.tag}
                            </span>
                            <h3 className="text-2xl font-display font-bold text-white mb-2">
                                {mission.title}
                            </h3>
                            <p className="text-slate-400 text-xs leading-relaxed mb-4">
                                {mission.description}
                            </p>
                            <button className="btn-solid-mission py-2 px-6 text-[10px]">
                                READ MORE
                            </button>
                        </div>
                    </div>
                ))}
            </div>

            {!showAll && (
                <div className="text-center mt-16 mb-12">
                    <button
                        onClick={() => setShowAll(true)}
                        className="btn-cyber border-2 border-neon-cyan bg-transparent text-neon-cyan hover:bg-neon-cyan hover:text-black transition-all"
                    >
                        VIEW ALL MISSIONS
                    </button>
                </div>
            )}
        </section>
    );
}
