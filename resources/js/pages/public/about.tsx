import { Link } from '@inertiajs/react';
import {
    ArrowRight,
    BookOpen,
    Compass,
    Eye,
    Hammer,
    Layers,
    Lightbulb,
    Rocket,
    Target,
    TrendingUp,
} from 'lucide-react';
import { motion } from 'motion/react';
import { SectionHeading } from '@/components/public/SectionHeading';
import { SeoHead } from '@/components/public/SeoHead';
import { Button } from '@/components/ui/button';
import { PublicLayout } from '@/layouts/PublicLayout';
import type { MentorProfile, SiteSettings } from '@/types';

type AboutPageProps = {
    site: SiteSettings;
    mentor: MentorProfile;
};

const JOURNEY_STAGES = [
    {
        phase: '01',
        label: 'Learn',
        icon: BookOpen,
        title: 'Build Strong Fundamentals',
        description:
            'Understand how programming languages, memory, data structures, and databases actually work before jumping into frameworks.',
    },
    {
        phase: '02',
        label: 'Build',
        icon: Hammer,
        title: 'Create Real-World Projects',
        description:
            'Translate theory into clean, modular applications across Java, C/C++, Flutter, SQL, Data Analytics, and AI.',
    },
    {
        phase: '03',
        label: 'Grow',
        icon: TrendingUp,
        title: 'Think Like an Engineer',
        description:
            'Develop architectural reasoning, debugging discipline, and system design intuition to adapt as technology evolves.',
    },
] as const;

const PHILOSOPHY_PILLARS = [
    {
        icon: Lightbulb,
        title: 'First-Principles Understanding',
        description:
            'We focus on why a language feature, data structure, or architectural pattern exists before writing abstractions on top of it.',
    },
    {
        icon: Layers,
        title: 'Build Beyond Toy Examples',
        description:
            'Learners transition from isolated syntax exercises to structured, multi-module applications with clean separation of concerns.',
    },
    {
        icon: Target,
        title: 'Consistent Engineering Habits',
        description:
            'Readable naming, edge-case thinking, debugging discipline, and version control habits are taught as core skills from day one.',
    },
] as const;

export default function AboutPage({ site, mentor }: AboutPageProps) {
    return (
        <PublicLayout>
            <SeoHead
                title="About Dream2Dev"
                description={site.about_summary}
                path="/about"
            />

            <section className="pt-12 pb-12 sm:pt-20 sm:pb-16">
                <div className="mx-auto max-w-5xl px-4 text-center sm:px-6 lg:px-8">
                    <motion.div
                        initial={{ opacity: 0, y: 16 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.4 }}
                    >
                        <SectionHeading
                            eyebrow={`About ${site.brand_name}`}
                            title="Empowering the Next Wave of"
                            highlight="Practical Developers"
                            description={site.about_summary}
                        />
                    </motion.div>
                </div>
            </section>

            {/* Brand Story */}
            <section className="border-t border-[#00B8F8]/15 py-14 sm:py-20">
                <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-8 px-4 sm:px-6 lg:grid-cols-12 lg:gap-10 lg:px-8">
                    <div className="min-w-0 lg:col-span-5">
                        <div className="d2d-glow overflow-hidden rounded-3xl border border-[#00B8F8]/30 bg-[#151729] p-5 text-center sm:p-6">
                            <div className="mx-auto aspect-[3/4] w-full max-w-[280px] overflow-hidden rounded-2xl border border-[#00B8F8]/30 bg-black">
                                <img
                                    src="/images/founder-siddhesh.jpg"
                                    alt="Siddhesh Thorat, Founder and Mentor of Dream2Dev, wearing the official Dream2Dev hoodie"
                                    loading="lazy"
                                    className="h-full w-full object-cover object-top"
                                />
                            </div>
                            <div className="mt-5 flex items-center justify-center gap-3">
                                <img
                                    src="/images/dream2dev-logo.jpg"
                                    alt="Dream2Dev Official Logo"
                                    className="h-10 w-10 rounded-lg border border-[#00B8F8]/30 object-cover"
                                />
                                <div className="text-left">
                                    <p className="text-base font-bold text-white">
                                        {site.brand_name}
                                    </p>
                                    <p className="text-[11px] font-semibold tracking-widest text-[#00B8F8] uppercase">
                                        {site.tagline}
                                    </p>
                                </div>
                            </div>
                            <p className="mt-3 text-xs text-slate-300">
                                Founded by{' '}
                                <span className="font-semibold text-white">
                                    {mentor.name}
                                </span>{' '}
                                · Marathi + English
                            </p>
                        </div>
                    </div>

                    <div className="min-w-0 lg:col-span-7">
                        <span className="font-mono text-xs font-semibold tracking-wider text-[#00B8F8] uppercase">
                            Our Brand Story
                        </span>
                        <h2 className="mt-3 text-[clamp(1.6rem,4vw,2.25rem)] leading-[1.2] font-bold text-white">
                            Why Dream2Dev Exists
                        </h2>
                        <p className="mt-5 text-sm leading-relaxed text-slate-300 sm:text-base">
                            {site.brand_story}
                        </p>
                        <p className="mt-4 text-sm leading-relaxed text-slate-300 sm:text-base">
                            {site.teaching_philosophy}
                        </p>
                    </div>
                </div>
            </section>

            {/* Learn -> Build -> Grow Visual Journey */}
            <section className="border-t border-[#00B8F8]/15 bg-[#151729]/30 py-14 sm:py-20">
                <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                    <SectionHeading
                        eyebrow="Our Core Rhythm"
                        title="Learn → Build →"
                        highlight="Grow"
                        description="Dream2Dev is structured around a clear progression from understanding fundamentals to shipping real software."
                    />

                    <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-3 lg:mt-12">
                        {JOURNEY_STAGES.map((stage) => {
                            const Icon = stage.icon;
                            return (
                                <div
                                    key={stage.phase}
                                    className="d2d-surface-card relative min-w-0 rounded-2xl p-6 sm:p-7"
                                >
                                    <div className="flex items-center justify-between gap-3">
                                        <span className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-[#00B8F8]/30 bg-[#0D0D1B] text-[#00B8F8]">
                                            <Icon className="h-5 w-5" />
                                        </span>
                                        <span className="rounded-full border border-[#00B8F8]/25 bg-[#0D0D1B] px-3 py-1 font-mono text-xs font-bold text-[#00B8F8] uppercase">
                                            {stage.phase} · {stage.label}
                                        </span>
                                    </div>
                                    <h3 className="mt-5 text-lg font-bold text-white">
                                        {stage.title}
                                    </h3>
                                    <p className="mt-2.5 text-sm leading-relaxed text-slate-300">
                                        {stage.description}
                                    </p>
                                </div>
                            );
                        })}
                    </div>
                </div>
            </section>

            {/* Mission & Vision */}
            <section className="border-t border-[#00B8F8]/15 py-14 sm:py-20">
                <div className="mx-auto grid max-w-7xl grid-cols-1 gap-6 px-4 sm:px-6 md:grid-cols-2 lg:px-8">
                    <div className="d2d-surface-card min-w-0 rounded-3xl p-6 sm:p-10">
                        <div className="inline-flex h-12 w-12 items-center justify-center rounded-xl border border-[#00B8F8]/30 bg-[#0D0D1B] text-[#00B8F8]">
                            <Compass className="h-6 w-6" />
                        </div>
                        <h2 className="mt-6 text-2xl font-bold text-white">
                            Our Mission
                        </h2>
                        <p className="mt-3 text-sm leading-relaxed text-slate-300 sm:text-base">
                            {site.mission}
                        </p>
                    </div>

                    <div className="d2d-surface-card min-w-0 rounded-3xl p-6 sm:p-10">
                        <div className="inline-flex h-12 w-12 items-center justify-center rounded-xl border border-[#0070F8]/35 bg-[#0D0D1B] text-[#0070F8]">
                            <Eye className="h-6 w-6" />
                        </div>
                        <h2 className="mt-6 text-2xl font-bold text-white">
                            Our Vision
                        </h2>
                        <p className="mt-3 text-sm leading-relaxed text-slate-300 sm:text-base">
                            {site.vision}
                        </p>
                    </div>
                </div>
            </section>

            {/* Teaching Philosophy */}
            <section className="border-t border-[#00B8F8]/15 bg-[#151729]/30 py-14 sm:py-20">
                <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                    <SectionHeading
                        eyebrow="Teaching Philosophy"
                        title="How We Approach"
                        highlight="Technical Mastery"
                        description="Structured mentorship built around clarity, repetition with purpose, and real-world software engineering."
                    />

                    <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-3 lg:mt-12">
                        {PHILOSOPHY_PILLARS.map((pillar) => {
                            const Icon = pillar.icon;
                            return (
                                <div
                                    key={pillar.title}
                                    className="d2d-surface-card min-w-0 rounded-2xl p-6 sm:p-7"
                                >
                                    <div className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-[#00B8F8]/30 bg-[#0D0D1B] text-[#00B8F8]">
                                        <Icon className="h-5 w-5" />
                                    </div>
                                    <h3 className="mt-5 text-lg font-bold text-white">
                                        {pillar.title}
                                    </h3>
                                    <p className="mt-2.5 text-sm leading-relaxed text-slate-300">
                                        {pillar.description}
                                    </p>
                                </div>
                            );
                        })}
                    </div>

                    <div className="mt-12 flex flex-col items-center justify-center gap-3 sm:mt-14 sm:flex-row sm:gap-4">
                        <Button
                            asChild
                            size="lg"
                            className="d2d-gradient-bg w-full border-0 font-semibold text-white hover:opacity-95 sm:w-auto"
                        >
                            <Link href="/courses">
                                <Rocket className="mr-2 h-4 w-4" />
                                Explore Courses
                            </Link>
                        </Button>
                        <Button
                            asChild
                            size="lg"
                            variant="outline"
                            className="w-full border-[#00B8F8]/35 bg-[#151729] text-white hover:bg-[#1D2340] hover:text-[#00B8F8] sm:w-auto"
                        >
                            <Link href="/mentor">
                                Meet {mentor.name}
                                <ArrowRight className="ml-2 h-4 w-4" />
                            </Link>
                        </Button>
                    </div>
                </div>
            </section>
        </PublicLayout>
    );
}
