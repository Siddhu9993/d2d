import { Link } from '@inertiajs/react';
import {
    ArrowLeft,
    ArrowRight,
    BookOpen,
    CheckCircle2,
    Clock,
    Compass,
    Layers,
} from 'lucide-react';
import { CourseCard } from '@/components/public/CourseCard';
import { SeoHead } from '@/components/public/SeoHead';
import { getTechKeyForCourse, TechGlyph } from '@/components/public/TechIcons';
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
    const techKey = getTechKeyForCourse(course.slug, course.category);

    return (
        <PublicLayout>
            <SeoHead
                title={course.title}
                description={course.description}
                imageUrl={course.thumbnail_url}
                path={`/courses/${course.slug}`}
            />

            <section className="border-b border-[#E5EAF2] bg-white pt-10 pb-14 sm:pt-14 sm:pb-18">
                <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                    <Link
                        href="/courses"
                        className="inline-flex items-center gap-1.5 text-sm font-medium text-[#64748B] transition-colors hover:text-[#0070F8]"
                    >
                        <ArrowLeft className="h-4 w-4" />
                        Back to Courses
                    </Link>

                    <div className="mt-6 grid grid-cols-1 gap-10 lg:grid-cols-12">
                        <div className="lg:col-span-8">
                            <div className="flex flex-wrap items-center gap-2.5">
                                <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-[#E5EAF2] bg-[#F5F7FC]">
                                    <TechGlyph
                                        tech={techKey}
                                        className="h-6 w-6"
                                    />
                                </span>
                                <Badge className="border border-[#0070F8]/20 bg-[#EAF4FF] font-semibold text-[#0070F8]">
                                    {course.category}
                                </Badge>
                                <Badge
                                    variant="outline"
                                    className="border-[#E5EAF2] bg-white text-[#111827]"
                                >
                                    {course.difficulty}
                                </Badge>
                            </div>

                            <h1 className="mt-4 text-3xl font-extrabold tracking-tight text-[#111827] sm:text-4xl">
                                {course.title}
                            </h1>

                            <p className="mt-4 text-base leading-relaxed text-[#64748B] sm:text-lg">
                                {course.description}
                            </p>

                            {course.technologies.length > 0 && (
                                <div className="mt-6 flex flex-wrap gap-2">
                                    {course.technologies.map((tech) => (
                                        <span
                                            key={tech}
                                            className="rounded-lg border border-[#E5EAF2] bg-[#F5F7FC] px-3 py-1.5 text-xs font-semibold text-[#111827]"
                                        >
                                            {tech}
                                        </span>
                                    ))}
                                </div>
                            )}
                        </div>

                        <div className="lg:col-span-4">
                            <div className="d2d-light-card rounded-2xl bg-[#F5F7FC] p-6">
                                <h2 className="text-base font-bold text-[#111827]">
                                    Track Overview
                                </h2>
                                <ul className="mt-4 space-y-3 text-sm text-[#475569]">
                                    <li className="flex items-center gap-2.5">
                                        <Layers className="h-4 w-4 text-[#0070F8]" />
                                        <span>Level: {course.difficulty}</span>
                                    </li>
                                    <li className="flex items-center gap-2.5">
                                        <BookOpen className="h-4 w-4 text-[#0070F8]" />
                                        <span>
                                            {course.syllabus_summary.length}{' '}
                                            Syllabus Modules
                                        </span>
                                    </li>
                                    {course.duration && (
                                        <li className="flex items-center gap-2.5">
                                            <Clock className="h-4 w-4 text-[#0070F8]" />
                                            <span>{course.duration}</span>
                                        </li>
                                    )}
                                    <li className="flex items-center gap-2.5">
                                        <Compass className="h-4 w-4 text-[#0070F8]" />
                                        <span>Marathi + English Teaching</span>
                                    </li>
                                </ul>

                                <div className="mt-6 space-y-2.5">
                                    <Button
                                        asChild
                                        className="d2d-gradient-bg h-11 w-full rounded-xl border-0 font-semibold text-white"
                                    >
                                        <Link
                                            href={`/contact?course=${encodeURIComponent(course.slug)}`}
                                        >
                                            Enquire About This Course
                                            <ArrowRight className="ml-2 h-4 w-4" />
                                        </Link>
                                    </Button>
                                    <Button
                                        asChild
                                        variant="outline"
                                        className="h-11 w-full rounded-xl border-[#E5EAF2] bg-white font-semibold text-[#111827]"
                                    >
                                        <Link href="/mentor">
                                            Meet Your Mentor
                                        </Link>
                                    </Button>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Syllabus, Outcomes, Prerequisites */}
            <section className="py-14 sm:py-20">
                <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                    <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
                        <div className="d2d-light-card rounded-2xl p-6 sm:p-8 lg:col-span-7">
                            <h2 className="text-xl font-bold text-[#111827]">
                                Syllabus Summary
                            </h2>
                            <ol className="mt-5 space-y-3">
                                {course.syllabus_summary.map((topic, idx) => (
                                    <li
                                        key={topic}
                                        className="flex items-start gap-3 rounded-xl border border-[#E5EAF2] bg-[#F5F7FC] p-3.5 text-sm text-[#111827]"
                                    >
                                        <span className="inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-md bg-[#EAF4FF] text-xs font-bold text-[#0070F8]">
                                            {String(idx + 1).padStart(2, '0')}
                                        </span>
                                        <span className="leading-relaxed">
                                            {topic}
                                        </span>
                                    </li>
                                ))}
                            </ol>
                        </div>

                        <div className="space-y-6 lg:col-span-5">
                            {outcomes.length > 0 && (
                                <div className="d2d-light-card rounded-2xl p-6 sm:p-8">
                                    <h2 className="text-xl font-bold text-[#111827]">
                                        What You Will Learn
                                    </h2>
                                    <ul className="mt-4 space-y-2.5">
                                        {outcomes.map((item) => (
                                            <li
                                                key={item}
                                                className="flex items-start gap-2.5 text-sm text-[#475569]"
                                            >
                                                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#0070F8]" />
                                                <span>{item}</span>
                                            </li>
                                        ))}
                                    </ul>
                                </div>
                            )}

                            {prerequisites.length > 0 && (
                                <div className="d2d-light-card rounded-2xl p-6 sm:p-8">
                                    <h2 className="text-xl font-bold text-[#111827]">
                                        Prerequisites
                                    </h2>
                                    <ul className="mt-4 space-y-2">
                                        {prerequisites.map((item) => (
                                            <li
                                                key={item}
                                                className="flex items-start gap-2.5 text-sm text-[#475569]"
                                            >
                                                <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#0070F8]" />
                                                <span>{item}</span>
                                            </li>
                                        ))}
                                    </ul>
                                </div>
                            )}
                        </div>
                    </div>
                </div>
            </section>

            {/* Related Courses */}
            {relatedCourses.length > 0 && (
                <section className="border-t border-[#E5EAF2] bg-white py-14 sm:py-20">
                    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                        <h2 className="text-2xl font-bold text-[#111827]">
                            Related Learning Tracks
                        </h2>
                        <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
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
