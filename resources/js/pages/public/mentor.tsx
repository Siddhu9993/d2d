import { Link } from '@inertiajs/react';
import {
    ArrowRight,
    CheckCircle2,
    Compass,
    Github,
    Globe,
    Instagram,
    Languages,
    Linkedin,
    Youtube,
} from 'lucide-react';
import { motion } from 'motion/react';
import { CourseCard } from '@/components/public/CourseCard';
import { SectionHeading } from '@/components/public/SectionHeading';
import { SeoHead } from '@/components/public/SeoHead';
import { Button } from '@/components/ui/button';
import { PublicLayout } from '@/layouts/PublicLayout';
import type { Course, MentorProfile } from '@/types';

type MentorPageProps = {
    mentor: MentorProfile;
    featuredCourses: Course[];
};

export default function MentorPage({
    mentor,
    featuredCourses,
}: MentorPageProps) {
    const socialItems = [
        {
            label: 'YouTube',
            href: mentor.social_links.youtube,
            icon: Youtube,
        },
        {
            label: 'Instagram',
            href: mentor.social_links.instagram,
            icon: Instagram,
        },
        {
            label: 'LinkedIn',
            href: mentor.social_links.linkedin,
            icon: Linkedin,
        },
        {
            label: 'GitHub',
            href: mentor.social_links.github,
            icon: Github,
        },
        {
            label: 'Website',
            href: mentor.social_links.website,
            icon: Globe,
        },
    ].filter((item) => Boolean(item.href));

    return (
        <PublicLayout>
            <SeoHead
                title={`${mentor.name} — Founder & Mentor`}
                description={mentor.biography}
                path="/mentor"
            />

            {/* Mentor Hero */}
            <section className="border-b border-[#E5EAF2] bg-white pt-12 pb-16 sm:pt-18 sm:pb-20">
                <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                    <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
                        <motion.div
                            initial={{ opacity: 0, y: 16 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.45 }}
                            className="lg:col-span-7"
                        >
                            <span className="inline-flex items-center gap-2 rounded-full border border-[#0070F8]/15 bg-[#EAF4FF] px-3.5 py-1 text-xs font-semibold text-[#0070F8]">
                                <Compass className="h-3.5 w-3.5" />
                                Founder & Mentor – Dream2Dev
                            </span>

                            <h1 className="mt-4 text-3xl font-extrabold tracking-tight text-[#111827] sm:text-5xl">
                                {mentor.name || 'Siddhesh Thorat'}
                            </h1>

                            <p className="mt-3 text-lg font-semibold text-[#0070F8]">
                                &ldquo;Helping aspiring developers learn, build
                                and grow through practical technology
                                education.&rdquo;
                            </p>

                            <p className="mt-4 text-base leading-relaxed text-[#64748B]">
                                {mentor.biography}
                            </p>

                            <div className="mt-6 flex items-center gap-2.5 rounded-xl border border-[#E5EAF2] bg-[#F5F7FC] px-4 py-3 text-sm font-medium text-[#111827]">
                                <Languages className="h-4 w-4 shrink-0 text-[#0070F8]" />
                                <span>
                                    Teaching Style:{' '}
                                    <span className="font-semibold text-[#0070F8]">
                                        Marathi + English
                                    </span>{' '}
                                    bilingual clarity
                                </span>
                            </div>

                            {socialItems.length > 0 && (
                                <div className="mt-6 flex flex-wrap gap-2.5">
                                    {socialItems.map((item) => {
                                        const Icon = item.icon;
                                        return (
                                            <a
                                                key={item.label}
                                                href={item.href ?? '#'}
                                                target="_blank"
                                                rel="noopener noreferrer"
                                                className="inline-flex items-center gap-2 rounded-xl border border-[#E5EAF2] bg-white px-4 py-2 text-xs font-semibold text-[#111827] transition-colors hover:border-[#0070F8]/40 hover:bg-[#EAF4FF] hover:text-[#0070F8]"
                                            >
                                                <Icon className="h-4 w-4" />
                                                {item.label}
                                            </a>
                                        );
                                    })}
                                </div>
                            )}

                            <div className="mt-8 flex flex-wrap gap-3">
                                <Button
                                    asChild
                                    className="d2d-gradient-bg h-11 rounded-xl border-0 px-6 font-semibold text-white"
                                >
                                    <Link href="/courses">
                                        Explore Learning Tracks
                                        <ArrowRight className="ml-2 h-4 w-4" />
                                    </Link>
                                </Button>
                                <Button
                                    asChild
                                    variant="outline"
                                    className="h-11 rounded-xl border-[#E5EAF2] bg-white px-6 font-semibold text-[#111827]"
                                >
                                    <Link href="/contact">Ask a Question</Link>
                                </Button>
                            </div>
                        </motion.div>

                        <motion.div
                            initial={{ opacity: 0, y: 16 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.5, delay: 0.08 }}
                            className="flex items-end justify-center lg:col-span-5"
                        >
                            <div className="relative flex w-full max-w-[380px] items-end justify-center overflow-hidden rounded-3xl border border-[#E5EAF2] bg-gradient-to-b from-[#EAF4FF] via-[#F5F7FC] to-white pt-8">
                                <div
                                    aria-hidden="true"
                                    className="absolute bottom-0 h-64 w-64 rounded-t-full bg-[#0070F8]/8"
                                />
                                <img
                                    src="/images/founder-siddhesh-cutout.png"
                                    alt={`${mentor.name || 'Siddhesh Thorat'}, Founder & Mentor at Dream2Dev`}
                                    loading="eager"
                                    className="relative z-10 h-auto max-h-[420px] w-auto object-contain object-bottom drop-shadow-[0_14px_26px_rgba(13,13,27,0.14)]"
                                />
                            </div>
                        </motion.div>
                    </div>
                </div>
            </section>

            {/* Focus Areas & Philosophy */}
            <section className="py-16 sm:py-24">
                <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                    <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
                        <div className="d2d-light-card rounded-2xl p-7 sm:p-8 lg:col-span-6">
                            <h2 className="text-xl font-bold text-[#111827]">
                                Teaching Philosophy
                            </h2>
                            <p className="mt-3 text-sm leading-relaxed text-[#64748B] sm:text-base">
                                Concept-first clarity in Marathi + English,
                                focusing on strong fundamentals, clean code, and
                                practical problem solving rather than rote
                                memorization.
                            </p>
                        </div>

                        <div className="d2d-light-card rounded-2xl p-7 sm:p-8 lg:col-span-6">
                            <h2 className="text-xl font-bold text-[#111827]">
                                Core Focus Areas
                            </h2>
                            <ul className="mt-4 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                                {mentor.expertise.map((item) => (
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
                    </div>
                </div>
            </section>

            {/* Featured Tracks */}
            {featuredCourses.length > 0 && (
                <section className="border-t border-[#E5EAF2] bg-white py-16 sm:py-24">
                    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                        <SectionHeading
                            eyebrow="Mentored Courses"
                            title="Featured Learning"
                            highlight="Tracks"
                            description="Explore structured tracks taught with concept-first clarity."
                        />

                        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
                            {featuredCourses.slice(0, 3).map((course) => (
                                <CourseCard key={course.id} course={course} />
                            ))}
                        </div>
                    </div>
                </section>
            )}
        </PublicLayout>
    );
}
