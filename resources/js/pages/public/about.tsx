import { Link } from '@inertiajs/react';
import {
    ArrowRight,
    BookOpen,
    Compass,
    Eye,
    Hammer,
    Languages,
    Lightbulb,
    Target,
    TrendingUp,
} from 'lucide-react';
import { motion } from 'motion/react';
import { SectionHeading } from '@/components/public/SectionHeading';
import { SeoHead } from '@/components/public/SeoHead';
import { TechGlyph } from '@/components/public/TechIcons';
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
        title: 'Develop Engineering Confidence',
        description:
            'Strengthen problem-solving ability, system design thinking, and technical clarity for long-term software careers.',
    },
] as const;

export default function AboutPage({ site, mentor }: AboutPageProps) {
    return (
        <PublicLayout>
            <SeoHead
                title="About Dream2Dev"
                description="Dream2Dev is a technology education initiative founded by Siddhesh Thorat to help learners transition from programming fundamentals to real-world software engineering."
                path="/about"
            />

            <section className="border-b border-white/10 bg-[#050609] pt-12 pb-16 sm:pt-18 sm:pb-20">
                <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                    <motion.div
                        initial={{ opacity: 0, y: 16 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.45 }}
                    >
                        <SectionHeading
                            eyebrow="About Dream2Dev"
                            title="Building the Next Generation of"
                            highlight="Developers."
                            description={
                                site.about_summary ||
                                'Dream2Dev is a technology learning platform focused on helping students understand programming, develop practical skills and build confidence through structured learning.'
                            }
                        />
                    </motion.div>

                    <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2">
                        <div className="d2d-glass-card rounded-2xl p-7 sm:p-8">
                            <span className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-[#00B8F8]/30 bg-[#00B8F8]/10 text-[#00B8F8]">
                                <Target className="h-5 w-5" />
                            </span>
                            <h2 className="mt-4 text-xl font-bold text-white">
                                Our Mission
                            </h2>
                            <p className="mt-2.5 text-sm leading-relaxed text-slate-400 sm:text-base">
                                {site.mission ||
                                    'To make practical, concept-first software engineering education accessible and understandable through clear Marathi + English mentorship.'}
                            </p>
                        </div>

                        <div className="d2d-glass-card rounded-2xl p-7 sm:p-8">
                            <span className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-[#00B8F8]/30 bg-[#00B8F8]/10 text-[#00B8F8]">
                                <Eye className="h-5 w-5" />
                            </span>
                            <h2 className="mt-4 text-xl font-bold text-white">
                                Our Vision
                            </h2>
                            <p className="mt-2.5 text-sm leading-relaxed text-slate-400 sm:text-base">
                                {site.vision ||
                                    'Helping aspiring developers move beyond surface-level tutorials to genuinely understand systems, write clean code, and build impactful software.'}
                            </p>
                        </div>
                    </div>
                </div>
            </section>

            <section className="bg-[#080A17] py-16 sm:py-24">
                <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                    <div className="overflow-hidden rounded-3xl border border-white/10 bg-[#0e101c]/90 shadow-2xl">
                        <div className="grid grid-cols-1 items-center lg:grid-cols-12">
                            <div className="relative flex items-end justify-center bg-[radial-gradient(circle_at_bottom,rgba(0,184,248,0.18),transparent_65%)] px-6 pt-10 lg:col-span-5 lg:h-full">
                                <div
                                    aria-hidden="true"
                                    className="d2d-breathe-aura pointer-events-none absolute bottom-4 h-68 w-68 rounded-full bg-[#0070F8]/20 blur-3xl"
                                />
                                <img
                                    src="/images/founder-siddhesh-cutout.png"
                                    alt={`${mentor.name || 'Siddhesh Thorat'}, Founder & Mentor at Dream2Dev`}
                                    loading="lazy"
                                    className="relative z-10 h-auto max-h-[360px] w-auto object-contain object-bottom drop-shadow-[0_14px_28px_rgba(0,112,248,0.22)]"
                                />
                            </div>

                            <div className="p-7 sm:p-10 lg:col-span-7 lg:p-12">
                                <span className="inline-flex items-center gap-2 rounded-full border border-[#00B8F8]/30 bg-[#00B8F8]/10 px-3.5 py-1 text-xs font-semibold text-[#00B8F8]">
                                    <Compass className="h-3.5 w-3.5" />
                                    Founder & Mentor
                                </span>
                                <h2 className="mt-4 text-2xl font-bold text-white sm:text-3xl">
                                    {mentor.name || 'Siddhesh Thorat'}
                                </h2>
                                <p className="mt-2 text-sm font-semibold text-[#00B8F8]">
                                    {mentor.designation ||
                                        'Founder & Mentor – Dream2Dev'}
                                </p>
                                <p className="mt-4 text-sm leading-relaxed text-slate-300 sm:text-base">
                                    {mentor.biography ||
                                        'Helping aspiring developers learn, build and grow through practical technology education.'}
                                </p>

                                <div className="mt-6 flex flex-wrap gap-2">
                                    {[
                                        {
                                            tech: 'java' as const,
                                            label: 'Java',
                                        },
                                        {
                                            tech: 'cpp' as const,
                                            label: 'C / C++',
                                        },
                                        {
                                            tech: 'flutter' as const,
                                            label: 'Flutter',
                                        },
                                        {
                                            tech: 'python' as const,
                                            label: 'Python',
                                        },
                                        { tech: 'sql' as const, label: 'SQL' },
                                        { tech: 'ai' as const, label: 'AI' },
                                    ].map((t) => (
                                        <span
                                            key={t.label}
                                            className="inline-flex items-center gap-1.5 rounded-lg border border-white/10 bg-white/[0.04] px-3 py-1.5 text-xs font-medium text-white"
                                        >
                                            <TechGlyph
                                                tech={t.tech}
                                                className="h-4 w-4"
                                            />
                                            {t.label}
                                        </span>
                                    ))}
                                </div>

                                <div className="mt-7 flex flex-wrap gap-3">
                                    <Button
                                        asChild
                                        className="d2d-gradient-bg rounded-xl border-0 font-semibold text-white"
                                    >
                                        <Link href="/mentor">
                                            Meet Your Mentor
                                            <ArrowRight className="ml-2 h-4 w-4" />
                                        </Link>
                                    </Button>
                                    <Button
                                        asChild
                                        variant="outline"
                                        className="rounded-xl border-white/15 bg-white/[0.04] text-white"
                                    >
                                        <Link href="/courses">
                                            Explore Courses
                                        </Link>
                                    </Button>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            <section className="border-t border-white/10 bg-[#050609] py-16 sm:py-24">
                <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                    <SectionHeading
                        eyebrow="Methodology"
                        title="Learn. Build."
                        highlight="Grow."
                        description="Every track at Dream2Dev follows a clear three-stage learning progression."
                    />

                    <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-3">
                        {JOURNEY_STAGES.map((stage) => {
                            const Icon = stage.icon;

                            return (
                                <div
                                    key={stage.phase}
                                    className="d2d-glass-card rounded-2xl p-7"
                                >
                                    <div className="flex items-center justify-between">
                                        <span className="d2d-gradient-bg inline-flex h-11 w-11 items-center justify-center rounded-xl text-white">
                                            <Icon className="h-5 w-5" />
                                        </span>
                                        <span className="font-mono text-xs font-bold tracking-wider text-[#00B8F8] uppercase">
                                            {stage.phase} • {stage.label}
                                        </span>
                                    </div>
                                    <h3 className="mt-5 text-lg font-bold text-white">
                                        {stage.title}
                                    </h3>
                                    <p className="mt-2.5 text-sm leading-relaxed text-slate-400">
                                        {stage.description}
                                    </p>
                                </div>
                            );
                        })}
                    </div>

                    <div className="d2d-glass-card mt-12 flex flex-col items-center justify-between gap-6 rounded-2xl p-7 sm:flex-row sm:p-9">
                        <div className="flex items-start gap-4">
                            <span className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-[#00B8F8]/30 bg-[#00B8F8]/10 text-[#00B8F8]">
                                <Languages className="h-5 w-5" />
                            </span>
                            <div>
                                <h3 className="text-base font-bold text-white">
                                    Concept-First Bilingual Clarity
                                </h3>
                                <p className="mt-1 text-sm text-slate-400">
                                    Marathi + English instruction designed to
                                    help students understand core engineering
                                    concepts deeply.
                                </p>
                            </div>
                        </div>
                        <Button
                            asChild
                            className="d2d-gradient-bg shrink-0 rounded-xl border-0 px-6 font-semibold text-white"
                        >
                            <Link href="/contact">
                                <Lightbulb className="mr-2 h-4 w-4" />
                                Enquire Now
                            </Link>
                        </Button>
                    </div>
                </div>
            </section>
        </PublicLayout>
    );
}
