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
import type { Course, Faq, MentorProfile } from '@/types';

type CourseShowProps = {
    course: Course;
    relatedCourses: Course[];
    mentor?: MentorProfile;
    faqs?: Faq[];
};

export default function CourseShowPage({
    course,
    relatedCourses,
    mentor,
    faqs = [],
}: CourseShowProps) {
    const outcomes = course.learning_outcomes ?? [];
    const prerequisites = course.prerequisites ?? [];
    const projects = course.practical_projects ?? [];
    const techKey = getTechKeyForCourse(course.slug, course.category);

    return (
        <PublicLayout whatsappCourseTitle={course.title}>
            <SeoHead
                title={course.title}
                description={course.description}
                imageUrl={course.thumbnail_url}
                path={`/courses/${course.slug}`}
                jsonLd={{
                    '@context': 'https://schema.org',
                    '@type': 'Course',
                    name: course.title,
                    description: course.description,
                    provider: {
                        '@type': 'Organization',
                        name: 'Dream2Dev',
                    },
                }}
            />

            <section className="border-b border-white/10 bg-[#050609] pt-10 pb-14 sm:pt-14 sm:pb-18">
                <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                    <Link
                        href="/courses"
                        className="inline-flex items-center gap-1.5 text-sm font-medium text-slate-400 transition-colors hover:text-[#00B8F8]"
                    >
                        <ArrowLeft className="h-4 w-4" />
                        Back to Courses
                    </Link>

                    <div className="mt-6 grid grid-cols-1 gap-10 lg:grid-cols-12">
                        <div className="lg:col-span-8">
                            <div className="flex flex-wrap items-center gap-2.5">
                                <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-white/15 bg-white/[0.05]">
                                    <TechGlyph
                                        tech={techKey}
                                        className="h-6 w-6"
                                    />
                                </span>
                                <Badge className="border border-[#00B8F8]/35 bg-[#00B8F8]/10 font-semibold text-[#00B8F8]">
                                    {course.category}
                                </Badge>
                                <Badge
                                    variant="outline"
                                    className="border-white/15 bg-white/[0.04] text-white"
                                >
                                    {course.difficulty}
                                </Badge>
                            </div>

                            <h1 className="mt-4 font-display text-3xl font-bold tracking-[-0.025em] text-white sm:text-4xl">
                                {course.title}
                            </h1>

                            <p className="mt-4 text-base leading-relaxed text-slate-300 sm:text-lg">
                                {course.description}
                            </p>

                            {course.technologies.length > 0 && (
                                <div className="mt-6 flex flex-wrap gap-2">
                                    {course.technologies.map((tech) => (
                                        <span
                                            key={tech}
                                            className="rounded-lg border border-white/10 bg-white/[0.04] px-3 py-1.5 text-xs font-semibold text-slate-200"
                                        >
                                            {tech}
                                        </span>
                                    ))}
                                </div>
                            )}
                        </div>

                        <div className="lg:col-span-4">
                            <div className="d2d-glass-card rounded-2xl p-6">
                                <h2 className="text-base font-bold text-white">
                                    Track Overview
                                </h2>
                                <ul className="mt-4 space-y-3 text-sm text-slate-300">
                                    <li className="flex items-center gap-2.5">
                                        <Layers className="h-4 w-4 text-[#00B8F8]" />
                                        <span>Level: {course.difficulty}</span>
                                    </li>
                                    <li className="flex items-center gap-2.5">
                                        <BookOpen className="h-4 w-4 text-[#00B8F8]" />
                                        <span>
                                            {course.syllabus_summary.length}{' '}
                                            Syllabus Modules
                                        </span>
                                    </li>
                                    {course.duration && (
                                        <li className="flex items-center gap-2.5">
                                            <Clock className="h-4 w-4 text-[#00B8F8]" />
                                            <span>{course.duration}</span>
                                        </li>
                                    )}
                                    <li className="flex items-center gap-2.5">
                                        <Compass className="h-4 w-4 text-[#00B8F8]" />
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
                                        className="h-11 w-full rounded-xl border-white/15 bg-white/[0.04] font-semibold text-white"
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

            <section className="bg-[#080A17] py-14 sm:py-20">
                <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                    <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
                        <div className="d2d-glass-card rounded-2xl p-6 sm:p-8 lg:col-span-7">
                            <h2 className="text-xl font-bold text-white">
                                Syllabus Summary
                            </h2>
                            <ol className="mt-5 space-y-3">
                                {course.syllabus_summary.map((topic, idx) => (
                                    <li
                                        key={topic}
                                        className="flex items-start gap-3 rounded-xl border border-white/10 bg-white/[0.03] p-3.5 text-sm text-slate-200"
                                    >
                                        <span className="inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-md bg-[#00B8F8]/15 font-mono text-xs font-bold text-[#00B8F8]">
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
                                <div className="d2d-glass-card rounded-2xl p-6 sm:p-8">
                                    <h2 className="text-xl font-bold text-white">
                                        What You Will Learn
                                    </h2>
                                    <ul className="mt-4 space-y-2.5">
                                        {outcomes.map((item) => (
                                            <li
                                                key={item}
                                                className="flex items-start gap-2.5 text-sm text-slate-300"
                                            >
                                                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#00B8F8]" />
                                                <span>{item}</span>
                                            </li>
                                        ))}
                                    </ul>
                                </div>
                            )}

                            {prerequisites.length > 0 && (
                                <div className="d2d-glass-card rounded-2xl p-6 sm:p-8">
                                    <h2 className="text-xl font-bold text-white">
                                        Prerequisites
                                    </h2>
                                    <ul className="mt-4 space-y-2">
                                        {prerequisites.map((item) => (
                                            <li
                                                key={item}
                                                className="flex items-start gap-2.5 text-sm text-slate-300"
                                            >
                                                <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#00B8F8]" />
                                                <span>{item}</span>
                                            </li>
                                        ))}
                                    </ul>
                                </div>
                            )}

                            {projects.length > 0 && (
                                <div className="d2d-glass-card rounded-2xl p-6 sm:p-8">
                                    <h2 className="text-xl font-bold text-white">
                                        Practical Projects
                                    </h2>
                                    <ul className="mt-4 space-y-2">
                                        {projects.map((item) => (
                                            <li
                                                key={item}
                                                className="flex items-start gap-2.5 text-sm text-slate-300"
                                            >
                                                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#00B8F8]" />
                                                <span>{item}</span>
                                            </li>
                                        ))}
                                    </ul>
                                </div>
                            )}

                            {mentor && (
                                <div className="d2d-glass-card rounded-2xl p-6 sm:p-8">
                                    <h2 className="text-xl font-bold text-white">
                                        Course Mentor
                                    </h2>
                                    <p className="mt-2 text-base font-semibold text-[#00B8F8]">
                                        {mentor.name}
                                    </p>
                                    <p className="text-xs text-slate-400">
                                        {mentor.designation}
                                    </p>
                                    <p className="mt-3 line-clamp-3 text-sm text-slate-300">
                                        {mentor.biography}
                                    </p>
                                    <Link
                                        href="/mentor"
                                        className="mt-4 inline-flex items-center gap-1 text-xs font-semibold text-[#00B8F8] hover:underline"
                                    >
                                        View Mentor Profile
                                        <ArrowRight className="h-3.5 w-3.5" />
                                    </Link>
                                </div>
                            )}
                        </div>
                    </div>

                    {faqs.length > 0 && (
                        <div className="d2d-glass-card mt-10 rounded-2xl p-6 sm:p-8">
                            <h2 className="text-xl font-bold text-white">
                                Frequently Asked Questions
                            </h2>
                            <div className="mt-4 grid grid-cols-1 gap-4 md:grid-cols-2">
                                {faqs.slice(0, 4).map((faq) => (
                                    <div
                                        key={faq.id}
                                        className="rounded-xl border border-white/10 bg-white/[0.03] p-4"
                                    >
                                        <p className="text-sm font-bold text-white">
                                            {faq.question}
                                        </p>
                                        <p className="mt-1.5 text-xs leading-relaxed text-slate-400">
                                            {faq.answer}
                                        </p>
                                    </div>
                                ))}
                            </div>
                        </div>
                    )}
                </div>
            </section>

            {/* Sticky Mobile/Desktop Enquiry Bar */}
            <div className="sticky bottom-3 z-30 mx-auto mb-6 max-w-3xl px-4">
                <div className="flex items-center justify-between gap-4 rounded-2xl border border-[#00B8F8]/35 bg-[#0e101c]/95 px-5 py-3 shadow-2xl backdrop-blur-xl">
                    <div className="min-w-0">
                        <p className="truncate text-sm font-bold text-white">
                            {course.title}
                        </p>
                        <p className="text-xs text-slate-400">
                            Have questions? Request syllabus &amp; batch
                            details.
                        </p>
                    </div>
                    <Button
                        asChild
                        size="sm"
                        className="d2d-gradient-bg shrink-0 rounded-full border-0 px-5 font-semibold text-white"
                    >
                        <Link
                            href={`/contact?course=${encodeURIComponent(course.slug)}`}
                        >
                            Enquire Now
                            <ArrowRight className="ml-1.5 h-3.5 w-3.5" />
                        </Link>
                    </Button>
                </div>
            </div>

            {relatedCourses.length > 0 && (
                <section className="border-t border-white/10 bg-[#050609] py-14 sm:py-20">
                    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                        <h2 className="text-2xl font-bold text-white">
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
