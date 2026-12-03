import { Link } from '@inertiajs/react';
import { ArrowRight, BookOpen } from 'lucide-react';
import { getTechKeyForCourse, TechGlyph } from '@/components/public/TechIcons';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';
import type { Course, CourseDifficulty } from '@/types';

type CourseCardProps = {
    course: Course;
    className?: string;
};

const difficultyStyles: Record<CourseDifficulty, string> = {
    Beginner: 'border-emerald-400/30 bg-emerald-500/10 text-emerald-300',
    Intermediate: 'border-[#00B8F8]/35 bg-[#00B8F8]/10 text-[#00B8F8]',
    Advanced:
        'border-[#0070F8]/45 bg-gradient-to-r from-[#00B8F8]/20 to-[#0070F8]/25 text-white',
};

export function CourseCard({ course, className }: CourseCardProps) {
    const techKey = getTechKeyForCourse(course.slug, course.category);

    return (
        <article
            className={cn(
                'd2d-glass-card group flex h-full min-w-0 flex-col overflow-hidden rounded-2xl',
                className,
            )}
        >
            <div className="relative aspect-[16/9] w-full overflow-hidden border-b border-white/10 bg-[#080A17]">
                {course.thumbnail_url ? (
                    <img
                        src={course.thumbnail_url}
                        alt={course.title}
                        loading="lazy"
                        className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                ) : (
                    <div className="relative flex h-full w-full flex-col justify-between overflow-hidden bg-[radial-gradient(circle_at_top_right,rgba(0,184,248,0.22),transparent_60%),linear-gradient(145deg,#080A17_0%,#11162B_100%)] p-5">
                        <div className="flex items-start justify-between gap-3">
                            <span className="inline-flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-white/15 bg-white/[0.06] backdrop-blur-md transition-transform duration-300 group-hover:-translate-y-0.5">
                                <TechGlyph tech={techKey} className="h-7 w-7" />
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
                            <p className="truncate text-[11px] font-semibold tracking-wider text-[#00B8F8] uppercase">
                                {course.category}
                            </p>
                            <span className="inline-flex shrink-0 items-center gap-1 text-xs font-medium text-slate-400">
                                <BookOpen className="h-3.5 w-3.5 text-[#00B8F8]" />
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
                                'bg-[#080A17]/85 backdrop-blur-md',
                                difficultyStyles[course.difficulty],
                            )}
                        >
                            {course.difficulty}
                        </Badge>
                    </div>
                )}
            </div>

            <div className="flex flex-1 flex-col p-5 sm:p-6">
                {course.thumbnail_url && (
                    <p className="mb-1.5 text-xs font-semibold tracking-wide text-[#00B8F8]">
                        {course.category}
                    </p>
                )}

                <h3 className="text-lg font-bold tracking-tight text-white transition-colors group-hover:text-[#00B8F8] sm:text-xl">
                    <Link
                        href={`/courses/${course.slug}`}
                        className="focus:outline-none focus-visible:underline"
                    >
                        {course.title}
                    </Link>
                </h3>

                <p className="mt-2.5 line-clamp-3 text-sm leading-relaxed text-slate-400">
                    {course.description}
                </p>

                {course.technologies.length > 0 && (
                    <div className="mt-4 flex flex-wrap gap-1.5">
                        {course.technologies.slice(0, 4).map((tech) => (
                            <span
                                key={tech}
                                className="rounded-md border border-white/10 bg-white/[0.04] px-2.5 py-1 text-[11px] font-medium text-slate-300"
                            >
                                {tech}
                            </span>
                        ))}
                    </div>
                )}

                <div className="mt-auto pt-5">
                    <Button
                        asChild
                        variant="outline"
                        className="h-10 w-full rounded-xl border-white/15 bg-white/[0.04] font-semibold text-white transition-colors hover:border-[#00B8F8]/50 hover:bg-[#0070F8]/15 hover:text-[#00B8F8]"
                    >
                        <Link href={`/courses/${course.slug}`}>
                            Explore Course
                            <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-0.5" />
                        </Link>
                    </Button>
                </div>
            </div>
        </article>
    );
}
