import { Link } from '@inertiajs/react';
import {
    ArrowLeft,
    ArrowRight,
    BookOpen,
    CheckCircle2,
    Clock,
    Code2,
    Compass,
    Layers,
    Sparkles,
} from 'lucide-react';
import { CourseCard } from '@/components/public/CourseCard';
import { SeoHead } from '@/components/public/SeoHead';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { PublicLayout } from '@/layouts/PublicLayout';
import type { Course } from '@/types';

type CourseShowProps = {
    course: Course;
    relatedCourses: Course[];
};

export default function CourseShowPage({
    course,
    relatedCourses,
}: CourseShowProps) {
    const outcomes = course.learning_outcomes ?? [];
    const prerequisites = course.prerequisites ?? [];

    return (
        <PublicLayout>
            <SeoHead
                title={course.title}
                description={course.description}
                imageUrl={course.thumbnail_url}
                path={`/courses/${course.slug}`}
            />

            <section className="pt-10 pb-14 sm:pt-16 sm:pb-20">
                <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                    <Link
                        href="/courses"
                        className="inline-flex items-center gap-2 text-sm font-medium text-slate-300 transition-colors hover:text-[#00B8F8]"
                    >
                        <ArrowLeft className="h-4 w-4" />
                        Back to All Courses
                    </Link>

                    <div className="mt-7 grid grid-cols-1 gap-8 sm:mt-8 lg:grid-cols-12 lg:gap-10">
                        <div className="min-w-0 lg:col-span-8">
                            <div className="flex flex-wrap items-center gap-2.5 sm:gap-3">
                                <Badge className="border border-[#00B8F8]/35 bg-[#151729] text-[#00B8F8]">
                                    {course.category}
                                </Badge>
                                <Badge
                                    variant="outline"
                                    className="border-[#0070F8]/50 bg-[#0070F8]/15 text-white"
                                >
                                    {course.difficulty}
                                </Badge>
                                {course.duration && (
                                    <span className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-300">
                                        <Clock className="h-3.5 w-3.5 text-[#00B8F8]" />
                                        {course.duration}
                                    </span>
                                )}
                            </div>

                            <h1 className="mt-5 text-[clamp(1.75rem,4.6vw,3rem)] leading-[1.15] font-extrabold tracking-tight text-white">
                                {course.title}
                            </h1>
                            <p className="mt-4 text-sm leading-relaxed text-slate-300 sm:mt-5 sm:text-lg">
                                {course.description}
                            </p>

                            {/* Technologies */}
                            <div className="mt-7 rounded-2xl border border-[#00B8F8]/20 bg-[#151729] p-5 sm:mt-8 sm:p-6">
                                <div className="flex items-center gap-2 text-sm font-bold text-white">
                                    <Code2 className="h-4 w-4 text-[#00B8F8]" />
                                    Technologies &amp; Core Concepts
                                </div>
                                <div className="mt-4 flex flex-wrap gap-2">
                                    {course.technologies.map((tech) => (
                                        <span
                                            key={tech}
                                            className="rounded-lg border border-[#00B8F8]/25 bg-[#0D0D1B] px-3 py-1.5 font-mono text-xs font-medium text-slate-200"
                                        >
                                            {tech}
                                        </span>
                                    ))}
                                </div>
                            </div>

                            {/* Learning Outcomes & Prerequisites */}
                            {(outcomes.length > 0 ||
                                prerequisites.length > 0) && (
                                <div className="mt-7 grid grid-cols-1 gap-6 sm:mt-8 md:grid-cols-2">
                                    {outcomes.length > 0 && (
                                        <div className="rounded-2xl border border-[#00B8F8]/20 bg-[#151729] p-5 sm:p-6">
                                            <div className="flex items-center gap-2 text-base font-bold text-white">
                                                <Sparkles className="h-4 w-4 text-[#00B8F8]" />
                                                Learning Outcomes
                                            </div>
                                            <ul className="mt-4 space-y-3">
                                                {outcomes.map((outcome) => (
                                                    <li
                                                        key={outcome}
                                                        className="flex items-start gap-2.5 text-sm leading-relaxed text-slate-300"
                                                    >
                                                        <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#00B8F8]" />
                                                        <span>{outcome}</span>
                                                    </li>
                                                ))}
                                            </ul>
                                        </div>
                                    )}

                                    {prerequisites.length > 0 && (
                                        <div className="rounded-2xl border border-[#00B8F8]/20 bg-[#151729] p-5 sm:p-6">
                                            <div className="flex items-center gap-2 text-base font-bold text-white">
                                                <Compass className="h-4 w-4 text-[#00B8F8]" />
                                                Prerequisites
                                            </div>
                                            <ul className="mt-4 space-y-3">
                                                {prerequisites.map((item) => (
                                                    <li
                                                        key={item}
                                                        className="flex items-start gap-2.5 text-sm leading-relaxed text-slate-300"
                                                    >
                                                        <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#0070F8]" />
                                                        <span>{item}</span>
                                                    </li>
                                                ))}
                                            </ul>
                                        </div>
                                    )}
                                </div>
                            )}

                            {/* Syllabus Summary */}
                            <div className="mt-7 rounded-2xl border border-[#00B8F8]/20 bg-[#151729] p-5 sm:mt-8 sm:p-8">
                                <div className="flex items-center gap-2.5">
                                    <BookOpen className="h-5 w-5 text-[#00B8F8]" />
                                    <h2 className="text-xl font-bold text-white sm:text-2xl">
                                        Syllabus Summary
                                    </h2>
                                </div>
                                <p className="mt-2 text-sm text-slate-300">
                                    Structured topic progression designed for
                                    hands-on comprehension and project building.
                                </p>

                                <ol className="mt-6 space-y-3.5 sm:space-y-4">
                                    {course.syllabus_summary.map(
                                        (topic, index) => (
                                            <li
                                                key={topic}
                                                className="flex items-start gap-3.5 rounded-xl border border-[#00B8F8]/15 bg-[#0D0D1B] p-4 sm:gap-4"
                                            >
                                                <span className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-[#00B8F8]/35 bg-[#151729] font-mono text-xs font-bold text-[#00B8F8]">
                                                    {String(index + 1).padStart(
                                                        2,
                                                        '0',
                                                    )}
                                                </span>
                                                <div className="min-w-0 pt-1 text-sm leading-relaxed text-slate-200">
                                                    {topic}
                                                </div>
                                            </li>
                                        ),
                                    )}
                                </ol>
                            </div>
                        </div>

                        {/* Sidebar Enquiry Card */}
                        <aside className="min-w-0 lg:col-span-4">
                            <div className="d2d-glow rounded-3xl border border-[#00B8F8]/30 bg-[#151729] p-5 sm:p-8 lg:sticky lg:top-24">
                                {course.thumbnail_url ? (
                                    <img
                                        src={course.thumbnail_url}
                                        alt={course.title}
                                        className="mb-6 aspect-video w-full rounded-xl border border-[#00B8F8]/20 object-cover"
                                    />
                                ) : (
                                    <div className="mb-6 flex aspect-video w-full flex-col justify-between rounded-2xl border border-[#00B8F8]/25 bg-[radial-gradient(circle_at_top_right,rgba(0,184,248,0.22),transparent_60%),#0D0D1B] p-5">
                                        <Layers className="h-7 w-7 text-[#00B8F8]" />
                                        <div className="min-w-0">
                                            <p className="font-mono text-[11px] text-[#00B8F8] uppercase">
                                                Dream2Dev Track
                                            </p>
                                            <p className="mt-1 truncate text-lg font-bold text-white">
                                                {course.title}
                                            </p>
                                        </div>
                                    </div>
                                )}

                                <h3 className="text-xl font-bold text-white">
                                    Interested in {course.title}?
                                </h3>
                                <p className="mt-2 text-sm leading-relaxed text-slate-300">
                                    Submit a student enquiry with this track
                                    pre-selected to ask questions or express
                                    interest.
                                </p>

                                <ul className="mt-5 space-y-2.5 border-t border-[#00B8F8]/15 pt-5 text-sm text-slate-200">
                                    <li className="flex items-center gap-2.5">
                                        <CheckCircle2 className="h-4 w-4 shrink-0 text-[#00B8F8]" />
                                        <span>Level: {course.difficulty}</span>
                                    </li>
                                    {course.duration && (
                                        <li className="flex items-center gap-2.5">
                                            <CheckCircle2 className="h-4 w-4 shrink-0 text-[#00B8F8]" />
                                            <span>
                                                Duration: {course.duration}
                                            </span>
                                        </li>
                                    )}
                                    <li className="flex items-center gap-2.5">
                                        <CheckCircle2 className="h-4 w-4 shrink-0 text-[#00B8F8]" />
                                        <span>
                                            {course.syllabus_summary.length}{' '}
                                            core curriculum topics
                                        </span>
                                    </li>
                                </ul>

                                <Button
                                    asChild
                                    size="lg"
                                    className="d2d-gradient-bg mt-6 w-full border-0 font-semibold text-white hover:opacity-95"
                                >
                                    <Link
                                        href={`/contact?course=${course.slug}`}
                                    >
                                        Enquire for This Course
                                        <ArrowRight className="ml-2 h-4 w-4" />
                                    </Link>
                                </Button>
                            </div>
                        </aside>
                    </div>
                </div>
            </section>

            {/* Related Courses */}
            {relatedCourses.length > 0 && (
                <section className="border-t border-[#00B8F8]/15 bg-[#151729]/30 py-14 sm:py-20">
                    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                        <div className="flex flex-wrap items-center justify-between gap-4">
                            <h2 className="text-2xl font-bold text-white">
                                Explore Other Tracks
                            </h2>
                            <Link
                                href="/courses"
                                className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#00B8F8] hover:underline"
                            >
                                All Courses
                                <ArrowRight className="h-4 w-4" />
                            </Link>
                        </div>
                        <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-3">
                            {relatedCourses.map((related) => (
                                <CourseCard key={related.id} course={related} />
                            ))}
                        </div>
                    </div>
                </section>
            )}
        </PublicLayout>
    );
}
