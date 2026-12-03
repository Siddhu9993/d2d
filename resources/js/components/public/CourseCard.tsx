import { Link } from '@inertiajs/react';
import { ArrowRight, BookOpen, Clock, Code2 } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';
import type { Course, CourseDifficulty } from '@/types';

type CourseCardProps = {
    course: Course;
    className?: string;
};

const difficultyStyles: Record<CourseDifficulty, string> = {
    Beginner: 'border-[#00B8F8]/35 bg-[#00B8F8]/10 text-[#00B8F8]',
    Intermediate: 'border-[#0070F8]/40 bg-[#0070F8]/15 text-[#7DD3FC]',
    Advanced:
        'border-[#00B8F8]/50 bg-gradient-to-r from-[#00B8F8]/20 to-[#0070F8]/25 text-white',
};

export function CourseCard({ course, className }: CourseCardProps) {
    return (
        <article
            className={cn(
                'd2d-surface-card group flex h-full min-w-0 flex-col overflow-hidden rounded-2xl',
                className,
            )}
        >
            <div className="relative h-40 overflow-hidden border-b border-[#00B8F8]/15 bg-[#0D0D1B] sm:h-44">
                {course.thumbnail_url ? (
                    <img
                        src={course.thumbnail_url}
                        alt={course.title}
                        loading="lazy"
                        className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                ) : (
                    <div className="relative flex h-full w-full flex-col justify-between overflow-hidden bg-[radial-gradient(circle_at_top_right,rgba(0,184,248,0.24),transparent_60%),linear-gradient(145deg,#0D0D1B_0%,#151729_100%)] p-5">
                        <div
                            aria-hidden="true"
                            className="pointer-events-none absolute -right-8 -bottom-8 h-36 w-36 rounded-full border border-[#00B8F8]/15 bg-[#0070F8]/10 blur-xl"
                        />
                        <div className="flex items-center justify-between gap-2">
                            <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-[#00B8F8]/30 bg-[#151729] text-[#00B8F8]">
                                <Code2 className="h-5 w-5" />
                            </span>
                            <Badge
                                variant="outline"
                                className={cn(
                                    'shrink-0 font-medium',
                                    difficultyStyles[course.difficulty],
                                )}
                            >
                                {course.difficulty}
                            </Badge>
                        </div>
                        <div className="flex items-end justify-between gap-3">
                            <div className="min-w-0">
                                <p className="font-mono text-[11px] tracking-wider text-[#00B8F8] uppercase">
                                    Track Category
                                </p>
                                <p className="mt-1 truncate text-sm font-semibold text-slate-200">
                                    {course.category}
                                </p>
                            </div>
                            <span className="shrink-0 font-mono text-[11px] text-slate-400">
                                {course.syllabus_summary.length} topics
                            </span>
                        </div>
                    </div>
                )}

                {course.thumbnail_url && (
                    <div className="absolute top-3 right-3">
                        <Badge
                            variant="outline"
                            className={cn(
                                'backdrop-blur-md',
                                difficultyStyles[course.difficulty],
                            )}
                        >
                            {course.difficulty}
                        </Badge>
                    </div>
                )}
            </div>

            <div className="flex flex-1 flex-col p-5 sm:p-6">
                <h3 className="text-lg font-bold text-white transition-colors group-hover:text-[#00B8F8] sm:text-xl">
                    <Link
                        href={`/courses/${course.slug}`}
                        className="focus:outline-none focus-visible:underline"
                    >
                        {course.title}
                    </Link>
                </h3>
                <p className="mt-2.5 line-clamp-3 text-sm leading-relaxed text-slate-300">
                    {course.description}
                </p>

                <div className="mt-4 flex flex-wrap gap-1.5">
                    {course.technologies.slice(0, 4).map((tech) => (
                        <span
                            key={tech}
                            className="rounded-md border border-[#00B8F8]/20 bg-[#0D0D1B]/80 px-2.5 py-1 font-mono text-[11px] text-slate-200"
                        >
                            {tech}
                        </span>
                    ))}
                </div>

                <div className="mt-5 flex flex-wrap items-center gap-x-4 gap-y-2 border-t border-[#00B8F8]/15 pt-4 text-xs text-slate-300">
                    {course.duration && (
                        <span className="inline-flex items-center gap-1.5">
                            <Clock className="h-3.5 w-3.5 text-[#00B8F8]" />
                            {course.duration}
                        </span>
                    )}
                    <span className="inline-flex items-center gap-1.5">
                        <BookOpen className="h-3.5 w-3.5 text-[#00B8F8]" />
                        {course.syllabus_summary.length} Core Topics
                    </span>
                </div>

                <div className="mt-5 flex flex-wrap gap-2.5 pt-1">
                    <Button
                        asChild
                        variant="outline"
                        className="min-w-[110px] flex-1 border-[#00B8F8]/30 bg-[#0D0D1B]/70 text-white hover:border-[#00B8F8]/60 hover:bg-[#1D2340] hover:text-[#00B8F8]"
                    >
                        <Link href={`/courses/${course.slug}`}>
                            View Details
                        </Link>
                    </Button>
                    <Button
                        asChild
                        className="d2d-gradient-bg min-w-[110px] flex-1 border-0 font-semibold text-white hover:opacity-95"
                    >
                        <Link href={`/contact?course=${course.slug}`}>
                            Enquire
                            <ArrowRight className="ml-1.5 h-3.5 w-3.5" />
                        </Link>
                    </Button>
                </div>
            </div>
        </article>
    );
}
