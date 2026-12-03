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
    Beginner: 'border-emerald-200 bg-emerald-50 text-emerald-700',
    Intermediate: 'border-[#0070F8]/20 bg-[#EAF4FF] text-[#0070F8]',
    Advanced: 'border-[#0D0D1B]/15 bg-[#0D0D1B] text-white',
};

export function CourseCard({ course, className }: CourseCardProps) {
    const techKey = getTechKeyForCourse(course.slug, course.category);

    return (
        <article
            className={cn(
                'd2d-light-card group flex h-full min-w-0 flex-col overflow-hidden rounded-2xl',
                className,
            )}
        >
            <div className="relative aspect-[16/9] w-full overflow-hidden border-b border-[#E5EAF2] bg-[#F5F7FC]">
                {course.thumbnail_url ? (
                    <img
                        src={course.thumbnail_url}
                        alt={course.title}
                        loading="lazy"
                        className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                ) : (
                    <div className="relative flex h-full w-full flex-col justify-between overflow-hidden bg-gradient-to-br from-[#EAF4FF] via-[#F5F7FC] to-white p-5">
                        <div className="flex items-start justify-between gap-3">
                            <span className="inline-flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-[#E5EAF2] bg-white shadow-sm transition-transform duration-300 group-hover:-translate-y-0.5">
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
                            <div className="min-w-0">
                                <p className="text-[11px] font-semibold tracking-wider text-[#0070F8] uppercase">
                                    {course.category}
                                </p>
                            </div>
                            <span className="inline-flex shrink-0 items-center gap-1 text-xs font-medium text-[#64748B]">
                                <BookOpen className="h-3.5 w-3.5 text-[#0070F8]" />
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
                                'bg-white/95 backdrop-blur-sm',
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
                    <p className="mb-1.5 text-xs font-semibold tracking-wide text-[#0070F8]">
                        {course.category}
                    </p>
                )}

                <h3 className="text-lg font-bold tracking-tight text-[#111827] transition-colors group-hover:text-[#0070F8] sm:text-xl">
                    <Link
                        href={`/courses/${course.slug}`}
                        className="focus:outline-none focus-visible:underline"
                    >
                        {course.title}
                    </Link>
                </h3>

                <p className="mt-2.5 line-clamp-3 text-sm leading-relaxed text-[#64748B]">
                    {course.description}
                </p>

                {course.technologies.length > 0 && (
                    <div className="mt-4 flex flex-wrap gap-1.5">
                        {course.technologies.slice(0, 4).map((tech) => (
                            <span
                                key={tech}
                                className="rounded-md border border-[#E5EAF2] bg-[#F5F7FC] px-2.5 py-1 text-[11px] font-medium text-[#475569]"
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
                        className="h-10 w-full rounded-xl border-[#E5EAF2] bg-white font-semibold text-[#111827] transition-colors hover:border-[#0070F8]/40 hover:bg-[#EAF4FF] hover:text-[#0070F8]"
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
