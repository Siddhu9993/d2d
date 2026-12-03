import { Link } from '@inertiajs/react';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { useState } from 'react';
import { getTechKeyForCourse, TechGlyph } from '@/components/public/TechIcons';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';
import type { Course } from '@/types';

type TrackShowcaseCarouselProps = {
    courses: Course[];
};

export function TrackShowcaseCarousel({ courses }: TrackShowcaseCarouselProps) {
    const [activeIndex, setActiveIndex] = useState(0);

    if (courses.length === 0) {
        return null;
    }

    const activeCourse = courses[activeIndex] ?? courses[0];
    const techKey = getTechKeyForCourse(
        activeCourse.slug,
        activeCourse.category,
    );

    const handlePrev = () => {
        setActiveIndex((prev) => (prev - 1 + courses.length) % courses.length);
    };

    const handleNext = () => {
        setActiveIndex((prev) => (prev + 1) % courses.length);
    };

    return (
        <div className="mx-auto mt-12 max-w-lg">
            <div className="relative overflow-hidden rounded-3xl border border-white/15 bg-[#0a0c16]/90 p-7 text-center shadow-[0_28px_70px_-20px_rgba(0,112,248,0.3)] backdrop-blur-xl sm:p-10">
                <AnimatePresence mode="wait">
                    <motion.div
                        key={activeCourse.id}
                        initial={{ opacity: 0, x: 24 }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, x: -24 }}
                        transition={{ duration: 0.28, ease: 'easeOut' }}
                    >
                        {/* 3D Orbital Atom Assembly (demo.mp4 00:06-00:13) */}
                        <div className="relative mx-auto flex h-44 w-44 items-center justify-center [perspective:800px] sm:h-48 sm:w-48">
                            <motion.div
                                animate={{ rotateZ: 360 }}
                                transition={{
                                    duration: 14,
                                    repeat: Number.POSITIVE_INFINITY,
                                    ease: 'linear',
                                }}
                                className="absolute inset-0 [transform:rotateX(68deg)_rotateY(18deg)] rounded-full border border-[#00B8F8]/35"
                            />
                            <motion.div
                                animate={{ rotateZ: -360 }}
                                transition={{
                                    duration: 18,
                                    repeat: Number.POSITIVE_INFINITY,
                                    ease: 'linear',
                                }}
                                className="absolute inset-1 [transform:rotateX(68deg)_rotateY(-28deg)] rounded-full border border-[#0070F8]/40"
                            />
                            <motion.div
                                animate={{ rotateZ: 360 }}
                                transition={{
                                    duration: 22,
                                    repeat: Number.POSITIVE_INFINITY,
                                    ease: 'linear',
                                }}
                                className="absolute inset-2 [transform:rotateX(72deg)] rounded-full border border-white/20"
                            />

                            <div
                                aria-hidden="true"
                                className="d2d-breathe-aura absolute h-28 w-28 rounded-full bg-gradient-to-tr from-[#0070F8]/40 to-[#00B8F8]/35 blur-xl"
                            />

                            <div className="relative z-10 flex h-24 w-24 items-center justify-center rounded-full border border-white/25 bg-[radial-gradient(circle_at_30%_30%,rgba(0,184,248,0.45),rgba(13,13,27,0.96))] shadow-[0_0_40px_rgba(0,112,248,0.45)]">
                                <TechGlyph
                                    tech={techKey}
                                    className="h-11 w-11"
                                />
                            </div>
                        </div>

                        <h3 className="mt-4 text-xl font-bold text-white sm:text-2xl">
                            {activeCourse.title}
                        </h3>

                        <p className="mx-auto mt-2.5 line-clamp-3 max-w-md text-sm leading-relaxed text-slate-400">
                            {activeCourse.description}
                        </p>

                        <div className="mt-5">
                            <Button
                                asChild
                                size="sm"
                                className="d2d-gradient-bg rounded-full border-0 px-5 font-semibold text-white"
                            >
                                <Link href={`/courses/${activeCourse.slug}`}>
                                    Explore Track
                                    <ArrowRight className="ml-1.5 h-3.5 w-3.5" />
                                </Link>
                            </Button>
                        </div>
                    </motion.div>
                </AnimatePresence>

                {/* Bottom Pagination Controls */}
                <div className="mt-7 flex items-center justify-center gap-3">
                    <button
                        type="button"
                        onClick={handlePrev}
                        aria-label="Previous learning track"
                        className="inline-flex h-9 w-9 items-center justify-center rounded-xl border border-white/15 bg-white/[0.06] text-slate-300 transition-colors hover:border-[#00B8F8]/50 hover:text-white"
                    >
                        <ArrowLeft className="h-4 w-4" />
                    </button>

                    <div className="flex items-center gap-1.5 rounded-full border border-white/10 bg-white/[0.04] px-3 py-2">
                        {courses.map((course, idx) => (
                            <button
                                key={course.id}
                                type="button"
                                onClick={() => setActiveIndex(idx)}
                                aria-label={`Select ${course.title}`}
                                className={cn(
                                    'h-1.5 rounded-full transition-all',
                                    idx === activeIndex
                                        ? 'w-5 bg-white'
                                        : 'w-1.5 bg-white/30 hover:bg-white/60',
                                )}
                            />
                        ))}
                    </div>

                    <button
                        type="button"
                        onClick={handleNext}
                        aria-label="Next learning track"
                        className="inline-flex h-9 w-9 items-center justify-center rounded-xl border border-white/15 bg-white/[0.06] text-slate-300 transition-colors hover:border-[#00B8F8]/50 hover:text-white"
                    >
                        <ArrowRight className="h-4 w-4" />
                    </button>
                </div>
            </div>
        </div>
    );
}
