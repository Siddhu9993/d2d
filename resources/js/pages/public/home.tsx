import { Link } from '@inertiajs/react';
import {
    ArrowRight,
    BookOpen,
    ChevronDown,
    Code2,
    Compass,
    Cpu,
    GraduationCap,
    Languages,
    Layers,
    PlayCircle,
    Rocket,
    Sparkles,
    Terminal,
    UserCheck,
} from 'lucide-react';
import { motion } from 'motion/react';
import { useMemo, useState } from 'react';
import { CourseCard } from '@/components/public/CourseCard';
import { SectionHeading } from '@/components/public/SectionHeading';
import { SeoHead } from '@/components/public/SeoHead';
import { VideoCard } from '@/components/public/VideoCard';
import { VideoPlayerModal } from '@/components/public/VideoPlayerModal';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { PublicLayout } from '@/layouts/PublicLayout';
import type {
    Course,
    MentorProfile,
    SiteSettings,
    YoutubeVideo,
} from '@/types';

type HomePageProps = {
    site: SiteSettings;
    mentor: MentorProfile;
    featuredCourses: Course[];
    allCourses: Course[];
    featuredVideos: YoutubeVideo[];
};

const FOUNDER_IMAGE = '/images/founder-siddhesh.jpg';

const WHY_CHOOSE_ITEMS = [
    {
        icon: Terminal,
        title: 'Concept-First Clarity',
        description:
            'Understand how memory, types, execution models, and algorithms work beneath the syntax instead of memorizing isolated snippets.',
    },
    {
        icon: Languages,
        title: 'Marathi + English Teaching',
        description:
            'Complex engineering ideas explained naturally in Marathi + English so learners grasp core logic without language barriers.',
    },
    {
        icon: Layers,
        title: 'Structured Project Building',
        description:
            'Apply core concepts to modular builds across Java, C/C++, Flutter, SQL, Data Analytics, and AI workflows.',
    },
    {
        icon: Cpu,
        title: 'Future-Ready Tech Stack',
        description:
            'Combine foundational computer science topics like DSA and System Design with modern Data Science and AI engineering.',
    },
] as const;

const LEARNING_JOURNEY = [
    {
        step: '01',
        title: 'Learn',
        description:
            'Start with strong syntax, memory intuition, and object-oriented thinking in Java, C and C++, or SQL.',
    },
    {
        step: '02',
        title: 'Build',
        description:
            'Strengthen algorithmic reasoning with DSA and turn concepts into working Flutter, Data, and AI applications.',
    },
    {
        step: '03',
        title: 'Grow',
        description:
            'Connect architecture principles and System Design concepts to grow confidently as a software developer.',
    },
] as const;

const FAQ_ITEMS = [
    {
        question: 'What languages are used for teaching at Dream2Dev?',
        answer: 'Concepts are explained in a clear mix of Marathi + English, helping learners understand technical terminology in English while grasping deep logic comfortably.',
    },
    {
        question: 'Do I need prior coding experience before starting?',
        answer: 'No prior coding background is required for Beginner tracks such as C and C++, Java Programming, SQL and Database Management, and Data Analytics. Intermediate and Advanced tracks list clear prerequisites on their course detail pages.',
    },
    {
        question: 'How do I enquire about a specific course or track?',
        answer: 'Open any course page and click "Enquire About This Course", or visit the Contact page directly to submit your name, contact details, selected course, and learning goals.',
    },
    {
        question:
            'Can I preview the teaching style before submitting an enquiry?',
        answer: 'Yes. Visit the Videos page or the official @dream_2_dev YouTube channel to watch free coding lectures and concept walkthroughs by Siddhesh Thorat.',
    },
] as const;

export default function HomePage({
    site,
    mentor,
    featuredCourses,
    allCourses,
    featuredVideos,
}: HomePageProps) {
    const [activeVideo, setActiveVideo] = useState<YoutubeVideo | null>(null);
    const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(0);

    const categoryCount = useMemo(() => {
        return new Set(
            allCourses
                .map((course) => course.category.trim())
                .filter((cat) => cat !== ''),
        ).size;
    }, [allCourses]);

    const verifiedStats = [
        {
            value: `${allCourses.length} Tracks`,
            label: 'Structured Learning Paths',
            accent: true,
        },
        {
            value: `${categoryCount} Domains`,
            label: 'Core CS, Mobile, Data & AI',
            accent: false,
        },
        {
            value: 'Marathi + English',
            label: 'Clear Bilingual Mentorship',
            accent: true,
        },
        {
            value: '@dream_2_dev',
            label: 'Official YouTube Lectures',
            accent: false,
        },
    ] as const;

    return (
        <PublicLayout>
            <SeoHead
                title={site.seo_title || 'Learn. Build. Grow.'}
                description={site.seo_description || site.hero_subheadline}
                imageUrl={site.seo_og_image_url}
                path="/"
            />

            {/* 1. Hero Section with Official Founder Portrait */}
            <section className="relative overflow-hidden pt-10 pb-14 sm:pt-16 sm:pb-20 lg:pt-20 lg:pb-24">
                <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_right,rgba(0,184,248,0.05)_1px,transparent_1px),linear-gradient(to_bottom,rgba(0,184,248,0.05)_1px,transparent_1px)] [mask-image:radial-gradient(ellipse_75%_60%_at_50%_20%,#000_65%,transparent_100%)] bg-[size:48px_48px]"
                />

                <div className="relative mx-auto grid max-w-7xl grid-cols-1 items-center gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:gap-12 lg:px-8">
                    <motion.div
                        initial={{ opacity: 0, y: 18 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.45 }}
                        className="min-w-0 lg:col-span-7"
                    >
                        <div className="mb-5 inline-flex max-w-full flex-wrap items-center gap-2 rounded-full border border-[#00B8F8]/35 bg-[#151729] px-3.5 py-1.5 text-[11px] font-semibold tracking-wider text-[#00B8F8] uppercase sm:mb-6 sm:px-4 sm:text-xs">
                            <Sparkles className="h-3.5 w-3.5 shrink-0" />
                            <span>
                                {site.brand_name} • {site.tagline}
                            </span>
                        </div>

                        <h1 className="text-[clamp(1.9rem,5.3vw,3.75rem)] leading-[1.1] font-extrabold tracking-tight text-white">
                            Your Journey From{' '}
                            <span className="d2d-gradient-text">
                                Learner to Developer
                            </span>{' '}
                            Starts Here.
                        </h1>

                        <p className="mt-5 max-w-2xl text-[clamp(0.95rem,2vw,1.125rem)] leading-relaxed text-slate-300 sm:mt-6">
                            {site.hero_subheadline}
                        </p>

                        <div className="mt-7 flex flex-col gap-3 sm:mt-8 sm:flex-row sm:flex-wrap sm:items-center sm:gap-4">
                            <Button
                                asChild
                                size="lg"
                                className="d2d-gradient-bg d2d-glow h-12 w-full border-0 px-7 text-base font-semibold text-white transition-opacity hover:opacity-95 sm:w-auto"
                            >
                                <Link href="/courses">
                                    Explore Courses
                                    <ArrowRight className="ml-2 h-4 w-4" />
                                </Link>
                            </Button>

                            <Button
                                asChild
                                size="lg"
                                variant="outline"
                                className="h-12 w-full border-[#00B8F8]/35 bg-[#151729] px-7 text-base font-semibold text-white hover:border-[#00B8F8]/70 hover:bg-[#1D2340] hover:text-[#00B8F8] sm:w-auto"
                            >
                                <Link href="/contact">
                                    Start Student Enquiry
                                </Link>
                            </Button>
                        </div>

                        <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-2 text-xs font-medium text-slate-300 sm:text-sm">
                            <span className="inline-flex items-center gap-2">
                                <UserCheck className="h-4 w-4 text-[#00B8F8]" />
                                Mentored by Siddhesh Thorat
                            </span>
                            <span className="inline-flex items-center gap-2">
                                <Languages className="h-4 w-4 text-[#00B8F8]" />
                                Marathi + English
                            </span>
                            <span className="inline-flex items-center gap-2">
                                <Code2 className="h-4 w-4 text-[#00B8F8]" />
                                Practical Project Focus
                            </span>
                        </div>
                    </motion.div>

                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.5, delay: 0.1 }}
                        className="min-w-0 lg:col-span-5"
                    >
                        <div className="d2d-glow mx-auto max-w-md overflow-hidden rounded-3xl border border-[#00B8F8]/30 bg-[#151729] p-4 sm:p-5">
                            <div className="relative aspect-[4/5] w-full overflow-hidden rounded-2xl border border-[#00B8F8]/25 bg-black">
                                <img
                                    src={FOUNDER_IMAGE}
                                    alt="Siddhesh Thorat, Founder and Mentor of Dream2Dev, wearing the official black Dream2Dev hoodie"
                                    loading="eager"
                                    className="h-full w-full object-cover object-top"
                                />
                            </div>

                            <div className="mt-4 flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-[#00B8F8]/20 bg-[#0D0D1B] px-4 py-3">
                                <div className="min-w-0">
                                    <p className="truncate text-base font-bold text-white">
                                        {mentor.name}
                                    </p>
                                    <p className="truncate text-xs font-medium text-[#00B8F8]">
                                        Founder &amp; Mentor, {site.brand_name}
                                    </p>
                                </div>
                                <Link
                                    href="/mentor"
                                    className="inline-flex shrink-0 items-center gap-1 rounded-lg border border-[#00B8F8]/30 bg-[#151729] px-3 py-1.5 text-xs font-semibold text-white transition-colors hover:border-[#00B8F8]/60 hover:bg-[#1D2340] hover:text-[#00B8F8]"
                                >
                                    Meet Mentor
                                    <ArrowRight className="h-3.5 w-3.5" />
                                </Link>
                            </div>
                        </div>
                    </motion.div>
                </div>
            </section>

            {/* 2. Learning Overview (Verified Facts Only) */}
            <section className="border-t border-[#00B8F8]/15 bg-[#151729]/45 py-10 sm:py-12">
                <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                    <div className="grid grid-cols-1 gap-4 min-[480px]:grid-cols-2 lg:grid-cols-4">
                        {verifiedStats.map((stat) => (
                            <div
                                key={stat.label}
                                className="rounded-2xl border border-[#00B8F8]/20 bg-[#0D0D1B]/80 px-5 py-4"
                            >
                                <p
                                    className={`font-mono text-lg font-bold sm:text-xl ${
                                        stat.accent
                                            ? 'text-[#00B8F8]'
                                            : 'text-white'
                                    }`}
                                >
                                    {stat.value}
                                </p>
                                <p className="mt-1 text-xs font-medium text-slate-300">
                                    {stat.label}
                                </p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* 3. Featured Courses */}
            <section className="border-t border-[#00B8F8]/15 py-16 sm:py-20">
                <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                    <div className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-end">
                        <SectionHeading
                            align="left"
                            eyebrow="Featured Courses"
                            title="Structured Tracks for"
                            highlight="Modern Developers"
                            description="Explore core programming, mobile engineering, problem-solving, and artificial intelligence tracks built from the ground up."
                        />
                        <Button
                            asChild
                            variant="outline"
                            className="w-full shrink-0 border-[#00B8F8]/35 bg-[#151729] text-white hover:bg-[#1D2340] hover:text-[#00B8F8] md:w-auto"
                        >
                            <Link href="/courses">
                                View All {allCourses.length} Courses
                                <ArrowRight className="ml-2 h-4 w-4" />
                            </Link>
                        </Button>
                    </div>

                    <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2 lg:mt-12 lg:grid-cols-4">
                        {featuredCourses.map((course) => (
                            <CourseCard key={course.id} course={course} />
                        ))}
                    </div>
                </div>
            </section>

            {/* 4. All Learning Tracks & Categories */}
            <section className="border-t border-[#00B8F8]/15 bg-[#151729]/30 py-16 sm:py-20">
                <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                    <SectionHeading
                        eyebrow="Curriculum Tracks"
                        title="Explore Every"
                        highlight="Dream2Dev Track"
                        description="From foundational programming and database engineering to Data Science, AI, and System Design."
                    />

                    <div className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:mt-12 lg:grid-cols-3">
                        {allCourses.map((course) => (
                            <Link
                                key={course.id}
                                href={`/courses/${course.slug}`}
                                className="d2d-surface-card group flex min-w-0 items-center justify-between gap-4 rounded-2xl p-5"
                            >
                                <div className="min-w-0">
                                    <p className="truncate text-[11px] font-semibold tracking-wider text-[#00B8F8] uppercase">
                                        {course.category}
                                    </p>
                                    <h3 className="mt-1 truncate text-base font-bold text-white transition-colors group-hover:text-[#00B8F8]">
                                        {course.title}
                                    </h3>
                                    <p className="mt-1 text-xs text-slate-400">
                                        {course.difficulty}
                                    </p>
                                </div>
                                <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-[#00B8F8]/25 bg-[#0D0D1B] text-[#00B8F8] transition-colors group-hover:border-[#00B8F8]/60 group-hover:bg-[#1D2340]">
                                    <ArrowRight className="h-4 w-4" />
                                </span>
                            </Link>
                        ))}
                    </div>
                </div>
            </section>

            {/* 5. Dedicated Founder & Mentor Introduction */}
            <section className="border-t border-[#00B8F8]/15 py-16 sm:py-20">
                <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                    <div className="rounded-3xl border border-[#00B8F8]/25 bg-[#151729] p-5 sm:p-10 lg:p-12">
                        <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12 lg:gap-10">
                            <div className="min-w-0 lg:col-span-4">
                                <div className="relative overflow-hidden rounded-2xl border border-[#00B8F8]/30 bg-[#0D0D1B] p-5 text-center sm:p-6">
                                    <div className="mx-auto aspect-[3/4] w-full max-w-[260px] overflow-hidden rounded-2xl border border-[#00B8F8]/30 bg-black">
                                        <img
                                            src={FOUNDER_IMAGE}
                                            alt={`${mentor.name} — Founder & Mentor at Dream2Dev`}
                                            loading="lazy"
                                            className="h-full w-full object-cover object-top"
                                        />
                                    </div>
                                    <h3 className="mt-5 text-xl font-bold text-white">
                                        {mentor.name}
                                    </h3>
                                    <p className="mt-1 text-xs font-semibold tracking-wide text-[#00B8F8] uppercase">
                                        {mentor.designation}
                                    </p>
                                    <p className="mt-2 text-xs text-slate-400">
                                        Teaching Style: Marathi + English
                                    </p>
                                </div>
                            </div>

                            <div className="min-w-0 lg:col-span-8">
                                <Badge className="border border-[#00B8F8]/30 bg-[#0D0D1B] text-[#00B8F8]">
                                    Founder &amp; Mentor
                                </Badge>
                                <h2 className="mt-4 text-[clamp(1.6rem,4.5vw,2.5rem)] leading-[1.18] font-bold text-white">
                                    Learn Directly With{' '}
                                    <span className="d2d-gradient-text">
                                        {mentor.name}
                                    </span>
                                </h2>
                                <p className="mt-4 text-sm leading-relaxed text-slate-300 sm:text-base">
                                    {mentor.biography}
                                </p>

                                <div className="mt-6">
                                    <p className="mb-3 text-xs font-semibold tracking-wider text-slate-400 uppercase">
                                        Areas of Expertise
                                    </p>
                                    <div className="flex flex-wrap gap-2">
                                        {mentor.expertise.map((skill) => (
                                            <span
                                                key={skill}
                                                className="rounded-lg border border-[#00B8F8]/25 bg-[#0D0D1B] px-3 py-1.5 text-xs font-medium text-slate-200"
                                            >
                                                {skill}
                                            </span>
                                        ))}
                                    </div>
                                </div>

                                <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:gap-4">
                                    <Button
                                        asChild
                                        className="d2d-gradient-bg w-full border-0 font-semibold text-white hover:opacity-95 sm:w-auto"
                                    >
                                        <Link href="/mentor">
                                            Explore Mentor Profile
                                            <ArrowRight className="ml-2 h-4 w-4" />
                                        </Link>
                                    </Button>
                                    <Button
                                        asChild
                                        variant="outline"
                                        className="w-full border-[#00B8F8]/35 bg-[#0D0D1B] text-white hover:bg-[#1D2340] hover:text-[#00B8F8] sm:w-auto"
                                    >
                                        <Link href="/contact">
                                            Send an Enquiry
                                        </Link>
                                    </Button>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* 6. Why Dream2Dev & Learning Approach */}
            <section className="border-t border-[#00B8F8]/15 bg-[#151729]/30 py-16 sm:py-20">
                <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                    <SectionHeading
                        eyebrow="Why Dream2Dev"
                        title="Designed for"
                        highlight="Deep Engineering Growth"
                        description="Every track combines clear fundamentals, practical coding exercises, and real-world software design habits."
                    />

                    <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:mt-12 lg:grid-cols-4">
                        {WHY_CHOOSE_ITEMS.map((item) => {
                            const Icon = item.icon;
                            return (
                                <div
                                    key={item.title}
                                    className="d2d-surface-card min-w-0 rounded-2xl p-6"
                                >
                                    <div className="inline-flex h-12 w-12 items-center justify-center rounded-xl border border-[#00B8F8]/30 bg-[#0D0D1B] text-[#00B8F8]">
                                        <Icon className="h-6 w-6" />
                                    </div>
                                    <h3 className="mt-5 text-lg font-bold text-white">
                                        {item.title}
                                    </h3>
                                    <p className="mt-2.5 text-sm leading-relaxed text-slate-300">
                                        {item.description}
                                    </p>
                                </div>
                            );
                        })}
                    </div>

                    <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-3">
                        {LEARNING_JOURNEY.map((stage) => (
                            <div
                                key={stage.step}
                                className="d2d-surface-card min-w-0 rounded-2xl p-6"
                            >
                                <span className="font-mono text-2xl font-extrabold text-[#00B8F8]">
                                    {stage.step} · {stage.title}
                                </span>
                                <p className="mt-2.5 text-sm leading-relaxed text-slate-300">
                                    {stage.description}
                                </p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* 7. Featured YouTube Video Walkthroughs */}
            {featuredVideos.length > 0 && (
                <section className="border-t border-[#00B8F8]/15 py-16 sm:py-20">
                    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                        <div className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-end">
                            <SectionHeading
                                align="left"
                                eyebrow="YouTube Lectures"
                                title="Learn Through"
                                highlight="Video Walkthroughs"
                                description="Watch practical programming lessons straight from the official Dream2Dev YouTube channel."
                            />
                            <Button
                                asChild
                                variant="outline"
                                className="w-full shrink-0 border-[#00B8F8]/35 bg-[#151729] text-white hover:bg-[#1D2340] hover:text-[#00B8F8] md:w-auto"
                            >
                                <Link href="/videos">
                                    <PlayCircle className="mr-2 h-4 w-4 text-[#00B8F8]" />
                                    All Video Lectures
                                </Link>
                            </Button>
                        </div>

                        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2 lg:mt-12 lg:grid-cols-3">
                            {featuredVideos.slice(0, 3).map((video) => (
                                <VideoCard
                                    key={video.id}
                                    video={video}
                                    onPlay={setActiveVideo}
                                />
                            ))}
                        </div>
                    </div>
                </section>
            )}

            {/* 8. Mission & Vision (Honest Brand Overview, No Fabricated Reviews) */}
            <section className="border-t border-[#00B8F8]/15 bg-[#151729]/30 py-16 sm:py-20">
                <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                    <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12">
                        <div className="min-w-0 lg:col-span-6">
                            <SectionHeading
                                align="left"
                                eyebrow="Our Purpose"
                                title="Learn. Build."
                                highlight="Grow."
                                description={site.about_summary}
                            />
                            <div className="mt-6">
                                <Button
                                    asChild
                                    variant="outline"
                                    className="w-full border-[#00B8F8]/35 bg-[#151729] text-white hover:bg-[#1D2340] hover:text-[#00B8F8] sm:w-auto"
                                >
                                    <Link href="/about">
                                        Read About Dream2Dev
                                        <ArrowRight className="ml-2 h-4 w-4" />
                                    </Link>
                                </Button>
                            </div>
                        </div>

                        <div className="grid min-w-0 grid-cols-1 gap-4 sm:grid-cols-2 lg:col-span-6">
                            <div className="d2d-surface-card min-w-0 rounded-2xl p-6">
                                <Compass className="h-6 w-6 text-[#00B8F8]" />
                                <h3 className="mt-4 text-base font-bold text-white">
                                    Our Mission
                                </h3>
                                <p className="mt-2 text-sm leading-relaxed text-slate-300">
                                    {site.mission}
                                </p>
                            </div>
                            <div className="d2d-surface-card min-w-0 rounded-2xl p-6">
                                <Rocket className="h-6 w-6 text-[#0070F8]" />
                                <h3 className="mt-4 text-base font-bold text-white">
                                    Our Vision
                                </h3>
                                <p className="mt-2 text-sm leading-relaxed text-slate-300">
                                    {site.vision}
                                </p>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* 9. Frequently Asked Questions */}
            <section className="border-t border-[#00B8F8]/15 py-16 sm:py-20">
                <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
                    <SectionHeading
                        eyebrow="FAQ"
                        title="Frequently Asked"
                        highlight="Questions"
                        description="Clear answers about Dream2Dev tracks, teaching language, and student enquiries."
                    />

                    <div className="mt-10 space-y-3">
                        {FAQ_ITEMS.map((item, index) => {
                            const isOpen = openFaqIndex === index;

                            return (
                                <div
                                    key={item.question}
                                    className="overflow-hidden rounded-2xl border border-[#00B8F8]/20 bg-[#151729]"
                                >
                                    <button
                                        type="button"
                                        aria-expanded={isOpen}
                                        onClick={() =>
                                            setOpenFaqIndex(
                                                isOpen ? null : index,
                                            )
                                        }
                                        className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left text-sm font-semibold text-white transition-colors hover:bg-[#1D2340] sm:px-6 sm:text-base"
                                    >
                                        <span>{item.question}</span>
                                        <ChevronDown
                                            className={`h-4 w-4 shrink-0 text-[#00B8F8] transition-transform ${
                                                isOpen ? 'rotate-180' : ''
                                            }`}
                                        />
                                    </button>
                                    {isOpen && (
                                        <div className="border-t border-[#00B8F8]/15 px-5 py-4 text-sm leading-relaxed text-slate-300 sm:px-6">
                                            {item.answer}
                                        </div>
                                    )}
                                </div>
                            );
                        })}
                    </div>
                </div>
            </section>

            {/* 10. Student Enquiry CTA */}
            <section className="border-t border-[#00B8F8]/15 py-16 sm:py-20">
                <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
                    <div className="d2d-glow relative overflow-hidden rounded-3xl border border-[#00B8F8]/35 bg-[radial-gradient(circle_at_top_right,rgba(0,184,248,0.22),transparent_55%),#151729] p-6 text-center sm:p-12 lg:p-14">
                        <div className="mx-auto inline-flex h-12 w-12 items-center justify-center rounded-2xl border border-[#00B8F8]/35 bg-[#0D0D1B] text-[#00B8F8]">
                            <GraduationCap className="h-6 w-6" />
                        </div>
                        <h2 className="mt-5 text-[clamp(1.6rem,4.2vw,2.5rem)] leading-[1.2] font-bold text-white">
                            Ready to Start Building With{' '}
                            <span className="d2d-gradient-text">Dream2Dev</span>
                            ?
                        </h2>
                        <p className="mx-auto mt-4 max-w-2xl text-sm leading-relaxed text-slate-300 sm:text-base">
                            Tell us which course or engineering skill you want
                            to focus on next and submit a student enquiry
                            directly.
                        </p>
                        <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row sm:gap-4">
                            <Button
                                asChild
                                size="lg"
                                className="d2d-gradient-bg h-12 w-full border-0 px-8 text-base font-semibold text-white hover:opacity-95 sm:w-auto"
                            >
                                <Link href="/contact">
                                    Submit Student Enquiry
                                    <ArrowRight className="ml-2 h-4 w-4" />
                                </Link>
                            </Button>
                            <Button
                                asChild
                                size="lg"
                                variant="outline"
                                className="h-12 w-full border-[#00B8F8]/35 bg-[#0D0D1B] px-8 text-base font-semibold text-white hover:bg-[#1D2340] hover:text-[#00B8F8] sm:w-auto"
                            >
                                <Link href="/courses">
                                    <BookOpen className="mr-2 h-4 w-4 text-[#00B8F8]" />
                                    Browse Course Syllabi
                                </Link>
                            </Button>
                        </div>
                    </div>
                </div>
            </section>

            <VideoPlayerModal
                video={activeVideo}
                onOpenChange={(open) => {
                    if (!open) {
                        setActiveVideo(null);
                    }
                }}
            />
        </PublicLayout>
    );
}
