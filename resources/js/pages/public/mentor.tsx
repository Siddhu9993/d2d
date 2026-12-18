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

            <section className="border-b border-white/10 bg-[#050609] pt-12 pb-16 sm:pt-18 sm:pb-20">
                <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                    <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
                        <motion.div
                            initial={{ opacity: 0, y: 16 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.45 }}
                            className="lg:col-span-7"
                        >
                            <span className="inline-flex items-center gap-2 rounded-full border border-[#00B8F8]/30 bg-[#00B8F8]/10 px-3.5 py-1 text-xs font-semibold text-[#00B8F8]">
                                <Compass className="h-3.5 w-3.5" />
                                Founder & Mentor – Dream2Dev
                            </span>

                            <h1 className="mt-4 font-display text-3xl font-bold tracking-[-0.025em] text-white sm:text-5xl">
                                {mentor.name || 'Siddhesh Thorat'}
                            </h1>

                            <p className="mt-3 text-lg font-semibold text-[#00B8F8]">
                                &ldquo;Helping aspiring developers learn, build
                                and grow through practical technology
                                education.&rdquo;
                            </p>

                            <p className="mt-4 text-base leading-relaxed text-slate-300">
                                {mentor.biography}
                            </p>

                            <div className="mt-6 flex items-center gap-2.5 rounded-xl border border-white/10 bg-white/[0.03] px-4 py-3 text-sm font-medium text-white">
                                <Languages className="h-4 w-4 shrink-0 text-[#00B8F8]" />
                                <span>
                                    Teaching Style:{' '}
                                    <span className="font-semibold text-[#00B8F8]">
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
                                                className="inline-flex items-center gap-2 rounded-xl border border-white/15 bg-white/[0.04] px-4 py-2 text-xs font-semibold text-white transition-colors hover:border-[#00B8F8]/50 hover:text-[#00B8F8]"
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
                                    className="d2d-gradient-bg d2d-glow-sm h-11 rounded-xl border-0 px-6 font-semibold text-white"
                                >
                                    <Link href="/courses">
                                        Explore Learning Tracks
                                        <ArrowRight className="ml-2 h-4 w-4" />
                                    </Link>
                                </Button>
                                <Button
                                    asChild
                                    variant="outline"
                                    className="h-11 rounded-xl border-white/15 bg-white/[0.04] px-6 font-semibold text-white"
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
                            <div className="relative flex w-full max-w-[380px] items-end justify-center overflow-hidden rounded-3xl border border-white/10 bg-[radial-gradient(circle_at_bottom,rgba(0,184,248,0.18),transparent_65%)] pt-8">
                                <div
                                    aria-hidden="true"
                                    className="d2d-breathe-aura pointer-events-none absolute bottom-4 h-64 w-64 rounded-full bg-[#0070F8]/20 blur-3xl"
                                />
                                <img
                                    src="/images/founder-siddhesh-cutout.png"
                                    alt={`${mentor.name || 'Siddhesh Thorat'}, Founder & Mentor at Dream2Dev`}
                                    loading="eager"
                                    className="relative z-10 h-auto max-h-[420px] w-auto object-contain object-bottom drop-shadow-[0_14px_28px_rgba(0,112,248,0.22)]"
                                />
                            </div>
                        </motion.div>
                    </div>
                </div>
            </section>

            <section className="bg-[#080A17] py-16 sm:py-24">
                <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                    <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
                        <div className="d2d-glass-card rounded-2xl p-7 sm:p-8 lg:col-span-6">
                            <h2 className="text-xl font-bold text-white">
                                Why Learn From This Mentor?
                            </h2>
                            <p className="mt-3 text-sm leading-relaxed text-slate-400 sm:text-base">
                                Concept-first clarity in Marathi + English,
                                focusing on strong fundamentals, clean code, and
                                practical problem solving rather than rote
                                memorization. Every session connects theory to
                                real software engineering workflows.
                            </p>
                            <div className="mt-6">
                                <Button
                                    asChild
                                    className="d2d-gradient-bg rounded-full border-0 px-6 font-semibold text-white"
                                >
                                    <Link href="/contact">
                                        Enquire With Mentor
                                        <ArrowRight className="ml-2 h-4 w-4" />
                                    </Link>
                                </Button>
                            </div>
                        </div>

                        <div className="d2d-glass-card rounded-2xl p-7 sm:p-8 lg:col-span-6">
                            <h2 className="text-xl font-bold text-white">
                                Core Focus Areas
                            </h2>
                            <ul className="mt-4 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                                {mentor.expertise.map((item) => (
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
                    </div>
                </div>
            </section>

            {featuredCourses.length > 0 && (
                <section className="border-t border-white/10 bg-[#050609] py-16 sm:py-24">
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
