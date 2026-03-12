import Image from "next/image";

export default function IntroSection() {
    return (
        <section
            className="py-24 px-6 md:px-24 bg-deep-space relative z-10 overflow-hidden"
            data-scroll-section
        >
            <div className="absolute inset-0 z-0">
                <Image
                    src="/assets/background/ee82bb2d-2c68-4741-9575-8677791e5a41.jpeg"
                    alt="Background"
                    fill
                    className="object-cover opacity-10 filter grayscale brightness-50"
                />
            </div>
            <div className="max-w-5xl relative z-10">
                <h2 className="text-5xl md:text-7xl leading-[1.1] font-light text-slate-300 reveal-paragraph">
                    Bridging the gap between <br />
                    <span className="text-white font-medium">Human Intuition</span> and{" "}
                    <span className="text-neon-cyan font-medium">Machine Precision</span>.
                    <br />
                    <span className="text-xl md:text-2xl font-mono mt-8 block text-slate-300 tracking-wider">
                        Aqlenso translates complex neural architecture into market-dominant
                        power.
                    </span>
                </h2>
            </div>
        </section>
    );
}
