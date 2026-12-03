import { Link } from '@inertiajs/react';
import { ArrowRight } from 'lucide-react';
import { motion, useScroll, useTransform } from 'motion/react';
import { useRef } from 'react';
import { StarfieldLayer } from '@/components/public/CosmicBackdrop';
import { ScrollWordReveal } from '@/components/public/ScrollWordReveal';
import { TechGlyph, type TechKey } from '@/components/public/TechIcons';
import { Button } from '@/components/ui/button';

const ORBIT_NODES: Array<{
    tech: TechKey;
    label: string;
    position: string;
}> = [
    { tech: 'java', label: 'Java', position: 'top-[14%] left-[12%]' },
    { tech: 'flutter', label: 'Flutter', position: 'top-[16%] right-[12%]' },
    { tech: 'python', label: 'Python', position: 'top-[52%] left-[5%]' },
    { tech: 'cpp', label: 'C++', position: 'top-[50%] right-[5%]' },
    { tech: 'react', label: 'React', position: 'bottom-[14%] left-[18%]' },
    { tech: 'sql', label: 'SQL', position: 'bottom-[14%] right-[18%]' },
];

export function Orbital3DHero() {
    const sectionRef = useRef<HTMLElement | null>(null);
    const { scrollYProgress } = useScroll({
        target: sectionRef,
        offset: ['start start', 'end start'],
    });

    const planetScale = useTransform(scrollYProgress, [0, 1], [1, 1.18]);
    const planetY = useTransform(scrollYProgress, [0, 1], [0, 80]);
    const cutoutY = useTransform(scrollYProgress, [0, 1], [0, 40]);

    return (
        <section
            ref={sectionRef}
            className="relative flex min-h-[88vh] flex-col items-center justify-center overflow-hidden border-b border-white/10 bg-[#050609] pt-10 pb-16 sm:pt-14 sm:pb-20"
        >
            <StarfieldLayer />

            {/* 3D Glowing Planet Sphere Backdrop (inspired by demo.mp4 00:00-00:02) */}
            <motion.div
                aria-hidden="true"
                style={{ scale: planetScale, y: planetY }}
                className="pointer-events-none absolute top-1/2 left-1/2 h-[540px] w-[540px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(circle_at_35%_28%,rgba(0,184,248,0.42),rgba(0,112,248,0.22)_42%,rgba(13,13,27,0.92)_74%,#050609_100%)] shadow-[0_0_120px_rgba(0,112,248,0.35),inset_0_0_80px_rgba(0,184,248,0.25)] sm:h-[700px] sm:w-[700px] lg:h-[820px] lg:w-[820px]"
            />

            {/* Tilted 3D Elliptical Orbit Rings */}
            <div
                aria-hidden="true"
                className="pointer-events-none absolute top-1/2 left-1/2 h-[340px] w-[340px] -translate-x-1/2 -translate-y-1/2 sm:h-[520px] sm:w-[520px] lg:h-[640px] lg:w-[640px]"
            >
                <div className="absolute inset-0 [transform:rotateX(70deg)_rotateZ(-14deg)] rounded-full border border-white/20" />
                <div className="absolute -inset-8 [transform:rotateX(70deg)_rotateZ(12deg)] rounded-full border border-[#00B8F8]/25" />
                <div className="absolute -inset-16 hidden [transform:rotateX(72deg)_rotateZ(-6deg)] rounded-full border border-white/10 sm:block" />
            </div>

            {/* Orbiting 3D-lit Tech Spheres */}
            <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 mx-auto max-w-5xl"
            >
                {ORBIT_NODES.map((node, idx) => (
                    <motion.div
                        key={node.label}
                        animate={{
                            y: [0, idx % 2 === 0 ? -10 : 10, 0],
                        }}
                        transition={{
                            duration: 4.5 + idx * 0.4,
                            repeat: Number.POSITIVE_INFINITY,
                            ease: 'easeInOut',
                        }}
                        className={`absolute hidden items-center justify-center rounded-full border border-white/20 bg-[radial-gradient(circle_at_30%_30%,rgba(0,184,248,0.25),rgba(13,13,27,0.92))] shadow-[0_0_24px_rgba(0,112,248,0.35)] backdrop-blur-md md:flex ${node.position} h-13 w-13`}
                    >
                        <TechGlyph tech={node.tech} className="h-6 w-6" />
                    </motion.div>
                ))}
            </div>

            {/* Centered Content */}
            <div className="relative z-10 mx-auto flex max-w-4xl flex-col items-center px-4 text-center sm:px-6 lg:px-8">
                <h1 className="text-[clamp(2.25rem,5.2vw,4.15rem)] leading-[1.08] font-extrabold tracking-tight text-white">
                    <ScrollWordReveal
                        mode="mount"
                        text="Building Skills for a Digital Future"
                        highlightWords={['Digital', 'Future']}
                        className="justify-center"
                    />
                </h1>

                {/* Centered 3D-framed Founder Cutout */}
                <motion.div
                    style={{ y: cutoutY }}
                    initial={{ opacity: 0, scale: 0.94, y: 20 }}
                    animate={{ opacity: 1, scale: 1, y: 0 }}
                    transition={{ duration: 0.7, delay: 0.15, ease: 'easeOut' }}
                    className="relative mt-6 flex items-end justify-center"
                >
                    <div
                        aria-hidden="true"
                        className="d2d-breathe-aura pointer-events-none absolute bottom-4 h-56 w-56 rounded-full bg-[#00B8F8]/25 blur-3xl"
                    />
                    <img
                        src="/images/founder-siddhesh-cutout.png"
                        alt="Siddhesh Thorat, Founder & Mentor at Dream2Dev wearing the black Dream2Dev hoodie"
                        loading="eager"
                        decoding="async"
                        className="relative z-10 h-auto max-h-[300px] w-auto object-contain object-bottom drop-shadow-[0_20px_40px_rgba(0,112,248,0.35)] sm:max-h-[340px]"
                    />
                </motion.div>

                <motion.p
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.55, delay: 0.3 }}
                    className="mt-5 max-w-xl text-sm leading-relaxed text-slate-300 sm:text-base"
                >
                    Dream2Dev helps students master programming fundamentals,
                    build real-world projects, and grow through Marathi +
                    English mentorship.
                </motion.p>

                <motion.div
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.55, delay: 0.4 }}
                    className="mt-7 flex flex-col items-center justify-center gap-3.5 sm:flex-row"
                >
                    <Button
                        asChild
                        size="lg"
                        className="d2d-gradient-bg d2d-glow-sm h-12 rounded-full border-0 px-7 font-semibold text-white transition-all hover:opacity-95"
                    >
                        <Link href="/courses">
                            Explore Courses
                            <ArrowRight className="ml-2 h-4 w-4" />
                        </Link>
                    </Button>
                    <Button
                        asChild
                        size="lg"
                        variant="outline"
                        className="h-12 rounded-full border-white/20 bg-white/[0.06] px-7 font-semibold text-white backdrop-blur-md hover:border-[#00B8F8]/60 hover:bg-white/10"
                    >
                        <Link href="/mentor">Meet Your Mentor</Link>
                    </Button>
                </motion.div>
            </div>
        </section>
    );
}
