import { Link } from '@inertiajs/react';
import { ArrowRight } from 'lucide-react';
import {
    AnimatePresence,
    motion,
    useMotionValue,
    useSpring,
    useTransform,
} from 'motion/react';
import { useState, type MouseEvent } from 'react';
import { StarfieldLayer } from '@/components/public/CosmicBackdrop';
import { TechGlyph, type TechKey } from '@/components/public/TechIcons';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';

type StageTrack = {
    id: string;
    label: string;
    tech: TechKey;
    slug: string;
    subtitle: string;
};

const STAGE_TRACKS: StageTrack[] = [
    {
        id: 'java',
        label: 'Java',
        tech: 'java',
        slug: 'java-programming',
        subtitle: 'Core Java & Engineering Foundations',
    },
    {
        id: 'flutter',
        label: 'Flutter',
        tech: 'flutter',
        slug: 'flutter-development',
        subtitle: 'Cross-Platform Mobile Apps',
    },
    {
        id: 'python',
        label: 'Python & AI',
        tech: 'python',
        slug: 'artificial-intelligence',
        subtitle: 'Data, Machine Learning & AI',
    },
    {
        id: 'systemdesign',
        label: 'System Design',
        tech: 'systemdesign',
        slug: 'system-design',
        subtitle: 'Scalable Backend Architecture',
    },
];

export function Orbital3DHero() {
    const [activeId, setActiveId] = useState<string>('java');
    const activeTrack =
        STAGE_TRACKS.find((t) => t.id === activeId) ?? STAGE_TRACKS[0];

    const mouseX = useMotionValue(0);
    const mouseY = useMotionValue(0);

    const smoothX = useSpring(mouseX, { stiffness: 120, damping: 20 });
    const smoothY = useSpring(mouseY, { stiffness: 120, damping: 20 });

    const stageRotateY = useTransform(smoothX, [-0.5, 0.5], [-6, 6]);
    const stageRotateX = useTransform(smoothY, [-0.5, 0.5], [5, -5]);

    const handleMouseMove = (e: MouseEvent<HTMLElement>) => {
        const rect = e.currentTarget.getBoundingClientRect();
        const nx = (e.clientX - rect.left) / rect.width - 0.5;
        const ny = (e.clientY - rect.top) / rect.height - 0.5;
        mouseX.set(nx);
        mouseY.set(ny);
    };

    const handleMouseLeave = () => {
        mouseX.set(0);
        mouseY.set(0);
    };

    return (
        <section
            onMouseMove={handleMouseMove}
            onMouseLeave={handleMouseLeave}
            className="relative overflow-hidden border-b border-white/10 bg-[#050609] pt-10 pb-14 sm:pt-14 sm:pb-20 lg:pt-16 lg:pb-20"
        >
            <StarfieldLayer />

            {/* Ambient Asymmetric Glow */}
            <div
                aria-hidden="true"
                className="pointer-events-none absolute top-10 right-[12%] h-[440px] w-[440px] rounded-full bg-[#0070F8]/22 blur-[140px]"
            />
            <div
                aria-hidden="true"
                className="pointer-events-none absolute -bottom-24 left-[5%] h-[340px] w-[340px] rounded-full bg-[#00B8F8]/12 blur-[130px]"
            />

            <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-8">
                    {/* Left Column: Editorial Headline + Interactive Track Switcher */}
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.5, ease: 'easeOut' }}
                        className="text-center lg:col-span-6 lg:text-left"
                    >
                        <div className="inline-flex items-center gap-2.5 rounded-full border border-[#00B8F8]/30 bg-[#00B8F8]/10 px-4 py-1.5 text-xs font-semibold tracking-wider text-[#00B8F8] uppercase">
                            <span className="h-2 w-2 animate-pulse rounded-full bg-[#00B8F8]" />
                            Learn. Build. Grow.
                        </div>

                        <h1 className="mt-6 font-display text-[clamp(2.25rem,4.5vw,3.85rem)] leading-[1.07] font-extrabold tracking-[-0.025em] text-white">
                            Build Real Software.{' '}
                            <span className="d2d-gradient-text block sm:inline">
                                Not Just Syntax.
                            </span>
                        </h1>

                        <p className="mx-auto mt-5 max-w-xl text-sm leading-relaxed text-slate-400 sm:text-base lg:mx-0">
                            Understand how programming, data structures,
                            databases, and modern systems work — taught clearly
                            in{' '}
                            <span className="font-semibold text-white">
                                Marathi + English
                            </span>{' '}
                            by Siddhesh Thorat.
                        </p>

                        {/* Interactive Stage Track Switcher */}
                        <div className="mt-7 flex flex-wrap items-center justify-center gap-2 lg:justify-start">
                            {STAGE_TRACKS.map((track) => {
                                const isActive = track.id === activeTrack.id;

                                return (
                                    <button
                                        key={track.id}
                                        type="button"
                                        onClick={() => setActiveId(track.id)}
                                        className={cn(
                                            'inline-flex items-center gap-2 rounded-full border px-3.5 py-2 text-xs font-semibold transition-all',
                                            isActive
                                                ? 'border-[#00B8F8]/60 bg-[#00B8F8]/15 text-white shadow-[0_0_20px_rgba(0,184,248,0.2)]'
                                                : 'border-white/10 bg-white/[0.03] text-slate-400 hover:border-white/25 hover:text-white',
                                        )}
                                    >
                                        <TechGlyph
                                            tech={track.tech}
                                            className="h-4 w-4"
                                        />
                                        {track.label}
                                    </button>
                                );
                            })}
                        </div>

                        <div className="mt-8 flex flex-col items-stretch justify-center gap-3.5 sm:flex-row sm:items-center lg:justify-start">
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
                                className="h-12 rounded-full border-white/15 bg-white/[0.04] px-7 font-semibold text-white hover:border-[#00B8F8]/50 hover:bg-white/10"
                            >
                                <Link href="/mentor">Meet Your Mentor</Link>
                            </Button>
                        </div>
                    </motion.div>

                    {/* Right Column: Mentor Front & Center on 3D Perspective Stage */}
                    <div className="relative flex items-center justify-center [perspective:1200px] lg:col-span-6">
                        <motion.div
                            style={{
                                rotateY: stageRotateY,
                                rotateX: stageRotateX,
                                transformStyle: 'preserve-3d',
                            }}
                            className="relative flex w-full max-w-[520px] flex-col items-center justify-end pt-4 sm:min-h-[480px]"
                        >
                            {/* Layer 1 (Back): Receding 3D Perspective Blueprint Floor */}
                            <div
                                aria-hidden="true"
                                className="pointer-events-none absolute inset-x-0 bottom-0 h-60 [transform:rotateX(66deg)_translateZ(-40px)] overflow-hidden opacity-55"
                            >
                                <div className="h-full w-full bg-[linear-gradient(to_right,rgba(0,184,248,0.24)_1px,transparent_1px),linear-gradient(to_bottom,rgba(0,184,248,0.24)_1px,transparent_1px)] [mask-image:radial-gradient(ellipse_at_center,black_30%,transparent_75%)] bg-[size:36px_36px]" />
                            </div>

                            {/* Layer 2 (Back): 3D Tilted Halo Arcs Behind Mentor */}
                            <div
                                aria-hidden="true"
                                className="pointer-events-none absolute top-1/2 left-1/2 h-80 w-80 -translate-x-1/2 -translate-y-1/2 sm:h-[420px] sm:w-[420px]"
                            >
                                <div className="absolute inset-0 [transform:rotateX(72deg)_rotateZ(-12deg)] rounded-full border border-[#00B8F8]/20" />
                                <div className="absolute inset-5 [transform:rotateX(72deg)_rotateZ(14deg)] rounded-full border border-white/15" />
                            </div>

                            {/* Layer 3 (Front): Siddhesh Thorat Cutout Unobstructed */}
                            <motion.div
                                initial={{ opacity: 0, y: 24 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{
                                    duration: 0.65,
                                    delay: 0.1,
                                    ease: 'easeOut',
                                }}
                                className="relative z-30 flex items-end justify-center"
                            >
                                <div
                                    aria-hidden="true"
                                    className="d2d-breathe-aura pointer-events-none absolute bottom-6 h-72 w-72 rounded-full bg-gradient-to-tr from-[#0070F8]/35 to-[#00B8F8]/25 blur-3xl"
                                />
                                <img
                                    src="/images/founder-siddhesh-cutout.png"
                                    alt="Siddhesh Thorat, Founder & Mentor at Dream2Dev wearing the black Dream2Dev hoodie"
                                    loading="eager"
                                    decoding="async"
                                    className="relative z-10 h-auto max-h-[380px] w-auto object-contain object-bottom drop-shadow-[0_20px_42px_rgba(0,112,248,0.34)] sm:max-h-[450px]"
                                />
                            </motion.div>

                            {/* Layer 4: Clean Floating Active Track & Mentor Pill at Bottom */}
                            <div className="relative z-40 mt-4 flex flex-wrap items-center justify-center gap-3 sm:absolute sm:inset-x-4 sm:bottom-3 sm:mt-0 sm:justify-between">
                                <Link
                                    href="/mentor"
                                    className="inline-flex items-center gap-3 rounded-2xl border border-white/15 bg-[#0e101c]/95 px-4 py-2.5 shadow-xl transition-all hover:border-[#00B8F8]/50"
                                >
                                    <div className="text-left">
                                        <p className="text-xs font-bold text-white">
                                            Siddhesh Thorat
                                        </p>
                                        <p className="text-[10px] text-slate-400">
                                            Founder &amp; Mentor • Marathi +
                                            English
                                        </p>
                                    </div>
                                </Link>

                                <AnimatePresence mode="wait">
                                    <motion.div
                                        key={activeTrack.id}
                                        initial={{ opacity: 0, y: 6 }}
                                        animate={{ opacity: 1, y: 0 }}
                                        exit={{ opacity: 0, y: -6 }}
                                        transition={{ duration: 0.2 }}
                                    >
                                        <Link
                                            href={`/courses/${activeTrack.slug}`}
                                            className="inline-flex items-center gap-2.5 rounded-2xl border border-[#00B8F8]/35 bg-[#0e101c]/95 px-4 py-2.5 shadow-xl transition-all hover:border-[#00B8F8]"
                                        >
                                            <TechGlyph
                                                tech={activeTrack.tech}
                                                className="h-5 w-5 shrink-0"
                                            />
                                            <div className="text-left">
                                                <p className="text-xs font-bold text-white">
                                                    {activeTrack.label}
                                                </p>
                                                <p className="text-[10px] text-[#00B8F8]">
                                                    {activeTrack.subtitle}
                                                </p>
                                            </div>
                                            <ArrowRight className="ml-1 h-3.5 w-3.5 text-[#00B8F8]" />
                                        </Link>
                                    </motion.div>
                                </AnimatePresence>
                            </div>
                        </motion.div>
                    </div>
                </div>
            </div>
        </section>
    );
}
