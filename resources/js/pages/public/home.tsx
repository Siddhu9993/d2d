import { Link } from '@inertiajs/react';
import {
    ArrowRight,
    BookOpen,
    ChevronDown,
    Compass,
    ExternalLink,
    Hammer,
    Instagram,
    Languages,
    Linkedin,
    Play,
    Rocket,
    Search,
    Sparkles,
    TrendingUp,
    Youtube,
} from 'lucide-react';
import { motion } from 'motion/react';
import { useMemo, useState } from 'react';
import { CourseCard } from '@/components/public/CourseCard';
import { SectionHeading } from '@/components/public/SectionHeading';
import { SeoHead } from '@/components/public/SeoHead';
import { TechGlyph, type TechKey } from '@/components/public/TechIcons';
import { VideoCard } from '@/components/public/VideoCard';
import { VideoPlayerModal } from '@/components/public/VideoPlayerModal';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { PublicLayout } from '@/layouts/PublicLayout';
import { cn } from '@/lib/utils';
import { getYoutubeThumbnailUrl, isValidYoutubeUrl } from '@/lib/youtube';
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

const FOUNDER_CUTOUT = '/images/founder-siddhesh-cutout.png';

const HERO_MARQUEE_COL_UP: Array<{ tech: TechKey; label: string }> = [
    { tech: 'java', label: 'Java' },
    { tech: 'python', label: 'Python' },
    { tech: 'dsa', label: 'DSA' },
    { tech: 'sql', label: 'SQL' },
    {
        tech: 'spring' in ({} as Record<string, never>) ? 'java' : 'php',
        label: 'PHP',
    },
    { tech: 'git', label: 'Git' },
];

const HERO_MARQUEE_COL_DOWN: Array<{ tech: TechKey; label: string }> = [
    { tech: 'flutter', label: 'Flutter' },
    { tech: 'cpp', label: 'C++' },
    { tech: 'react', label: 'React' },
    { tech: 'dart', label: 'Dart' },
    { tech: 'linux', label: 'Linux' },
    { tech: 'ai', label: 'AI' },
];

const TECH_MARQUEE_ROW_1: Array<{ tech: TechKey; label: string }> = [
    { tech: 'java', label: 'Java Programming' },
    { tech: 'cpp', label: 'C & C++' },
    { tech: 'dsa', label: 'Data Structures & Algorithms' },
    { tech: 'flutter', label: 'Flutter Development' },
    { tech: 'dart', label: 'Dart Language' },
    { tech: 'sql', label: 'SQL & Databases' },
];

const TECH_MARQUEE_ROW_2: Array<{ tech: TechKey; label: string }> = [
    { tech: 'python', label: 'Python' },
    { tech: 'analytics', label: 'Data Analytics' },
    { tech: 'ai', label: 'Artificial Intelligence' },
    { tech: 'systemdesign', label: 'System Design' },
    { tech: 'react', label: 'React' },
    { tech: 'git', label: 'Git & Linux' },
];

const LEARNING_PRINCIPLES = [
    {
        number: '01',
        title: 'Strong Programming Fundamentals',
        description:
            'Understand how memory, types, execution models, and algorithms work beneath the syntax instead of memorizing snippets.',
        tech: 'java' as TechKey,
    },
    {
        number: '02',
        title: 'Practical Project-Based Learning',
        description:
            'Reinforce every concept by writing real code, building structured applications, and solving hands-on engineering problems.',
        tech: 'flutter' as TechKey,
    },
    {
        number: '03',
        title: 'Industry-Relevant Technologies',
        description:
            'Learn widely adopted languages, databases, and architectural patterns used across modern software and data teams.',
        tech: 'python' as TechKey,
    },
    {
        number: '04',
        title: 'Continuous Learning and Improvement',
        description:
            'Build disciplined problem-solving habits, version-control workflows, and architectural thinking that grow with your career.',
        tech: 'git' as TechKey,
    },
] as const;

const LEARNING_APPROACH_STEPS = [
    {
        step: '01',
        title: 'Learn',
        subtitle: 'Understand concepts and fundamentals',
        description:
            'Build deep clarity on programming syntax, data structures, databases, and how software systems operate under the hood.',
        icon: BookOpen,
    },
    {
        step: '02',
        title: 'Build',
        subtitle: 'Apply knowledge through practical coding and projects',
        description:
            'Turn theory into working code with structured exercises, clean implementations, and real-world software modules.',
        icon: Hammer,
    },
    {
        step: '03',
        title: 'Grow',
        subtitle:
            'Develop problem-solving skills and prepare for future opportunities',
        description:
            'Strengthen analytical thinking, system design intuition, and technical confidence for real engineering roles.',
        icon: TrendingUp,
    },
] as const;

const FAQ_ITEMS = [
    {
        question: 'What is Dream2Dev?',
        answer: 'Dream2Dev is a technology education platform founded by Siddhesh Thorat, focused on helping students understand programming, develop practical software skills, and build confidence through structured learning.',
    },
    {
        question: 'Which courses are available?',
        answer: 'Dream2Dev offers structured learning tracks across Java Programming, C and C++, Data Structures and Algorithms, Flutter Development, SQL and Database Management, Data Analytics, Data Science, Artificial Intelligence, and System Design.',
    },
    {
        question: 'Are the courses beginner-friendly?',
        answer: 'Yes. Foundational tracks start from core programming principles and step-by-step logic before moving into intermediate and advanced topics.',
    },
    {
        question: 'What technologies can I learn?',
        answer: 'You can learn Java, C, C++, Dart, Flutter, Python, SQL, Data Analytics, Data Science, Artificial Intelligence, and System Design concepts.',
    },
    {
        question: 'What teaching language is used?',
        answer: 'Concepts are explained clearly in a Marathi + English bilingual teaching style so students can grasp technical fundamentals comfortably.',
    },
    {
        question: 'How can I enquire about a course?',
        answer: 'You can submit your details on the Contact & Enquiry page by selecting the course track you are interested in, and we will guide you on the next steps.',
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
    const [openFaq, setOpenFaq] = useState<number | null>(0);
    const [courseSearch, setCourseSearch] = useState('');
    const [selectedCategory, setSelectedCategory] = useState<string>('All');

    const categories = useMemo(() => {
        const cats = Array.from(
            new Set(allCourses.map((c) => c.category)),
        ).sort();
        return ['All', ...cats];
    }, [allCourses]);

    const displayedFeaturedCourses = useMemo(() => {
        const base =
            selectedCategory === 'All' && courseSearch.trim() === ''
                ? featuredCourses.length > 0
                    ? featuredCourses
                    : allCourses.slice(0, 6)
                : allCourses;

        const q = courseSearch.trim().toLowerCase();

        return base
            .filter((course) => {
                if (
                    selectedCategory !== 'All' &&
                    course.category !== selectedCategory
                ) {
                    return false;
                }
                if (!q) {
                    return true;
                }

                return (
                    course.title.toLowerCase().includes(q) ||
                    course.description.toLowerCase().includes(q) ||
                    course.category.toLowerCase().includes(q) ||
                    course.technologies.some((t) => t.toLowerCase().includes(q))
                );
            })
            .slice(0, 6);
    }, [allCourses, courseSearch, featuredCourses, selectedCategory]);

    const spotlightVideo = featuredVideos[0] ?? null;
    const secondaryVideos = featuredVideos.slice(1, 4);

    const youtubeUrl =
        mentor.social_links?.youtube ||
        site.youtube_url ||
        'https://www.youtube.com/@dream_2_dev';
    const instagramUrl =
        mentor.social_links?.instagram ||
        site.instagram_url ||
        'https://www.instagram.com/dream_2_dev';
    const linkedinUrl = mentor.social_links?.linkedin || null;

    return (
        <PublicLayout>
            <SeoHead
                title={site.seo_title || 'Dream2Dev — Learn. Build. Grow.'}
                description={
                    site.seo_description ||
                    'Learn programming, master modern technologies, build real-world projects and prepare yourself for a career in technology with Dream2Dev.'
                }
                path="/"
            />

            {/* Hero Fold (Core2web-inspired 3-column composition + Dream2Dev brand) */}
            <section className="relative overflow-hidden border-b border-white/10 bg-[#050609] pt-10 pb-12 sm:pt-14 sm:pb-16 lg:pt-16 lg:pb-0">
                {/* Ambient Blur Glows */}
                <div
                    aria-hidden="true"
                    className="pointer-events-none absolute -top-24 -left-24 h-96 w-96 rounded-full bg-[#00B8F8]/20 blur-[140px]"
                />
                <div
                    aria-hidden="true"
                    className="pointer-events-none absolute right-0 bottom-0 h-[420px] w-[420px] rounded-full bg-[#0070F8]/20 blur-[140px]"
                />

                <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                    <div className="flex flex-col items-center justify-between gap-10 lg:flex-row lg:items-center lg:gap-8">
                        {/* Left Column (45%) */}
                        <motion.div
                            initial={{ opacity: 0, y: 24 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.55, ease: 'easeOut' }}
                            className="w-full text-center lg:w-[45%] lg:pb-14 lg:text-left"
                        >
                            <div className="inline-flex items-center gap-2 rounded-full border border-[#00B8F8]/30 bg-[#00B8F8]/10 px-4 py-1.5 text-xs font-medium text-[#00B8F8] shadow-[0_4px_14px_rgba(0,184,248,0.12)] sm:text-sm">
                                <Sparkles className="h-3.5 w-3.5 shrink-0" />
                                <span>
                                    LEARN. BUILD. GROW. — Real-World Coding
                                    Skills
                                </span>
                            </div>

                            <h1 className="mt-6 flex flex-col gap-1.5 text-[clamp(2.1rem,4vw,3.35rem)] leading-[1.15] font-extrabold tracking-tight text-white">
                                <span>Concept-First</span>
                                <span className="d2d-gradient-text">
                                    Programming Expertise
                                </span>
                                <span>Hands-On Projects</span>
                                <span>Developer Growth</span>
                            </h1>

                            <p className="mx-auto mt-5 max-w-xl text-sm leading-relaxed text-slate-400 sm:text-base lg:mx-0">
                                Learn programming, master modern technologies,
                                build real-world projects and prepare yourself
                                for a career in technology with Dream2Dev.
                            </p>

                            <div className="mt-7 flex flex-col items-stretch justify-center gap-3.5 sm:flex-row sm:items-center lg:justify-start">
                                <Button
                                    asChild
                                    size="lg"
                                    className="d2d-gradient-bg d2d-glow-sm h-12 rounded-xl border-0 px-7 font-semibold text-white transition-all hover:opacity-95"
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
                                    className="h-12 rounded-xl border-white/15 bg-white/[0.04] px-7 font-semibold text-white hover:border-[#00B8F8]/50 hover:bg-[#151729] hover:text-[#00B8F8]"
                                >
                                    <Link href="/mentor">Meet Your Mentor</Link>
                                </Button>
                            </div>
                        </motion.div>

                        {/* Center Column (35%): Founder Cutout + Floating Glass Overlays */}
                        <motion.div
                            initial={{ opacity: 0, y: 30, scale: 0.96 }}
                            animate={{ opacity: 1, y: 0, scale: 1 }}
                            transition={{
                                duration: 0.7,
                                delay: 0.12,
                                ease: 'easeOut',
                            }}
                            className="relative flex w-full items-end justify-center self-end lg:h-[520px] lg:w-[35%]"
                        >
                            {/* Breathing Aura Behind Cutout */}
                            <div
                                aria-hidden="true"
                                className="d2d-breathe-aura pointer-events-none absolute bottom-10 left-1/2 h-72 w-72 -translate-x-1/2 rounded-full bg-gradient-to-tr from-[#0070F8]/30 to-[#00B8F8]/25 blur-3xl"
                            />

                            {/* Top-Left Floating Glass Overlay */}
                            <div className="d2d-float-slow pointer-events-none absolute top-4 left-0 z-20 rounded-2xl border border-white/15 bg-[#0e101c]/80 px-4 py-3 text-center shadow-[0_12px_40px_rgba(0,0,0,0.65)] backdrop-blur-xl sm:top-10 sm:-left-4">
                                <div className="text-xs font-bold tracking-wide text-[#00B8F8]">
                                    Marathi + English
                                </div>
                                <div className="mt-0.5 text-[11px] text-slate-300">
                                    Concept-First Teaching
                                </div>
                            </div>

                            {/* Founder Cutout Image */}
                            <img
                                src={FOUNDER_CUTOUT}
                                alt="Siddhesh Thorat, Founder & Mentor at Dream2Dev wearing the black Dream2Dev hoodie"
                                loading="eager"
                                decoding="async"
                                className="relative z-10 h-auto max-h-[420px] w-auto object-contain object-bottom drop-shadow-[0_18px_38px_rgba(0,112,248,0.22)] lg:max-h-[490px]"
                            />

                            {/* Bottom Floating Name Glass Badge */}
                            <Link
                                href="/mentor"
                                className="group absolute bottom-5 left-1/2 z-20 flex -translate-x-1/2 items-center gap-3.5 rounded-2xl border border-white/15 bg-[#0e101c]/85 px-4 py-2.5 whitespace-nowrap shadow-[0_10px_30px_rgba(0,0,0,0.65)] backdrop-blur-xl transition-all duration-300 hover:-translate-y-1 hover:border-[#00B8F8]/50"
                            >
                                <div className="flex flex-col text-left">
                                    <span className="text-sm font-bold text-white group-hover:text-[#00B8F8]">
                                        Siddhesh Thorat
                                    </span>
                                    <span className="text-[11px] text-slate-400">
                                        Founder & Mentor
                                    </span>
                                </div>
                                <span className="inline-flex h-8 w-8 items-center justify-center rounded-lg bg-[#0070F8]/20 text-[#00B8F8]">
                                    <ArrowRight className="h-4 w-4" />
                                </span>
                            </Link>
                        </motion.div>

                        {/* Right Column (20%): Dual Vertical Opposite-Direction Tech Marquee */}
                        <motion.div
                            initial={{ opacity: 0, x: 24 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{
                                duration: 0.7,
                                delay: 0.25,
                                ease: 'easeOut',
                            }}
                            className="d2d-vertical-mask d2d-marquee-pause hidden h-[470px] w-[20%] justify-center gap-4 overflow-hidden lg:flex"
                        >
                            {/* Upward Marquee Track */}
                            <div className="h-full w-20 overflow-hidden">
                                <div className="d2d-marquee-up flex flex-col gap-4">
                                    {[
                                        ...HERO_MARQUEE_COL_UP,
                                        ...HERO_MARQUEE_COL_UP,
                                    ].map((item, idx) => (
                                        <div
                                            key={`up-${item.label}-${idx}`}
                                            title={item.label}
                                            className="flex h-20 w-20 shrink-0 items-center justify-center rounded-[22px] border border-white/10 bg-white/[0.04] shadow-md transition-all duration-300 hover:scale-105 hover:border-[#00B8F8]/40 hover:bg-white/[0.09]"
                                        >
                                            <TechGlyph
                                                tech={item.tech}
                                                className="h-9 w-9"
                                            />
                                        </div>
                                    ))}
                                </div>
                            </div>

                            {/* Downward Marquee Track */}
                            <div className="h-full w-20 overflow-hidden">
                                <div className="d2d-marquee-down flex flex-col gap-4">
                                    {[
                                        ...HERO_MARQUEE_COL_DOWN,
                                        ...HERO_MARQUEE_COL_DOWN,
                                    ].map((item, idx) => (
                                        <div
                                            key={`down-${item.label}-${idx}`}
                                            title={item.label}
                                            className="flex h-20 w-20 shrink-0 items-center justify-center rounded-[22px] border border-white/10 bg-white/[0.04] shadow-md transition-all duration-300 hover:scale-105 hover:border-[#00B8F8]/40 hover:bg-white/[0.09]"
                                        >
                                            <TechGlyph
                                                tech={item.tech}
                                                className="h-9 w-9"
                                            />
                                        </div>
                                    ))}
                                </div>
                            </div>
                        </motion.div>
                    </div>
                </div>
            </section>

            {/* Bottom Hero Highlight Strip */}
            <section className="border-b border-white/10 bg-[#080A17] py-6">
                <div className="mx-auto grid max-w-7xl grid-cols-1 gap-4 px-4 sm:grid-cols-3 sm:px-6 lg:px-8">
                    {[
                        {
                            title: `${allCourses.length} Structured Tracks`,
                            subtitle:
                                'Java, C/C++, DSA, Flutter, SQL, Data & AI',
                        },
                        {
                            title: 'Marathi + English',
                            subtitle:
                                'Concept-first bilingual teaching clarity',
                        },
                        {
                            title: 'Learn → Build → Grow',
                            subtitle:
                                'From core fundamentals to real-world projects',
                        },
                    ].map((card) => (
                        <div
                            key={card.title}
                            className="flex items-center justify-between rounded-2xl border border-white/10 bg-white/[0.03] px-5 py-4"
                        >
                            <div>
                                <p className="text-sm font-bold text-white sm:text-base">
                                    {card.title}
                                </p>
                                <p className="mt-0.5 text-xs text-slate-400">
                                    {card.subtitle}
                                </p>
                            </div>
                            <span className="h-2.5 w-2.5 shrink-0 rounded-full bg-[#00B8F8] shadow-[0_0_10px_#00B8F8]" />
                        </div>
                    ))}
                </div>
            </section>

            {/* Dual Horizontal Technology Marquee (Core2web C2wCompanies_marquee effect) */}
            <section className="overflow-hidden border-b border-white/10 bg-[#050609] py-14 sm:py-18">
                <div className="mx-auto max-w-7xl px-4 text-center sm:px-6 lg:px-8">
                    <SectionHeading
                        eyebrow="Technologies & Tracks"
                        title="Master the Stack Behind"
                        highlight="Modern Software"
                        description="Dream2Dev focuses on deep conceptual clarity across languages, databases, mobile apps, data systems, and architecture."
                    />
                </div>

                <div className="d2d-horizontal-mask d2d-marquee-pause mx-auto mt-10 flex max-w-[1600px] flex-col gap-4 overflow-hidden">
                    <div className="d2d-marquee-left flex w-max gap-4">
                        {[
                            ...TECH_MARQUEE_ROW_1,
                            ...TECH_MARQUEE_ROW_1,
                            ...TECH_MARQUEE_ROW_1,
                        ].map((item, idx) => (
                            <div
                                key={`r1-${item.label}-${idx}`}
                                className="flex items-center gap-3 rounded-2xl border border-white/10 bg-[#0e101c] px-5 py-3.5 text-sm font-semibold whitespace-nowrap text-white transition-colors hover:border-[#00B8F8]/40"
                            >
                                <TechGlyph
                                    tech={item.tech}
                                    className="h-6 w-6 shrink-0"
                                />
                                <span>{item.label}</span>
                            </div>
                        ))}
                    </div>

                    <div className="d2d-marquee-right flex w-max gap-4">
                        {[
                            ...TECH_MARQUEE_ROW_2,
                            ...TECH_MARQUEE_ROW_2,
                            ...TECH_MARQUEE_ROW_2,
                        ].map((item, idx) => (
                            <div
                                key={`r2-${item.label}-${idx}`}
                                className="flex items-center gap-3 rounded-2xl border border-white/10 bg-[#0e101c] px-5 py-3.5 text-sm font-semibold whitespace-nowrap text-white transition-colors hover:border-[#00B8F8]/40"
                            >
                                <TechGlyph
                                    tech={item.tech}
                                    className="h-6 w-6 shrink-0"
                                />
                                <span>{item.label}</span>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Learning Tracks + Featured Courses (with search & category filters) */}
            <section className="bg-[#080A17] py-16 sm:py-24">
                <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                    <div className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-end">
                        <SectionHeading
                            align="left"
                            eyebrow="Courses & Learning Tracks"
                            title="Structured Courses Built for"
                            highlight="Practical Mastery"
                            description="Filter by track category or search for a technology to explore syllabi, learning outcomes, and prerequisites."
                        />
                        <Button
                            asChild
                            variant="outline"
                            className="shrink-0 rounded-xl border-white/15 bg-white/[0.04] font-semibold text-white hover:border-[#00B8F8]/50 hover:bg-[#151729] hover:text-[#00B8F8]"
                        >
                            <Link href="/courses">
                                View All {allCourses.length} Tracks
                                <ArrowRight className="ml-2 h-4 w-4" />
                            </Link>
                        </Button>
                    </div>

                    {/* Search & Category Filter Bar */}
                    <div className="mt-10 flex flex-col gap-4 rounded-2xl border border-white/10 bg-[#0e101c]/90 p-4 backdrop-blur-md sm:flex-row sm:items-center sm:justify-between">
                        <div className="relative w-full sm:max-w-xs">
                            <Search className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-slate-400" />
                            <Input
                                type="search"
                                value={courseSearch}
                                onChange={(e) =>
                                    setCourseSearch(e.target.value)
                                }
                                placeholder="Search Java, Flutter, SQL, AI..."
                                aria-label="Search courses"
                                className="h-10 rounded-xl border-white/10 bg-[#050609] pl-10 text-sm text-white placeholder:text-slate-500"
                            />
                        </div>

                        <div className="flex flex-wrap gap-1.5">
                            {categories.map((category) => (
                                <button
                                    key={category}
                                    type="button"
                                    onClick={() =>
                                        setSelectedCategory(category)
                                    }
                                    className={cn(
                                        'rounded-lg px-3 py-1.5 text-xs font-semibold transition-colors',
                                        selectedCategory === category
                                            ? 'd2d-gradient-bg text-white'
                                            : 'bg-white/[0.05] text-slate-300 hover:bg-white/10 hover:text-[#00B8F8]',
                                    )}
                                >
                                    {category}
                                </button>
                            ))}
                        </div>
                    </div>

                    {displayedFeaturedCourses.length > 0 ? (
                        <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
                            {displayedFeaturedCourses.map((course, idx) => (
                                <motion.div
                                    key={course.id}
                                    initial={{ opacity: 0, y: 16 }}
                                    whileInView={{ opacity: 1, y: 0 }}
                                    viewport={{ once: true, amount: 0.15 }}
                                    transition={{
                                        duration: 0.35,
                                        delay: Math.min(idx * 0.05, 0.25),
                                    }}
                                >
                                    <CourseCard course={course} />
                                </motion.div>
                            ))}
                        </div>
                    ) : (
                        <div className="mt-8 rounded-2xl border border-white/10 bg-[#0e101c] p-10 text-center">
                            <p className="text-base font-semibold text-white">
                                No matching courses found
                            </p>
                            <p className="mt-1 text-sm text-slate-400">
                                Try clearing your search filter or browse all
                                tracks.
                            </p>
                            <Button
                                type="button"
                                variant="outline"
                                onClick={() => {
                                    setCourseSearch('');
                                    setSelectedCategory('All');
                                }}
                                className="mt-4 rounded-xl border-white/15 bg-white/5 text-white"
                            >
                                Reset Filters
                            </Button>
                        </div>
                    )}
                </div>
            </section>

            {/* Why Learn With Dream2Dev? (Core2web C2wCourseAnalytics / C2wCircleHightlightCrd style) */}
            <section className="relative overflow-hidden border-y border-white/10 bg-[#050609] py-16 sm:py-24">
                <div
                    aria-hidden="true"
                    className="pointer-events-none absolute top-1/2 left-1/2 h-[420px] w-[420px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#0070F8]/10 blur-[120px]"
                />

                <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                    <SectionHeading
                        eyebrow="Why Dream2Dev"
                        title="Why Learn With"
                        highlight="Dream2Dev?"
                        description="Four core engineering principles that shape every lecture, exercise, and learning track."
                    />

                    <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2">
                        {LEARNING_PRINCIPLES.map((item, idx) => (
                            <motion.div
                                key={item.number}
                                initial={{ opacity: 0, y: 16 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true, amount: 0.2 }}
                                transition={{
                                    duration: 0.4,
                                    delay: idx * 0.06,
                                }}
                                className="d2d-glass-card flex items-start gap-5 rounded-2xl p-6 sm:p-7"
                            >
                                <div className="flex h-13 w-13 shrink-0 items-center justify-center rounded-full border border-[#00B8F8]/30 bg-[#00B8F8]/10">
                                    <TechGlyph
                                        tech={item.tech}
                                        className="h-6 w-6"
                                    />
                                </div>
                                <div className="min-w-0">
                                    <span className="font-mono text-xs font-semibold text-[#00B8F8]">
                                        {item.number}
                                    </span>
                                    <h3 className="mt-1 text-lg font-bold text-white sm:text-xl">
                                        {item.title}
                                    </h3>
                                    <p className="mt-2 text-sm leading-relaxed text-slate-400">
                                        {item.description}
                                    </p>
                                </div>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Founder & Mentor Spotlight (Core2web C2wAboutSir style) */}
            <section className="bg-[#080A17] py-16 sm:py-24">
                <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                    <div className="overflow-hidden rounded-3xl border border-white/10 bg-[#0e101c]/90 shadow-2xl">
                        <div className="grid grid-cols-1 items-center lg:grid-cols-12">
                            {/* Cutout over breathing aura */}
                            <motion.div
                                initial={{ opacity: 0, x: -16 }}
                                whileInView={{ opacity: 1, x: 0 }}
                                viewport={{ once: true, amount: 0.25 }}
                                transition={{ duration: 0.45 }}
                                className="relative flex items-end justify-center overflow-hidden bg-[radial-gradient(circle_at_bottom,rgba(0,184,248,0.18),transparent_65%)] px-6 pt-10 lg:col-span-5 lg:h-full"
                            >
                                <div
                                    aria-hidden="true"
                                    className="d2d-breathe-aura pointer-events-none absolute bottom-4 h-72 w-72 rounded-full bg-[#0070F8]/20 blur-3xl"
                                />
                                <img
                                    src={FOUNDER_CUTOUT}
                                    alt={`${mentor.name || 'Siddhesh Thorat'}, Founder & Mentor at Dream2Dev`}
                                    loading="lazy"
                                    className="relative z-10 h-auto max-h-[390px] w-auto object-contain object-bottom drop-shadow-[0_14px_28px_rgba(0,112,248,0.22)]"
                                />
                            </motion.div>

                            {/* Mentor Details */}
                            <motion.div
                                initial={{ opacity: 0, x: 16 }}
                                whileInView={{ opacity: 1, x: 0 }}
                                viewport={{ once: true, amount: 0.25 }}
                                transition={{ duration: 0.45 }}
                                className="p-7 sm:p-10 lg:col-span-7 lg:p-12"
                            >
                                <span className="inline-flex items-center gap-2 rounded-full border border-[#00B8F8]/30 bg-[#00B8F8]/10 px-3.5 py-1 text-xs font-semibold text-[#00B8F8]">
                                    <Compass className="h-3.5 w-3.5" />
                                    Founder & Mentor – Dream2Dev
                                </span>

                                <h2 className="mt-4 text-2xl font-extrabold tracking-tight text-white sm:text-3xl">
                                    {mentor.name || 'Siddhesh Thorat'}
                                </h2>

                                <p className="mt-3 text-base font-medium text-[#00B8F8]">
                                    &ldquo;Helping aspiring developers learn,
                                    build and grow through practical technology
                                    education.&rdquo;
                                </p>

                                <p className="mt-4 text-sm leading-relaxed text-slate-300 sm:text-base">
                                    {mentor.biography ||
                                        'Teaching programming, mobile app development, data systems, and software engineering fundamentals with clarity and structured guidance.'}
                                </p>

                                <div className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-2">
                                    <div className="flex items-start gap-3 rounded-xl border border-white/10 bg-white/[0.03] p-3.5">
                                        <Languages className="mt-0.5 h-4 w-4 shrink-0 text-[#00B8F8]" />
                                        <div>
                                            <p className="text-xs font-bold text-white">
                                                Marathi + English Teaching
                                            </p>
                                            <p className="mt-0.5 text-xs text-slate-400">
                                                Clear bilingual explanations
                                                focused on concept clarity.
                                            </p>
                                        </div>
                                    </div>
                                    <div className="flex items-start gap-3 rounded-xl border border-white/10 bg-white/[0.03] p-3.5">
                                        <Rocket className="mt-0.5 h-4 w-4 shrink-0 text-[#00B8F8]" />
                                        <div>
                                            <p className="text-xs font-bold text-white">
                                                Engineering-First Focus
                                            </p>
                                            <p className="mt-0.5 text-xs text-slate-400">
                                                Programming logic, real
                                                projects, and architectural
                                                thinking.
                                            </p>
                                        </div>
                                    </div>
                                </div>

                                <div className="mt-7 flex flex-wrap items-center gap-3">
                                    <Button
                                        asChild
                                        className="d2d-gradient-bg d2d-glow-sm h-11 rounded-xl border-0 px-6 font-semibold text-white"
                                    >
                                        <Link href="/courses">
                                            Explore Learning Tracks
                                            <ArrowRight className="ml-2 h-4 w-4" />
                                        </Link>
                                    </Button>

                                    <div className="flex items-center gap-2">
                                        {youtubeUrl && (
                                            <a
                                                href={youtubeUrl}
                                                target="_blank"
                                                rel="noopener noreferrer"
                                                aria-label="YouTube"
                                                className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-white/15 bg-white/[0.04] text-slate-300 transition-colors hover:border-[#00B8F8]/50 hover:text-[#00B8F8]"
                                            >
                                                <Youtube className="h-4 w-4" />
                                            </a>
                                        )}
                                        {instagramUrl && (
                                            <a
                                                href={instagramUrl}
                                                target="_blank"
                                                rel="noopener noreferrer"
                                                aria-label="Instagram"
                                                className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-white/15 bg-white/[0.04] text-slate-300 transition-colors hover:border-[#00B8F8]/50 hover:text-[#00B8F8]"
                                            >
                                                <Instagram className="h-4 w-4" />
                                            </a>
                                        )}
                                        {linkedinUrl && (
                                            <a
                                                href={linkedinUrl}
                                                target="_blank"
                                                rel="noopener noreferrer"
                                                aria-label="LinkedIn"
                                                className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-white/15 bg-white/[0.04] text-slate-300 transition-colors hover:border-[#00B8F8]/50 hover:text-[#00B8F8]"
                                            >
                                                <Linkedin className="h-4 w-4" />
                                            </a>
                                        )}
                                    </div>
                                </div>
                            </motion.div>
                        </div>
                    </div>
                </div>
            </section>

            {/* YouTube & Learning Videos */}
            {featuredVideos.length > 0 && (
                <section className="border-y border-white/10 bg-[#050609] py-16 sm:py-24">
                    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                        <div className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-end">
                            <SectionHeading
                                align="left"
                                eyebrow="YouTube & Learning Videos"
                                title="Learn Directly From"
                                highlight="Video Lectures"
                                description="Watch structured coding explanations, language walkthroughs, and engineering sessions on YouTube."
                            />
                            <Button
                                asChild
                                variant="outline"
                                className="shrink-0 rounded-xl border-white/15 bg-white/[0.04] font-semibold text-white hover:border-[#00B8F8]/50 hover:text-[#00B8F8]"
                            >
                                <a
                                    href={youtubeUrl}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                >
                                    Watch on YouTube
                                    <ExternalLink className="ml-2 h-4 w-4" />
                                </a>
                            </Button>
                        </div>

                        {spotlightVideo && (
                            <div className="d2d-glass-card mt-10 overflow-hidden rounded-2xl lg:grid lg:grid-cols-12">
                                <button
                                    type="button"
                                    onClick={() =>
                                        setActiveVideo(spotlightVideo)
                                    }
                                    aria-label={`Play featured video: ${spotlightVideo.title}`}
                                    className="group relative aspect-video w-full overflow-hidden bg-[#050609] text-left lg:col-span-7"
                                >
                                    {isValidYoutubeUrl(
                                        spotlightVideo.youtube_url ||
                                            spotlightVideo.youtube_id,
                                    ) && (
                                        <img
                                            src={
                                                spotlightVideo.thumbnail_url ??
                                                getYoutubeThumbnailUrl(
                                                    spotlightVideo.youtube_url ||
                                                        spotlightVideo.youtube_id,
                                                ) ??
                                                undefined
                                            }
                                            alt={spotlightVideo.title}
                                            loading="lazy"
                                            className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                                        />
                                    )}
                                    <div className="absolute inset-0 bg-[#050609]/40 transition-colors group-hover:bg-[#050609]/25" />
                                    <span className="d2d-gradient-bg d2d-glow absolute top-1/2 left-1/2 flex h-16 w-16 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full text-white transition-transform group-hover:scale-110">
                                        <Play className="ml-0.5 h-7 w-7 fill-current" />
                                    </span>
                                </button>

                                <div className="flex flex-col justify-center p-6 sm:p-8 lg:col-span-5">
                                    <span className="inline-flex w-fit rounded-full border border-[#00B8F8]/30 bg-[#00B8F8]/10 px-3 py-1 text-xs font-semibold text-[#00B8F8]">
                                        Featured Video •{' '}
                                        {spotlightVideo.category}
                                    </span>
                                    <h3 className="mt-4 text-xl font-bold text-white sm:text-2xl">
                                        {spotlightVideo.title}
                                    </h3>
                                    <p className="mt-3 text-sm leading-relaxed text-slate-400">
                                        {spotlightVideo.description}
                                    </p>
                                    <div className="mt-6 flex flex-wrap gap-3">
                                        <Button
                                            type="button"
                                            onClick={() =>
                                                setActiveVideo(spotlightVideo)
                                            }
                                            className="d2d-gradient-bg rounded-xl border-0 font-semibold text-white"
                                        >
                                            <Play className="mr-2 h-4 w-4 fill-current" />
                                            Watch Lecture
                                        </Button>
                                        <Button
                                            asChild
                                            variant="outline"
                                            className="rounded-xl border-white/15 bg-white/[0.04] text-white"
                                        >
                                            <Link href="/videos">
                                                All Videos
                                            </Link>
                                        </Button>
                                    </div>
                                </div>
                            </div>
                        )}

                        {secondaryVideos.length > 0 && (
                            <div className="mt-6 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
                                {secondaryVideos.map((video) => (
                                    <VideoCard
                                        key={video.id}
                                        video={video}
                                        onPlay={setActiveVideo}
                                    />
                                ))}
                            </div>
                        )}
                    </div>
                </section>
            )}

            {/* Learning Approach (Learn -> Build -> Grow) */}
            <section className="bg-[#080A17] py-16 sm:py-24">
                <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                    <SectionHeading
                        eyebrow="Learning Approach"
                        title="Learn → Build →"
                        highlight="Grow"
                        description="A clear three-step progression designed to turn curiosity into reliable engineering skill."
                    />

                    <div className="relative mt-12 grid grid-cols-1 gap-6 md:grid-cols-3">
                        <div
                            aria-hidden="true"
                            className="absolute top-12 right-1/6 left-1/6 hidden h-px bg-gradient-to-r from-[#00B8F8]/30 via-[#0070F8]/60 to-[#00B8F8]/30 md:block"
                        />

                        {LEARNING_APPROACH_STEPS.map((item, idx) => {
                            const Icon = item.icon;

                            return (
                                <motion.div
                                    key={item.step}
                                    initial={{ opacity: 0, y: 16 }}
                                    whileInView={{ opacity: 1, y: 0 }}
                                    viewport={{ once: true, amount: 0.2 }}
                                    transition={{
                                        duration: 0.4,
                                        delay: idx * 0.08,
                                    }}
                                    className="d2d-glass-card relative rounded-2xl p-6 sm:p-8"
                                >
                                    <div className="flex items-center justify-between">
                                        <span className="d2d-gradient-bg d2d-glow-sm inline-flex h-12 w-12 items-center justify-center rounded-xl text-white">
                                            <Icon className="h-5 w-5" />
                                        </span>
                                        <span className="font-mono text-sm font-bold text-[#00B8F8]">
                                            Step {item.step}
                                        </span>
                                    </div>
                                    <h3 className="mt-5 text-xl font-bold text-white">
                                        {item.title}
                                    </h3>
                                    <p className="mt-1 text-sm font-medium text-[#00B8F8]">
                                        {item.subtitle}
                                    </p>
                                    <p className="mt-3 text-sm leading-relaxed text-slate-400">
                                        {item.description}
                                    </p>
                                </motion.div>
                            );
                        })}
                    </div>
                </div>
            </section>

            {/* FAQ */}
            <section className="border-t border-white/10 bg-[#050609] py-16 sm:py-24">
                <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
                    <SectionHeading
                        eyebrow="FAQ"
                        title="Frequently Asked"
                        highlight="Questions"
                        description="Answers to common questions about Dream2Dev learning tracks, teaching style, and enquiries."
                    />

                    <div className="mt-10 divide-y divide-white/10 rounded-2xl border border-white/10 bg-[#0e101c]/90">
                        {FAQ_ITEMS.map((item, idx) => {
                            const isOpen = openFaq === idx;

                            return (
                                <div key={item.question} className="px-6 py-1">
                                    <button
                                        type="button"
                                        aria-expanded={isOpen}
                                        onClick={() =>
                                            setOpenFaq(isOpen ? null : idx)
                                        }
                                        className="flex w-full items-center justify-between gap-4 py-4 text-left text-base font-semibold text-white transition-colors hover:text-[#00B8F8]"
                                    >
                                        <span>{item.question}</span>
                                        <ChevronDown
                                            className={cn(
                                                'h-5 w-5 shrink-0 text-slate-400 transition-transform duration-200',
                                                isOpen &&
                                                    'rotate-180 text-[#00B8F8]',
                                            )}
                                        />
                                    </button>
                                    {isOpen && (
                                        <p className="pb-4 text-sm leading-relaxed text-slate-400">
                                            {item.answer}
                                        </p>
                                    )}
                                </div>
                            );
                        })}
                    </div>
                </div>
            </section>

            {/* Final CTA */}
            <section className="bg-[#080A17] py-16 sm:py-24">
                <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                    <div className="relative overflow-hidden rounded-3xl border border-[#00B8F8]/25 bg-[#0e101c] px-6 py-12 text-center shadow-2xl sm:px-12 sm:py-16">
                        <div
                            aria-hidden="true"
                            className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(0,184,248,0.22),transparent_55%),radial-gradient(circle_at_bottom_left,rgba(0,112,248,0.22),transparent_55%)]"
                        />
                        <div className="relative z-10 mx-auto max-w-2xl">
                            <h2 className="text-[clamp(1.75rem,4vw,2.65rem)] leading-tight font-extrabold tracking-tight text-white">
                                Ready to Start Your Developer Journey?
                            </h2>
                            <p className="mt-4 text-base leading-relaxed text-slate-300 sm:text-lg">
                                Choose a learning track, build practical skills
                                and take your next step with Dream2Dev.
                            </p>
                            <div className="mt-8 flex flex-col items-center justify-center gap-3.5 sm:flex-row">
                                <Button
                                    asChild
                                    size="lg"
                                    className="d2d-gradient-bg d2d-glow-sm h-12 rounded-xl border-0 px-8 font-semibold text-white transition-opacity hover:opacity-95"
                                >
                                    <Link href="/contact">
                                        Start Your Learning Journey
                                        <ArrowRight className="ml-2 h-4 w-4" />
                                    </Link>
                                </Button>
                                <Button
                                    asChild
                                    size="lg"
                                    variant="outline"
                                    className="h-12 rounded-xl border-white/15 bg-white/[0.04] px-7 font-semibold text-white hover:bg-white/10"
                                >
                                    <Link href="/courses">Browse Courses</Link>
                                </Button>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            <VideoPlayerModal
                video={activeVideo}
                onOpenChange={(open) => !open && setActiveVideo(null)}
            />
        </PublicLayout>
    );
}
