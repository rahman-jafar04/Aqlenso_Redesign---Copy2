import Image from "next/image";

export default function ContactSection() {
    return (
        <section className="contact-creative bg-black" id="contact" data-scroll-section>
            <div className="absolute inset-0">
                <Image
                    src="/assets/VR/download (1).jpg"
                    alt="Contact background"
                    fill
                    className="object-cover opacity-20 filter blur-sm scale-110"
                />
                <div className="absolute inset-0 bg-black/60"></div>
            </div>

            <div className="contact-glass relative z-10 mx-6">
                <div className="p-12 md:p-16 border-r border-white/10 bg-black/40 flex flex-col justify-between">
                    <div>
                        <h2 className="text-4xl md:text-5xl font-display font-bold mb-8 text-white">
                            Start The<br />
                            <span className="no-break">Transmission</span>
                        </h2>
                        <p className="text-slate-400 text-sm max-w-xs leading-relaxed">
                            Ready to upgrade your infrastructure? Our engineers are standing
                            by for encrypted communication.
                        </p>
                    </div>

                    <div className="space-y-8 mt-12">
                        <div className="flex items-center gap-4">
                            <div className="w-2 h-2 bg-neon-cyan rounded-full animate-pulse"></div>
                            <span className="font-mono text-sm tracking-widest text-white">
                                SYSTEM: ONLINE
                            </span>
                        </div>
                        <div>
                            <h4 className="text-xs font-mono text-slate-500 mb-1 uppercase tracking-widest">
                                Global HQ
                            </h4>
                            <p className="text-lg">San Francisco, CA</p>
                        </div>
                        <div>
                            <h4 className="text-xs font-mono text-slate-500 mb-1 uppercase tracking-widest">
                                Inquiries
                            </h4>
                            <a
                                href="mailto:hello@aqlenso.ai"
                                className="text-lg hover:text-neon-cyan transition-colors"
                            >
                                hello@aqlenso.ai
                            </a>
                        </div>
                    </div>
                </div>

                <div className="p-12 md:p-16 bg-white/5 backdrop-blur-xl">
                    <form className="space-y-6">
                        <div className="grid md:grid-cols-2 gap-6">
                            <div>
                                <label className="block text-xs font-mono text-neon-cyan uppercase tracking-widest mb-2">
                                    Identity // Name
                                </label>
                                <input type="text" placeholder="Enter Name" />
                            </div>
                            <div>
                                <label className="block text-xs font-mono text-neon-cyan uppercase tracking-widest mb-2">
                                    Contact // Email
                                </label>
                                <input type="email" placeholder="Enter Email" />
                            </div>
                        </div>
                        <div>
                            <label className="block text-xs font-mono text-neon-cyan uppercase tracking-widest mb-2">
                                Sector // Interest
                            </label>
                            <select>
                                <option>AI Product Development</option>
                                <option>AI Chatbots</option>
                                <option>AI Automation</option>
                                <option>AI Consulting</option>
                                <option>AI Training</option>
                                <option>Enterprise AI Solutions</option>
                            </select>
                        </div>
                        <div>
                            <label className="block text-xs font-mono text-neon-cyan uppercase tracking-widest mb-2">
                                Data // Message
                            </label>
                            <textarea
                                rows={4}
                                placeholder="Brief us on your requirements..."
                            ></textarea>
                        </div>

                        <button
                            type="button"
                            className="w-full py-4 bg-neon-cyan text-black font-bold tracking-wider hover:bg-white transition-colors uppercase text-sm mt-4"
                        >
                            Initialize Protocol
                        </button>
                    </form>
                </div>
            </div>
        </section>
    );
}
