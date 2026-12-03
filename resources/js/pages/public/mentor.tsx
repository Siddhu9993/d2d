import { Link } from '@inertiajs/react';
import {
    ArrowRight,
    CheckCircle2,
    Code2,
    Github,
    Globe,
    GraduationCap,
    Instagram,
    Linkedin,
    Youtube,
} from 'lucide-react';
import { motion } from 'motion/react';
import { CourseCard } from '@/components/public/CourseCard';
import { SectionHeading } from '@/components/public/SectionHeading';
import { SeoHead } from '@/components/public/SeoHead';
import { Badge } from '@/components/ui/badge';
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
                title={`${mentor.name} — Mentor`}
                description={mentor.designation}
                imageUrl={mentor.profile_image_url}
                path="/mentor"
            />

            <section className="pt-10 pb-14 sm:pt-20 sm:pb-20">
                <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                    <motion.div
                        initial={{ opacity: 0, y: 18 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.45 }}
                        className="d2d-glow rounded-3xl border border-[#00B8F8]/30 bg-[#151729] p-5 sm:p-10 lg:p-12"
                    >
                        <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12 lg:gap-10">
                            <div className="min-w-0 lg:col-span-4">
                                <div className="rounded-2xl border border-[#00B8F8]/25 bg-[#0D0D1B] p-5 text-center sm:p-7">
                                    {mentor.profile_image_url ? (
                                        <div className="mx-auto aspect-[3/4] w-full max-w-[230px] overflow-hidden rounded-2xl border border-[#00B8F8]/35 bg-black">
                                            <img
                                                src={mentor.profile_image_url}
                                                alt={mentor.name}
                                                className="h-full w-full object-cover object-top"
                                            />
                                        </div>
                                    ) : (
                                        <div className="mx-auto flex h-36 w-36 items-center justify-center rounded-2xl border border-[#00B8F8]/35 bg-gradient-to-br from-[#00B8F8]/20 to-[#0070F8]/25">
                                            <GraduationCap className="h-16 w-16 text-[#00B8F8]" />
                                        </div>
                                    )}

                                    <h1 className="mt-5 text-2xl font-bold text-white sm:mt-6">
                                        {mentor.name}
                                    </h1>
                                    <p className="mt-1.5 text-sm font-medium text-[#00B8F8]">
                                        {mentor.designation}
                                    </p>

                                    {socialItems.length > 0 && (
                                        <div className="mt-5 flex flex-wrap justify-center gap-2.5 sm:mt-6">
                                            {socialItems.map((item) => {
                                                const Icon = item.icon;
                                                return (
                                                    <a
                                                        key={item.label}
                                                        href={item.href ?? '#'}
                                                        target="_blank"
                                                        rel="noopener noreferrer"
                                                        className="inline-flex items-center gap-1.5 rounded-xl border border-[#00B8F8]/25 bg-[#151729] px-3.5 py-2 text-xs font-medium text-slate-200 transition-colors hover:border-[#00B8F8]/60 hover:bg-[#1D2340] hover:text-[#00B8F8]"
                                                    >
                                                        <Icon className="h-3.5 w-3.5 text-[#00B8F8]" />
                                                        {item.label}
                                                    </a>
                                                );
                                            })}
                                        </div>
                                    )}
                                </div>
                            </div>

                            <div className="min-w-0 lg:col-span-8">
                                <Badge className="border border-[#00B8F8]/35 bg-[#0D0D1B] text-[#00B8F8]">
                                    Founder &amp; Lead Mentor
                                </Badge>
                                <h2 className="mt-4 text-[clamp(1.65rem,4.6vw,2.65rem)] leading-[1.18] font-bold text-white">
                                    Guiding Learners From Syntax to{' '}
                                    <span className="d2d-gradient-text">
                                        Software Engineering
                                    </span>
                                </h2>
                                <p className="mt-5 text-sm leading-relaxed text-slate-300 sm:text-base">
                                    {mentor.biography}
                                </p>

                                <div className="mt-7 flex flex-col gap-3 sm:mt-8 sm:flex-row sm:flex-wrap sm:gap-4">
                                    <Button
                                        asChild
                                        size="lg"
                                        className="d2d-gradient-bg w-full border-0 font-semibold text-white hover:opacity-95 sm:w-auto"
                                    >
                                        <Link href="/contact">
                                            Connect &amp; Enquire
                                            <ArrowRight className="ml-2 h-4 w-4" />
                                        </Link>
                                    </Button>
                                    <Button
                                        asChild
                                        size="lg"
                                        variant="outline"
                                        className="w-full border-[#00B8F8]/35 bg-[#0D0D1B] text-white hover:bg-[#1D2340] hover:text-[#00B8F8] sm:w-auto"
                                    >
                                        <Link href="/videos">
                                            Watch Video Lectures
                                        </Link>
                                    </Button>
                                </div>
                            </div>
                        </div>
                    </motion.div>
                </div>
            </section>

            {/* Core Expertise */}
            <section className="border-t border-[#00B8F8]/15 bg-[#151729]/30 py-14 sm:py-20">
                <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                    <SectionHeading
                        eyebrow="Technical Expertise"
                        title="Core Domains Taught by"
                        highlight={mentor.name}
                        description="Focused, hands-on instruction spanning core programming languages, mobile apps, data, and AI."
                    />

                    <div className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:mt-12 lg:grid-cols-4">
                        {mentor.expertise.map((area) => (
                            <div
                                key={area}
                                className="d2d-surface-card flex min-w-0 items-center gap-3.5 rounded-2xl p-5"
                            >
                                <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-[#00B8F8]/30 bg-[#0D0D1B] text-[#00B8F8]">
                                    <Code2 className="h-5 w-5" />
                                </span>
                                <span className="min-w-0 text-sm font-semibold text-white">
                                    {area}
                                </span>
                            </div>
                        ))}
                    </div>

                    {mentor.achievements.length > 0 && (
                        <div className="mt-10 rounded-2xl border border-[#00B8F8]/20 bg-[#151729] p-6 sm:mt-12 sm:p-8">
                            <h3 className="text-lg font-bold text-white">
                                Highlights &amp; Milestones
                            </h3>
                            <ul className="mt-4 grid grid-cols-1 gap-3 md:grid-cols-2">
                                {mentor.achievements.map((item) => (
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
                </div>
            </section>

            {/* Featured Courses */}
            <section className="border-t border-[#00B8F8]/15 py-14 sm:py-20">
                <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                    <div className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-end">
                        <SectionHeading
                            align="left"
                            eyebrow="Curriculum"
                            title="Featured Tracks With"
                            highlight="Dream2Dev"
                        />
                        <Button
                            asChild
                            variant="outline"
                            className="w-full border-[#00B8F8]/35 bg-[#151729] text-white hover:bg-[#1D2340] hover:text-[#00B8F8] md:w-auto"
                        >
                            <Link href="/courses">
                                Explore All Courses
                                <ArrowRight className="ml-2 h-4 w-4" />
                            </Link>
                        </Button>
                    </div>

                    <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-4">
                        {featuredCourses.map((course) => (
                            <CourseCard key={course.id} course={course} />
                        ))}
                    </div>
                </div>
            </section>
        </PublicLayout>
    );
}
