import { Link } from '@inertiajs/react';
import {
    ArrowRight,
    BookOpen,
    Code2,
    Compass,
    Cpu,
    GraduationCap,
    Layers,
    PlayCircle,
    Rocket,
    Sparkles,
    Terminal,
    UserCheck,
} from 'lucide-react';
import { motion } from 'motion/react';
import { useState } from 'react';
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

const WHY_CHOOSE_ITEMS = [
    {
        icon: Terminal,
        title: 'Concept-First Clarity',
        description:
            'Understand how memory, types, execution models, and algorithms work beneath the syntax instead of memorizing isolated snippets.',
    },
    {
        icon: Layers,
        title: 'Structured Project Building',
        description:
            'Apply core concepts to modular builds across Java, C/C++, Flutter, SQL, Data Analytics, and AI workflows.',
    },
    {
        icon: UserCheck,
        title: 'Mentor-Led Direction',
        description:
            'Follow clear technical roadmaps and practical problem-solving explanations taught by Siddhesh Thorat.',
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
        title: 'Build Core Foundations',
        description:
            'Start with strong syntax, memory intuition, and object-oriented thinking in Java or C and C++.',
    },
    {
        step: '02',
        title: 'Master Problem Solving',
        description:
            'Strengthen algorithmic reasoning with Data Structures, complexity analysis, and SQL data modeling.',
    },
    {
        step: '03',
        title: 'Engineer Real Applications',
        description:
            'Build cross-platform Flutter apps, analytical pipelines, and intelligent AI-backed solutions.',
    },
    {
        step: '04',
        title: 'Scale & Grow Confidently',
        description:
            'Connect architecture principles and System Design concepts to grow as a software developer.',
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

    return (
        <PublicLayout>
            <SeoHead
                title={site.seo_title || 'Learn. Build. Grow.'}
                description={site.seo_description || site.hero_subheadline}
                imageUrl={site.seo_og_image_url}
                path="/"
            />

            {/* Hero Section */}
            <section className="relative overflow-hidden pt-12 pb-16 sm:pt-20 sm:pb-24 lg:pt-24 lg:pb-28">
                <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_right,rgba(0,184,248,0.05)_1px,transparent_1px),linear-gradient(to_bottom,rgba(0,184,248,0.05)_1px,transparent_1px)] [mask-image:radial-gradient(ellipse_75%_60%_at_50%_20%,#000_65%,transparent_100%)] bg-[size:48px_48px]"
                />

                <div className="relative mx-auto grid max-w-7xl grid-cols-1 items-center gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:gap-10 lg:px-8">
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

                        <h1 className="text-[clamp(1.85rem,5.4vw,3.75rem)] leading-[1.12] font-extrabold tracking-tight text-white">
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

                        <div className="mt-9 grid grid-cols-1 gap-4 border-t border-[#00B8F8]/15 pt-7 min-[420px]:grid-cols-3 sm:mt-10 sm:pt-8">
                            <div className="min-w-0">
                                <p className="font-mono text-xl font-bold text-[#00B8F8] sm:text-2xl">
                                    {allCourses.length} Tracks
                                </p>
                                <p className="mt-1 text-xs font-medium text-slate-300">
                                    Structured Tech Curriculum
                                </p>
                            </div>
                            <div className="min-w-0">
                                <p className="font-mono text-xl font-bold text-white sm:text-2xl">
                                    Code-First
                                </p>
                                <p className="mt-1 text-xs font-medium text-slate-300">
                                    Concept-to-Project Approach
                                </p>
                            </div>
                            <div className="min-w-0">
                                <p className="font-mono text-xl font-bold text-[#00B8F8] sm:text-2xl">
                                    YouTube
                                </p>
                                <p className="mt-1 text-xs font-medium text-slate-300">
                                    Guided Video Lectures
                                </p>
                            </div>
                        </div>
                    </motion.div>

                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.5, delay: 0.1 }}
                        className="min-w-0 lg:col-span-5"
                    >
                        <div className="d2d-glow relative overflow-hidden rounded-3xl border border-[#00B8F8]/30 bg-[#151729] p-5 sm:p-8">
                            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#00B8F8]/15 pb-5">
                                <div className="flex min-w-0 items-center gap-3">
                                    <img
                                        src="/images/dream2dev-logo.jpg"
                                        alt="Dream2Dev Official Logo"
                                        className="h-12 w-12 shrink-0 rounded-xl border border-[#00B8F8]/30 object-cover sm:h-14 sm:w-14"
                                    />
                                    <div className="min-w-0">
                                        <p className="truncate text-base font-bold text-white sm:text-lg">
                                            Dream2Dev
                                        </p>
                                        <p className="truncate text-[11px] font-medium tracking-wider text-[#00B8F8] uppercase sm:text-xs">
                                            {site.tagline}
                                        </p>
                                    </div>
                                </div>
                                <Badge className="shrink-0 border border-[#00B8F8]/30 bg-[#0D0D1B] text-[#00B8F8]">
                                    Tech Ecosystem
                                </Badge>
                            </div>

                            <div className="mt-5 overflow-x-auto rounded-2xl border border-[#00B8F8]/20 bg-[#0D0D1B] p-4 font-mono text-[11px] leading-6 text-slate-300 sm:mt-6 sm:text-xs">
                                <div className="mb-2 flex items-center gap-1.5 text-[11px] text-slate-400">
                                    <span className="h-2.5 w-2.5 shrink-0 rounded-full bg-[#0070F8]" />
                                    <span className="h-2.5 w-2.5 shrink-0 rounded-full bg-[#00B8F8]" />
                                    <span className="ml-2 truncate">
                                        roadmap.dream2dev
                                    </span>
                                </div>
                                <p>
                                    <span className="text-[#00B8F8]">
                                        const
                                    </span>{' '}
                                    journey = {'{'}
                                </p>
                                <p className="pl-3 break-words sm:pl-4">
                                    foundations:{' '}
                                    <span className="text-[#7DD3FC]">
                                        [&quot;Java&quot;, &quot;C/C++&quot;,
                                        &quot;SQL&quot;]
                                    </span>
                                    ,
                                </p>
                                <p className="pl-3 break-words sm:pl-4">
                                    problemSolving:{' '}
                                    <span className="text-[#7DD3FC]">
                                        &quot;DSA &amp; System Design&quot;
                                    </span>
                                    ,
                                </p>
                                <p className="pl-3 break-words sm:pl-4">
                                    engineering:{' '}
                                    <span className="text-[#7DD3FC]">
                                        [&quot;Flutter&quot;, &quot;Data&quot;,
                                        &quot;AI&quot;]
                                    </span>
                                </p>
                                <p>{'};'}</p>
                            </div>

                            <div className="mt-5 space-y-3 sm:mt-6">
                                <p className="text-xs font-semibold tracking-wider text-slate-400 uppercase">
                                    Core Curriculum Tracks
                                </p>
                                <div className="flex flex-wrap gap-2">
                                    {allCourses.slice(0, 6).map((course) => (
                                        <Link
                                            key={course.id}
                                            href={`/courses/${course.slug}`}
                                            className="rounded-lg border border-[#00B8F8]/20 bg-[#0D0D1B] px-2.5 py-1.5 text-xs font-medium text-slate-200 transition-colors hover:border-[#00B8F8]/55 hover:bg-[#1D2340] hover:text-[#00B8F8] sm:px-3"
                                        >
                                            {course.title}
                                        </Link>
                                    ))}
                                </div>
                            </div>
                        </div>
                    </motion.div>
                </div>
            </section>

            {/* About Dream2Dev Preview */}
            <section className="border-t border-[#00B8F8]/15 py-16 sm:py-20">
                <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                    <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
                        <div className="min-w-0 lg:col-span-7">
                            <SectionHeading
                                align="left"
                                eyebrow="About Dream2Dev"
                                title="Built to Turn Learners Into"
                                highlight="Real Engineers"
                                description={site.about_summary}
                            />
                            <p className="mt-4 text-sm leading-relaxed text-slate-300 sm:text-base">
                                {site.teaching_philosophy}
                            </p>
                            <div className="mt-7">
                                <Button
                                    asChild
                                    variant="outline"
                                    className="w-full border-[#00B8F8]/35 bg-[#151729] text-white hover:bg-[#1D2340] hover:text-[#00B8F8] sm:w-auto"
                                >
                                    <Link href="/about">
                                        Read Our Story &amp; Vision
                                        <ArrowRight className="ml-2 h-4 w-4" />
                                    </Link>
                                </Button>
                            </div>
                        </div>

                        <div className="grid min-w-0 grid-cols-1 gap-4 sm:grid-cols-2 lg:col-span-5">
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

            {/* Featured Courses */}
            <section className="border-t border-[#00B8F8]/15 bg-[#151729]/30 py-16 sm:py-20">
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

            {/* Mentor Introduction */}
            <section className="border-t border-[#00B8F8]/15 py-16 sm:py-20">
                <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                    <div className="rounded-3xl border border-[#00B8F8]/25 bg-[#151729] p-5 sm:p-10 lg:p-12">
                        <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12 lg:gap-10">
                            <div className="min-w-0 lg:col-span-4">
                                <div className="relative overflow-hidden rounded-2xl border border-[#00B8F8]/30 bg-[#0D0D1B] p-5 text-center sm:p-6">
                                    {mentor.profile_image_url ? (
                                        <div className="mx-auto aspect-[3/4] w-full max-w-[220px] overflow-hidden rounded-2xl border border-[#00B8F8]/30 bg-black">
                                            <img
                                                src={mentor.profile_image_url}
                                                alt={mentor.name}
                                                className="h-full w-full object-cover object-top"
                                            />
                                        </div>
                                    ) : (
                                        <div className="mx-auto flex h-32 w-32 items-center justify-center rounded-2xl border border-[#00B8F8]/35 bg-gradient-to-br from-[#00B8F8]/20 to-[#0070F8]/25">
                                            <GraduationCap className="h-14 w-14 text-[#00B8F8]" />
                                        </div>
                                    )}
                                    <h3 className="mt-5 text-xl font-bold text-white">
                                        {mentor.name}
                                    </h3>
                                    <p className="mt-1 text-xs font-semibold tracking-wide text-[#00B8F8] uppercase">
                                        {mentor.designation}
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

            {/* Featured YouTube Videos */}
            <section className="border-t border-[#00B8F8]/15 bg-[#151729]/30 py-16 sm:py-20">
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

            {/* Why Choose Dream2Dev */}
            <section className="border-t border-[#00B8F8]/15 py-16 sm:py-20">
                <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                    <SectionHeading
                        eyebrow="Why Choose Dream2Dev"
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
                </div>
            </section>

            {/* Learning Journey */}
            <section className="border-t border-[#00B8F8]/15 bg-[#151729]/30 py-16 sm:py-20">
                <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                    <SectionHeading
                        eyebrow="Learning Journey"
                        title="A Clear Step-by-Step"
                        highlight="Path Forward"
                        description="Progress systematically from writing your first structured program to designing scalable, intelligent applications."
                    />

                    <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2 lg:mt-12 lg:grid-cols-4">
                        {LEARNING_JOURNEY.map((stage) => (
                            <div
                                key={stage.step}
                                className="d2d-surface-card relative min-w-0 rounded-2xl p-6"
                            >
                                <span className="font-mono text-3xl font-extrabold text-[#00B8F8]/40">
                                    {stage.step}
                                </span>
                                <h3 className="mt-3 text-lg font-bold text-white">
                                    {stage.title}
                                </h3>
                                <p className="mt-2 text-sm leading-relaxed text-slate-300">
                                    {stage.description}
                                </p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Student Enquiry CTA */}
            <section className="border-t border-[#00B8F8]/15 py-16 sm:py-20">
                <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
                    <div className="d2d-glow relative overflow-hidden rounded-3xl border border-[#00B8F8]/35 bg-[radial-gradient(circle_at_top_right,rgba(0,184,248,0.22),transparent_55%),#151729] p-6 text-center sm:p-12 lg:p-14">
                        <div className="mx-auto inline-flex h-12 w-12 items-center justify-center rounded-2xl border border-[#00B8F8]/35 bg-[#0D0D1B] text-[#00B8F8]">
                            <Code2 className="h-6 w-6" />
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
