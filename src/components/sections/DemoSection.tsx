import Link from "next/link";

export default function DemoSection() {
    return (
        <section
            className="min-h-screen relative overflow-hidden flex items-center py-24"
            id="demo"
            data-scroll-section
        >
            <video
                autoPlay
                loop
                muted
                playsInline
                className="video-bg scale-100 opacity-40"
            >
                <source
                    src="/assets/Video Background/194ee3f46f9551e70078ad782faee8ab.mp4"
                    type="video/mp4"
                />
            </video>
            <div className="absolute inset-0 bg-gradient-to-r from-black via-black/90 to-transparent"></div>

            <div className="relative z-10 px-8 md:px-24 w-full grid md:grid-cols-2 gap-16 items-center">
                <div>
                    <h2 className="text-6xl md:text-8xl font-display font-bold leading-none mb-8">
                        FUTURE <br />{" "}
                        <span className="text-transparent bg-clip-text bg-gradient-to-r from-neon-cyan to-cyber-purple">
                            PROOF
                        </span>
                        <br />
                        NOW
                    </h2>
                    <p className="text-xl text-slate-300 max-w-md mb-8">
                        Experience our generative engine in real-time. Book a personalized
                        demo to see how we can transform your data stack.
                    </p>
                    <Link href="#contact" className="btn-cyber border-none">
                        SCHEDULE DEMO
                    </Link>
                </div>

                <div className="grid grid-cols-2 gap-4">
                    <div className="p-8 border border-white/10 bg-black/40 backdrop-blur-md hover:border-neon-cyan hover:bg-white/5 transition-all group cursor-pointer rounded-xl">
                        <div className="text-neon-cyan mb-4 text-2xl">01</div>
                        <h3 className="text-xl font-bold mb-2 text-white">Audit</h3>
                        <p className="text-xs text-slate-400 mb-4">
                            Full infrastructure analysis
                        </p>
                        <span className="text-xs font-mono uppercase opacity-0 group-hover:opacity-100 transition-opacity text-neon-cyan">
                            View Details -&gt;
                        </span>
                    </div>
                    <div className="p-8 border border-white/10 bg-black/40 backdrop-blur-md hover:border-neon-cyan hover:bg-white/5 transition-all group cursor-pointer rounded-xl">
                        <div className="text-neon-cyan mb-4 text-2xl">02</div>
                        <h3 className="text-xl font-bold mb-2 text-white">Strategy</h3>
                        <p className="text-xs text-slate-400 mb-4">Custom AI roadmap</p>
                        <span className="text-xs font-mono uppercase opacity-0 group-hover:opacity-100 transition-opacity text-neon-cyan">
                            View Details -&gt;
                        </span>
                    </div>
                    <div className="p-8 border border-white/10 bg-black/40 backdrop-blur-md hover:border-neon-cyan hover:bg-white/5 transition-all group cursor-pointer rounded-xl">
                        <div className="text-neon-cyan mb-4 text-2xl">03</div>
                        <h3 className="text-xl font-bold mb-2 text-white">Build</h3>
                        <p className="text-xs text-slate-400 mb-4">
                            Deployment & Integration
                        </p>
                        <span className="text-xs font-mono uppercase opacity-0 group-hover:opacity-100 transition-opacity text-neon-cyan">
                            View Details -&gt;
                        </span>
                    </div>
                    <div className="p-8 border border-white/10 bg-black/40 backdrop-blur-md hover:border-neon-cyan hover:bg-white/5 transition-all group cursor-pointer rounded-xl">
                        <div className="text-neon-cyan mb-4 text-2xl">04</div>
                        <h3 className="text-xl font-bold mb-2 text-white">Scale</h3>
                        <p className="text-xs text-slate-400 mb-4">Global redundancy</p>
                        <span className="text-xs font-mono uppercase opacity-0 group-hover:opacity-100 transition-opacity text-neon-cyan">
                            View Details -&gt;
                        </span>
                    </div>
                </div>
            </div>
        </section>
    );
}
