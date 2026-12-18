import { motion, useReducedMotion } from 'motion/react';
import { StarfieldLayer } from '@/components/public/CosmicBackdrop';
import { ScrollWordReveal } from '@/components/public/ScrollWordReveal';
import { TechGlyph } from '@/components/public/TechIcons';

export function Scroll3DStatement() {
    const shouldReduceMotion = useReducedMotion();

    return (
        <section className="relative overflow-hidden border-b border-white/10 bg-[#050609] py-20 sm:py-28">
            <StarfieldLayer />

            <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
                    {/* Left: Scroll-Lit Editorial Statement (demo.mp4 00:03-00:04) */}
                    <div className="lg:col-span-7">
                        <span className="inline-flex items-center rounded-full border border-white/15 bg-white/[0.04] px-3.5 py-1 text-xs font-medium text-slate-300">
                            What We Do
                        </span>

                        <h2 className="mt-5 font-display text-[clamp(1.85rem,3.9vw,3.15rem)] leading-[1.13] font-bold tracking-[-0.025em] text-white">
                            <ScrollWordReveal
                                mode="scroll"
                                text="Shaping the Future of Technology Learning with Concept-First Mentorship and Practical Projects"
                                highlightWords={[
                                    'Future',
                                    'Technology',
                                    'Concept-First',
                                    'Practical',
                                ]}
                            />
                        </h2>

                        <div className="mt-10 max-w-xl border-t border-white/10 pt-6">
                            <h3 className="text-base font-bold text-white sm:text-lg">
                                Concept-First Engineering &amp; Mentorship
                            </h3>
                            <p className="mt-2.5 text-sm leading-relaxed text-slate-400">
                                We focus on helping learners understand how
                                programming languages, data structures,
                                databases, and mobile architectures actually
                                work under the hood — taught clearly in Marathi
                                + English.
                            </p>
                        </div>
                    </div>

                    {/* Right: Continuous 3D CSS preserve-3d Rotating Tech Cube */}
                    <div className="flex items-center justify-center py-8 lg:col-span-5">
                        <div className="[perspective:1000px]">
                            <motion.div
                                style={{ transformStyle: 'preserve-3d' }}
                                initial={{ rotateX: 18, rotateY: 0 }}
                                animate={
                                    shouldReduceMotion
                                        ? { rotateX: 16, rotateY: -24 }
                                        : {
                                              rotateY: [0, 360],
                                              rotateX: [18, -14, 18],
                                          }
                                }
                                transition={
                                    shouldReduceMotion
                                        ? undefined
                                        : {
                                              rotateY: {
                                                  duration: 20,
                                                  ease: 'linear',
                                                  repeat: Infinity,
                                              },
                                              rotateX: {
                                                  duration: 14,
                                                  ease: 'easeInOut',
                                                  repeat: Infinity,
                                              },
                                          }
                                }
                                className="relative h-44 w-44 will-change-transform sm:h-52 sm:w-52"
                            >
                                {/* Front */}
                                <div className="absolute inset-0 flex [transform:translateZ(96px)] flex-col items-center justify-center gap-2 rounded-3xl border border-[#00B8F8]/35 bg-[#0e101c]/90 shadow-[0_0_40px_rgba(0,112,248,0.28)] backdrop-blur-xl sm:[transform:translateZ(104px)]">
                                    <TechGlyph
                                        tech="java"
                                        className="h-14 w-14"
                                    />
                                    <span className="font-mono text-xs font-semibold text-[#00B8F8]">
                                        JAVA CORE
                                    </span>
                                </div>
                                {/* Back */}
                                <div className="absolute inset-0 flex [transform:rotateY(180deg)_translateZ(96px)] flex-col items-center justify-center gap-2 rounded-3xl border border-white/20 bg-[#0e101c]/90 backdrop-blur-xl sm:[transform:rotateY(180deg)_translateZ(104px)]">
                                    <TechGlyph
                                        tech="python"
                                        className="h-14 w-14"
                                    />
                                    <span className="font-mono text-xs font-semibold text-white">
                                        PYTHON &amp; AI
                                    </span>
                                </div>
                                {/* Right */}
                                <div className="absolute inset-0 flex [transform:rotateY(90deg)_translateZ(96px)] flex-col items-center justify-center gap-2 rounded-3xl border border-[#0070F8]/35 bg-[#0e101c]/90 backdrop-blur-xl sm:[transform:rotateY(90deg)_translateZ(104px)]">
                                    <TechGlyph
                                        tech="flutter"
                                        className="h-14 w-14"
                                    />
                                    <span className="font-mono text-xs font-semibold text-[#00B8F8]">
                                        FLUTTER
                                    </span>
                                </div>
                                {/* Left */}
                                <div className="absolute inset-0 flex [transform:rotateY(-90deg)_translateZ(96px)] flex-col items-center justify-center gap-2 rounded-3xl border border-white/20 bg-[#0e101c]/90 backdrop-blur-xl sm:[transform:rotateY(-90deg)_translateZ(104px)]">
                                    <TechGlyph
                                        tech="cpp"
                                        className="h-14 w-14"
                                    />
                                    <span className="font-mono text-xs font-semibold text-white">
                                        C / C++
                                    </span>
                                </div>
                                {/* Top */}
                                <div className="absolute inset-0 flex [transform:rotateX(90deg)_translateZ(96px)] flex-col items-center justify-center gap-2 rounded-3xl border border-[#00B8F8]/30 bg-[#0e101c]/90 backdrop-blur-xl sm:[transform:rotateX(90deg)_translateZ(104px)]">
                                    <TechGlyph
                                        tech="sql"
                                        className="h-14 w-14"
                                    />
                                    <span className="font-mono text-xs font-semibold text-[#00B8F8]">
                                        SQL &amp; DATA
                                    </span>
                                </div>
                                {/* Bottom */}
                                <div className="absolute inset-0 flex [transform:rotateX(-90deg)_translateZ(96px)] flex-col items-center justify-center gap-2 rounded-3xl border border-white/20 bg-[#0e101c]/90 backdrop-blur-xl sm:[transform:rotateX(-90deg)_translateZ(104px)]">
                                    <TechGlyph
                                        tech="ai"
                                        className="h-14 w-14"
                                    />
                                    <span className="font-mono text-xs font-semibold text-white">
                                        SYSTEMS
                                    </span>
                                </div>
                            </motion.div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}
