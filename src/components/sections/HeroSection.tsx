"use client";

import { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

if (typeof window !== "undefined") {
    gsap.registerPlugin(ScrollTrigger);
}

export default function HeroSection() {
    const container = useRef(null);

    useGSAP(
        () => {
            const tl = gsap.timeline();
            tl.from(".reveal-text", {
                y: 100,
                opacity: 0,
                duration: 1.5,
                stagger: 0.2,
                ease: "power4.out",
                delay: 0.2,
            }).to(
                ".reveal-sub",
                { opacity: 1, duration: 1, ease: "power2.out" },
                "-=0.5"
            );

            gsap.to(".video-bg", {
                scrollTrigger: {
                    trigger: "header",
                    start: "top top",
                    end: "bottom top",
                    scrub: true,
                },
                yPercent: 50,
                scale: 1.2,
            });
        },
        { scope: container }
    );

    return (
        <header
            ref={container}
            className="relative w-full h-screen flex flex-col justify-center items-center overflow-hidden"
            data-scroll-section
        >
            <div className="absolute inset-0 z-0">
                <video
                    autoPlay
                    loop
                    muted
                    playsInline
                    className="video-bg scale-110"
                    data-scroll
                    data-scroll-speed="-2"
                >
                    <source
                        src="/assets/Video Background/bef7cf1287d771c7e45b7a5f9aed7569.mp4"
                        type="video/mp4"
                    />
                </video>
                <div className="absolute inset-0 hero-overlay"></div>
            </div>

            <div className="z-10 text-center mix-blend-difference text-white">
                <h1
                    className="text-[10vw] leading-[0.85] font-bold tracking-tighter premium-glow"
                    id="hero-text"
                >
                    <span className="block overflow-hidden">
                        <span className="block reveal-text">Generative</span>
                    </span>
                    <span className="block overflow-hidden">
                        <span className="block reveal-text text-neon-cyan">
                            Intelligence
                        </span>
                    </span>
                </h1>
                <p className="mt-8 text-lg md:text-xl font-mono uppercase tracking-[0.2em] opacity-0 reveal-sub">
                    Architecting the impossible
                </p>
            </div>
        </header>
    );
}
