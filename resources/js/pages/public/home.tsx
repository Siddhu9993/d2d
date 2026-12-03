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
    TrendingUp,
    Youtube,
} from 'lucide-react';
import { motion } from 'motion/react';
import { useMemo, useState } from 'react';
import { CourseCard } from '@/components/public/CourseCard';
import { SectionHeading } from '@/components/public/SectionHeading';
import { SeoHead } from '@/components/public/SeoHead';
import {
    getTechKeyForCourse,
    TechGlyph,
    TechIconTile,
} from '@/components/public/TechIcons';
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

const LEARNING_PRINCIPLES = [
    {
        number: '01',
        title: 'Strong Programming Fundamentals',
        description:
            'Master syntax, memory models, object-oriented design, and core computer science logic before jumping into abstractions.',
        techs: [
            { tech: 'java' as const, label: 'Java' },
            { tech: 'cpp' as const, label: 'C / C++' },
        ],
    },
    {
        number: '02',
        title: 'Practical Project-Based Learning',
        description:
            'Reinforce every concept by writing real code, building structured applications, and solving hands-on engineering problems.',
        techs: [
            { tech: 'flutter' as const, label: 'Flutter' },
            { tech: 'react' as const, label: 'React' },
        ],
    },
    {
        number: '03',
        title: 'Industry-Relevant Technologies',
        description:
            'Learn widely adopted languages, databases, and architectural patterns used across modern software and data teams.',
        techs: [
            { tech: 'python' as const, label: 'Python' },
            { tech: 'sql' as const, label: 'SQL' },
        ],
    },
    {
        number: '04',
        title: 'Continuous Learning and Improvement',
        description:
            'Build disciplined problem-solving habits, version-control workflows, and architectural thinking that grow with your career.',
        techs: [
            { tech: 'git' as const, label: 'Git' },
            { tech: 'linux' as const, label: 'Linux' },
        ],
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

            {/* Section 2: Hero */}
            <section className="relative overflow-hidden border-b border-[#E5EAF2] bg-white pt-10 pb-14 sm:pt-14 sm:pb-20 lg:pt-16 lg:pb-24">
                <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                    <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-10">
                        {/* Left Content */}
                        <motion.div
                            initial={{ opacity: 0, y: 18 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.45, ease: 'easeOut' }}
                            className="min-w-0 text-center lg:col-span-6 lg:text-left"
                        >
                            <div className="inline-flex items-center gap-2 rounded-full border border-[#0070F8]/20 bg-[#EAF4FF] px-3.5 py-1.5 text-xs font-semibold tracking-wider text-[#0070F8] uppercase">
                                <span className="h-1.5 w-1.5 rounded-full bg-[#0070F8]" />
                                LEARN. BUILD. GROW.
                            </div>

                            <h1 className="mt-5 text-[clamp(2rem,4.6vw,3.5rem)] leading-[1.12] font-extrabold tracking-tight text-[#111827]">
                                Turn Your Passion for Technology Into{' '}
                                <span className="d2d-gradient-text">
                                    Real Development Skills.
                                </span>
                            </h1>

                            <p className="mx-auto mt-5 max-w-xl text-base leading-relaxed text-[#64748B] sm:text-lg lg:mx-0">
                                Learn programming, master modern technologies,
                                build real-world projects and prepare yourself
                                for a career in technology with Dream2Dev.
                            </p>

                            <div className="mt-8 flex flex-col items-stretch justify-center gap-3.5 sm:flex-row sm:items-center lg:justify-start">
                                <Button
                                    asChild
                                    size="lg"
                                    className="d2d-gradient-bg h-12 rounded-xl border-0 px-7 text-sm font-semibold text-white shadow-sm transition-all hover:opacity-95 hover:shadow-md"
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
                                    className="h-12 rounded-xl border-[#E5EAF2] bg-white px-7 text-sm font-semibold text-[#111827] transition-colors hover:border-[#0070F8]/40 hover:bg-[#EAF4FF] hover:text-[#0070F8]"
                                >
                                    <Link href="/mentor">Meet Your Mentor</Link>
                                </Button>
                            </div>

                            {/* Technology Strip (Clean factual signal) */}
                            <div className="mt-9 flex flex-wrap items-center justify-center gap-2.5 lg:justify-start">
                                <span className="text-xs font-medium text-[#64748B]">
                                    Core technologies:
                                </span>
                                {[
                                    { tech: 'java' as const, label: 'Java' },
                                    {
                                        tech: 'flutter' as const,
                                        label: 'Flutter',
                                    },
                                    {
                                        tech: 'python' as const,
                                        label: 'Python',
                                    },
                                    { tech: 'cpp' as const, label: 'C++' },
                                    { tech: 'sql' as const, label: 'SQL' },
                                ].map((item) => (
                                    <span
                                        key={item.label}
                                        className="inline-flex items-center gap-1.5 rounded-lg border border-[#E5EAF2] bg-[#F5F7FC] px-2.5 py-1 text-xs font-medium text-[#111827]"
                                    >
                                        <TechGlyph
                                            tech={item.tech}
                                            className="h-3.5 w-3.5"
                                        />
                                        {item.label}
                                    </span>
                                ))}
                            </div>
                        </motion.div>

                        {/* Right Content: Cutout + Geometric Backdrop + Floating Tech Icons */}
                        <motion.div
                            initial={{ opacity: 0, y: 18 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{
                                duration: 0.55,
                                delay: 0.1,
                                ease: 'easeOut',
                            }}
                            className="relative flex items-end justify-center lg:col-span-6"
                        >
                            <div className="relative mx-auto flex w-full max-w-[440px] items-end justify-center pt-4 sm:max-w-[480px]">
                                {/* Soft circular geometric background behind subject */}
                                <div
                                    aria-hidden="true"
                                    className="absolute bottom-0 h-[310px] w-[310px] rounded-full bg-gradient-to-b from-[#EAF4FF] via-[#E0EFFF] to-[#F5F7FC] sm:h-[390px] sm:w-[390px]"
                                />
                                <div
                                    aria-hidden="true"
                                    className="absolute bottom-3 h-[340px] w-[340px] rounded-full border border-dashed border-[#0070F8]/20 sm:h-[430px] sm:w-[430px]"
                                />
                                <div
                                    aria-hidden="true"
                                    className="absolute bottom-6 h-[250px] w-[250px] rounded-full border border-[#00B8F8]/25 sm:h-[310px] sm:w-[310px]"
                                />

                                {/* Official Transparent Cutout of Siddhesh Thorat */}
                                <img
                                    src={FOUNDER_CUTOUT}
                                    alt="Siddhesh Thorat, Founder & Mentor at Dream2Dev wearing the black Dream2Dev hoodie"
                                    loading="eager"
                                    decoding="async"
                                    className="relative z-10 h-auto max-h-[390px] w-auto object-contain object-bottom drop-shadow-[0_18px_32px_rgba(13,13,27,0.14)] sm:max-h-[470px]"
                                />

                                {/* Floating Technology Icon Tiles positioned safely away from face */}
                                <div className="d2d-float-slow absolute top-10 left-1 z-20 sm:top-12 sm:left-0">
                                    <TechIconTile
                                        tech="java"
                                        label="Java"
                                        size="md"
                                    />
                                </div>

                                <div className="d2d-float-delayed absolute top-14 right-1 z-20 sm:top-16 sm:right-0">
                                    <TechIconTile
                                        tech="flutter"
                                        label="Flutter"
                                        size="md"
                                    />
                                </div>

                                <div className="d2d-float-delayed absolute top-1/2 -left-1 z-20 -translate-y-4 sm:-left-4">
                                    <TechIconTile
                                        tech="python"
                                        label="Python"
                                        size="sm"
                                    />
                                </div>

                                <div className="d2d-float-slow absolute top-1/2 -right-1 z-20 -translate-y-6 sm:-right-4">
                                    <TechIconTile
                                        tech="react"
                                        label="React"
                                        size="sm"
                                    />
                                </div>

                                <div className="d2d-float-slow absolute bottom-8 left-2 z-20 hidden sm:block">
                                    <TechIconTile
                                        tech="cpp"
                                        label="C++"
                                        size="sm"
                                    />
                                </div>

                                <div className="d2d-float-delayed absolute right-2 bottom-10 z-20">
                                    <TechIconTile
                                        tech="ai"
                                        label="Artificial Intelligence"
                                        size="md"
                                    />
                                </div>

                                {/* Subtle Founder Label Pill */}
                                <div className="absolute bottom-3 left-1/2 z-20 -translate-x-1/2 rounded-full border border-[#E5EAF2] bg-white/95 px-4 py-1.5 text-xs font-semibold whitespace-nowrap text-[#111827] shadow-sm backdrop-blur-sm">
                                    Siddhesh Thorat{' '}
                                    <span className="font-normal text-[#64748B]">
                                        • Founder & Mentor
                                    </span>
                                </div>
                            </div>
                        </motion.div>
                    </div>
                </div>
            </section>

            {/* Section 3: About Dream2Dev */}
            <section className="py-16 sm:py-24">
                <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                    <motion.div
                        initial={{ opacity: 0, y: 16 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true, amount: 0.25 }}
                        transition={{ duration: 0.45 }}
                    >
                        <SectionHeading
                            eyebrow="About Dream2Dev"
                            title="Building the Next Generation of"
                            highlight="Developers."
                            description="Dream2Dev is a technology learning platform focused on helping students understand programming, develop practical skills and build confidence through structured learning."
                        />
                    </motion.div>

                    <div className="mx-auto mt-10 grid max-w-4xl grid-cols-1 gap-4 sm:grid-cols-3">
                        {[
                            {
                                label: 'Concept-Driven',
                                text: 'Understand why code works, not just what syntax to type.',
                            },
                            {
                                label: 'Marathi + English',
                                text: 'Clear bilingual explanations designed for real comprehension.',
                            },
                            {
                                label: 'Structured Tracks',
                                text: 'Guided progression from fundamentals to real projects.',
                            },
                        ].map((item) => (
                            <div
                                key={item.label}
                                className="rounded-2xl border border-[#E5EAF2] bg-white p-5 text-center shadow-[0_2px_12px_-4px_rgba(15,23,42,0.04)]"
                            >
                                <p className="text-sm font-bold text-[#111827]">
                                    {item.label}
                                </p>
                                <p className="mt-1.5 text-xs leading-relaxed text-[#64748B]">
                                    {item.text}
                                </p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Section 4: Learning Tracks */}
            <section className="border-y border-[#E5EAF2] bg-white py-16 sm:py-24">
                <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                    <motion.div
                        initial={{ opacity: 0, y: 16 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true, amount: 0.2 }}
                        transition={{ duration: 0.45 }}
                        className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-end"
                    >
                        <SectionHeading
                            align="left"
                            eyebrow="Learning Tracks"
                            title="Structured Tracks Across"
                            highlight="Modern Technologies"
                            description="Explore focused learning paths designed to take you from core programming fundamentals to specialized engineering skills."
                        />
                        <Button
                            asChild
                            variant="outline"
                            className="shrink-0 rounded-xl border-[#E5EAF2] bg-white font-semibold text-[#111827] hover:border-[#0070F8]/40 hover:bg-[#EAF4FF] hover:text-[#0070F8]"
                        >
                            <Link href="/courses">
                                View All Courses
                                <ArrowRight className="ml-2 h-4 w-4" />
                            </Link>
                        </Button>
                    </motion.div>

                    <div className="mt-12 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
                        {allCourses.map((course, idx) => {
                            const techKey = getTechKeyForCourse(
                                course.slug,
                                course.category,
                            );

                            return (
                                <motion.div
                                    key={course.id}
                                    initial={{ opacity: 0, y: 14 }}
                                    whileInView={{ opacity: 1, y: 0 }}
                                    viewport={{ once: true, amount: 0.15 }}
                                    transition={{
                                        duration: 0.35,
                                        delay: Math.min(idx * 0.04, 0.24),
                                    }}
                                >
                                    <Link
                                        href={`/courses/${course.slug}`}
                                        className="d2d-light-card group flex h-full flex-col rounded-2xl p-6"
                                    >
                                        <div className="flex items-start justify-between gap-4">
                                            <span className="inline-flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-[#E5EAF2] bg-[#F5F7FC] transition-colors group-hover:border-[#0070F8]/25 group-hover:bg-[#EAF4FF]">
                                                <TechGlyph
                                                    tech={techKey}
                                                    className="h-6 w-6"
                                                />
                                            </span>
                                            <span className="rounded-full bg-[#F5F7FC] px-2.5 py-1 text-[11px] font-medium text-[#64748B]">
                                                {course.difficulty}
                                            </span>
                                        </div>

                                        <h3 className="mt-4 text-lg font-bold text-[#111827] transition-colors group-hover:text-[#0070F8]">
                                            {course.title}
                                        </h3>

                                        <p className="mt-2 line-clamp-2 flex-1 text-sm leading-relaxed text-[#64748B]">
                                            {course.description}
                                        </p>

                                        <span className="mt-5 inline-flex items-center text-sm font-semibold text-[#0070F8]">
                                            Explore Track
                                            <ArrowRight className="ml-1.5 h-4 w-4 transition-transform group-hover:translate-x-1" />
                                        </span>
                                    </Link>
                                </motion.div>
                            );
                        })}
                    </div>
                </div>
            </section>

            {/* Section 5: Featured Courses (with Search & Category Filter) */}
            <section className="py-16 sm:py-24">
                <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                    <motion.div
                        initial={{ opacity: 0, y: 16 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true, amount: 0.2 }}
                        transition={{ duration: 0.45 }}
                    >
                        <SectionHeading
                            eyebrow="Featured Courses"
                            title="Explore Courses Built for"
                            highlight="Practical Mastery"
                            description="Filter by track category or search for a technology to view detailed syllabi and learning outcomes."
                        />
                    </motion.div>

                    {/* Search & Filter Toolbar */}
                    <div className="mt-10 flex flex-col gap-4 rounded-2xl border border-[#E5EAF2] bg-white p-4 shadow-sm sm:flex-row sm:items-center sm:justify-between">
                        <div className="relative w-full sm:max-w-xs">
                            <Search className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-[#64748B]" />
                            <Input
                                type="search"
                                value={courseSearch}
                                onChange={(e) =>
                                    setCourseSearch(e.target.value)
                                }
                                placeholder="Search Java, Flutter, SQL, AI..."
                                aria-label="Search featured courses"
                                className="h-10 rounded-xl border-[#E5EAF2] bg-[#F5F7FC] pl-10 text-sm text-[#111827] placeholder:text-[#94A3B8] focus:bg-white"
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
                                            ? 'bg-[#0070F8] text-white'
                                            : 'bg-[#F5F7FC] text-[#475569] hover:bg-[#EAF4FF] hover:text-[#0070F8]',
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
                                    initial={{ opacity: 0, y: 14 }}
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
                        <div className="mt-8 rounded-2xl border border-[#E5EAF2] bg-white p-10 text-center">
                            <p className="text-base font-semibold text-[#111827]">
                                No matching courses found
                            </p>
                            <p className="mt-1 text-sm text-[#64748B]">
                                Try clearing your search filter or browse the
                                full catalog.
                            </p>
                            <Button
                                type="button"
                                variant="outline"
                                onClick={() => {
                                    setCourseSearch('');
                                    setSelectedCategory('All');
                                }}
                                className="mt-4 rounded-xl border-[#E5EAF2]"
                            >
                                Reset Filters
                            </Button>
                        </div>
                    )}
                </div>
            </section>

            {/* Section 6: Why Learn With Dream2Dev? */}
            <section className="border-y border-[#E5EAF2] bg-white py-16 sm:py-24">
                <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                    <motion.div
                        initial={{ opacity: 0, y: 16 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true, amount: 0.2 }}
                        transition={{ duration: 0.45 }}
                    >
                        <SectionHeading
                            eyebrow="Why Dream2Dev"
                            title="Why Learn With"
                            highlight="Dream2Dev?"
                            description="Four core engineering principles that shape every lecture, exercise, and learning track."
                        />
                    </motion.div>

                    <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2">
                        {LEARNING_PRINCIPLES.map((item, idx) => (
                            <motion.div
                                key={item.number}
                                initial={{ opacity: 0, y: 16 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true, amount: 0.2 }}
                                transition={{
                                    duration: 0.38,
                                    delay: idx * 0.06,
                                }}
                                className="flex flex-col justify-between rounded-2xl border border-[#E5EAF2] bg-[#F5F7FC]/70 p-6 sm:p-8"
                            >
                                <div>
                                    <div className="flex items-center justify-between gap-4">
                                        <span className="inline-flex h-9 w-9 items-center justify-center rounded-lg bg-[#EAF4FF] text-xs font-bold text-[#0070F8]">
                                            {item.number}
                                        </span>
                                        <div className="flex items-center gap-2">
                                            {item.techs.map((t) => (
                                                <span
                                                    key={t.label}
                                                    title={t.label}
                                                    className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-[#E5EAF2] bg-white shadow-xs"
                                                >
                                                    <TechGlyph
                                                        tech={t.tech}
                                                        className="h-5 w-5"
                                                    />
                                                </span>
                                            ))}
                                        </div>
                                    </div>
                                    <h3 className="mt-5 text-xl font-bold text-[#111827]">
                                        {item.title}
                                    </h3>
                                    <p className="mt-2.5 text-sm leading-relaxed text-[#64748B]">
                                        {item.description}
                                    </p>
                                </div>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Section 7: Founder and Mentor */}
            <section className="py-16 sm:py-24">
                <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                    <div className="overflow-hidden rounded-3xl border border-[#E5EAF2] bg-white shadow-[0_12px_40px_-16px_rgba(15,23,42,0.08)]">
                        <div className="grid grid-cols-1 items-center lg:grid-cols-12">
                            {/* Left: Cutout in distinct composition */}
                            <motion.div
                                initial={{ opacity: 0, x: -16 }}
                                whileInView={{ opacity: 1, x: 0 }}
                                viewport={{ once: true, amount: 0.25 }}
                                transition={{ duration: 0.45 }}
                                className="relative flex items-end justify-center overflow-hidden bg-gradient-to-br from-[#EAF4FF] via-[#F5F7FC] to-white px-6 pt-10 lg:col-span-5 lg:h-full"
                            >
                                <div
                                    aria-hidden="true"
                                    className="absolute bottom-0 h-72 w-72 rounded-t-full bg-[#0070F8]/8"
                                />
                                <img
                                    src={FOUNDER_CUTOUT}
                                    alt={`${mentor.name || 'Siddhesh Thorat'}, Founder & Mentor at Dream2Dev`}
                                    loading="lazy"
                                    className="relative z-10 h-auto max-h-[380px] w-auto object-contain object-bottom drop-shadow-[0_14px_28px_rgba(13,13,27,0.14)]"
                                />
                            </motion.div>

                            {/* Right: Mentor Bio & Focus */}
                            <motion.div
                                initial={{ opacity: 0, x: 16 }}
                                whileInView={{ opacity: 1, x: 0 }}
                                viewport={{ once: true, amount: 0.25 }}
                                transition={{ duration: 0.45 }}
                                className="p-7 sm:p-10 lg:col-span-7 lg:p-12"
                            >
                                <span className="inline-flex items-center gap-2 rounded-full border border-[#0070F8]/15 bg-[#EAF4FF] px-3.5 py-1 text-xs font-semibold text-[#0070F8]">
                                    <Compass className="h-3.5 w-3.5" />
                                    Founder & Mentor – Dream2Dev
                                </span>

                                <h2 className="mt-4 text-2xl font-bold tracking-tight text-[#111827] sm:text-3xl">
                                    {mentor.name || 'Siddhesh Thorat'}
                                </h2>

                                <p className="mt-3 text-base font-medium text-[#0070F8]">
                                    &ldquo;Helping aspiring developers learn,
                                    build and grow through practical technology
                                    education.&rdquo;
                                </p>

                                <p className="mt-4 text-sm leading-relaxed text-[#64748B] sm:text-base">
                                    {mentor.biography ||
                                        'Teaching programming, mobile app development, data systems, and software engineering fundamentals with clarity and structured guidance.'}
                                </p>

                                <div className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-2">
                                    <div className="flex items-start gap-3 rounded-xl border border-[#E5EAF2] bg-[#F5F7FC] p-3.5">
                                        <Languages className="mt-0.5 h-4 w-4 shrink-0 text-[#0070F8]" />
                                        <div>
                                            <p className="text-xs font-bold text-[#111827]">
                                                Marathi + English Teaching
                                            </p>
                                            <p className="mt-0.5 text-xs text-[#64748B]">
                                                Clear bilingual explanations
                                                focused on concept clarity.
                                            </p>
                                        </div>
                                    </div>
                                    <div className="flex items-start gap-3 rounded-xl border border-[#E5EAF2] bg-[#F5F7FC] p-3.5">
                                        <Rocket className="mt-0.5 h-4 w-4 shrink-0 text-[#0070F8]" />
                                        <div>
                                            <p className="text-xs font-bold text-[#111827]">
                                                Engineering-First Focus
                                            </p>
                                            <p className="mt-0.5 text-xs text-[#64748B]">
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
                                        className="d2d-gradient-bg h-11 rounded-xl border-0 px-6 font-semibold text-white"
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
                                                className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-[#E5EAF2] bg-white text-[#475569] transition-colors hover:border-[#0070F8]/35 hover:text-[#0070F8]"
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
                                                className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-[#E5EAF2] bg-white text-[#475569] transition-colors hover:border-[#0070F8]/35 hover:text-[#0070F8]"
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
                                                className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-[#E5EAF2] bg-white text-[#475569] transition-colors hover:border-[#0070F8]/35 hover:text-[#0070F8]"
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

            {/* Section 8: YouTube and Learning Videos */}
            {featuredVideos.length > 0 && (
                <section className="border-y border-[#E5EAF2] bg-white py-16 sm:py-24">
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
                                className="shrink-0 rounded-xl border-[#E5EAF2] bg-white font-semibold text-[#111827] hover:border-[#0070F8]/40 hover:bg-[#EAF4FF] hover:text-[#0070F8]"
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
                            <div className="mt-10 overflow-hidden rounded-2xl border border-[#E5EAF2] bg-[#F5F7FC] lg:grid lg:grid-cols-12">
                                <button
                                    type="button"
                                    onClick={() =>
                                        setActiveVideo(spotlightVideo)
                                    }
                                    aria-label={`Play featured video: ${spotlightVideo.title}`}
                                    className="group relative aspect-video w-full overflow-hidden bg-[#0D0D1B] text-left lg:col-span-7"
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
                                    <div className="absolute inset-0 bg-[#0D0D1B]/35 transition-colors group-hover:bg-[#0D0D1B]/25" />
                                    <span className="d2d-gradient-bg absolute top-1/2 left-1/2 flex h-16 w-16 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full text-white shadow-xl transition-transform group-hover:scale-110">
                                        <Play className="ml-0.5 h-7 w-7 fill-current" />
                                    </span>
                                </button>

                                <div className="flex flex-col justify-center p-6 sm:p-8 lg:col-span-5">
                                    <span className="inline-flex w-fit rounded-full border border-[#0070F8]/20 bg-[#EAF4FF] px-3 py-1 text-xs font-semibold text-[#0070F8]">
                                        Featured Video •{' '}
                                        {spotlightVideo.category}
                                    </span>
                                    <h3 className="mt-4 text-xl font-bold text-[#111827] sm:text-2xl">
                                        {spotlightVideo.title}
                                    </h3>
                                    <p className="mt-3 text-sm leading-relaxed text-[#64748B]">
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
                                            className="rounded-xl border-[#E5EAF2] bg-white text-[#111827]"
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

            {/* Section 9: Learning Approach (Learn -> Build -> Grow) */}
            <section className="py-16 sm:py-24">
                <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                    <motion.div
                        initial={{ opacity: 0, y: 16 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true, amount: 0.2 }}
                        transition={{ duration: 0.45 }}
                    >
                        <SectionHeading
                            eyebrow="Learning Approach"
                            title="Learn → Build →"
                            highlight="Grow"
                            description="A clear three-step progression designed to turn curiosity into reliable engineering skill."
                        />
                    </motion.div>

                    <div className="relative mt-12 grid grid-cols-1 gap-6 md:grid-cols-3">
                        <div
                            aria-hidden="true"
                            className="absolute top-12 right-1/6 left-1/6 hidden h-px bg-gradient-to-r from-[#00B8F8]/40 via-[#0070F8]/50 to-[#00B8F8]/40 md:block"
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
                                    className="relative rounded-2xl border border-[#E5EAF2] bg-white p-6 shadow-sm sm:p-8"
                                >
                                    <div className="flex items-center justify-between">
                                        <span className="d2d-gradient-bg inline-flex h-12 w-12 items-center justify-center rounded-xl text-white shadow-sm">
                                            <Icon className="h-5 w-5" />
                                        </span>
                                        <span className="text-sm font-bold text-[#0070F8]">
                                            Step {item.step}
                                        </span>
                                    </div>
                                    <h3 className="mt-5 text-xl font-bold text-[#111827]">
                                        {item.title}
                                    </h3>
                                    <p className="mt-1 text-sm font-medium text-[#0070F8]">
                                        {item.subtitle}
                                    </p>
                                    <p className="mt-3 text-sm leading-relaxed text-[#64748B]">
                                        {item.description}
                                    </p>
                                </motion.div>
                            );
                        })}
                    </div>
                </div>
            </section>

            {/* Section 10: FAQ */}
            <section className="border-t border-[#E5EAF2] bg-white py-16 sm:py-24">
                <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
                    <SectionHeading
                        eyebrow="FAQ"
                        title="Frequently Asked"
                        highlight="Questions"
                        description="Answers to common questions about Dream2Dev learning tracks, teaching style, and enquiries."
                    />

                    <div className="mt-10 divide-y divide-[#E5EAF2] rounded-2xl border border-[#E5EAF2] bg-white">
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
                                        className="flex w-full items-center justify-between gap-4 py-4 text-left text-base font-semibold text-[#111827] transition-colors hover:text-[#0070F8]"
                                    >
                                        <span>{item.question}</span>
                                        <ChevronDown
                                            className={cn(
                                                'h-5 w-5 shrink-0 text-[#64748B] transition-transform duration-200',
                                                isOpen &&
                                                    'rotate-180 text-[#0070F8]',
                                            )}
                                        />
                                    </button>
                                    {isOpen && (
                                        <p className="pb-4 text-sm leading-relaxed text-[#64748B]">
                                            {item.answer}
                                        </p>
                                    )}
                                </div>
                            );
                        })}
                    </div>
                </div>
            </section>

            {/* Section 11: Final CTA */}
            <section className="py-16 sm:py-24">
                <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                    <div className="relative overflow-hidden rounded-3xl bg-[#0D0D1B] px-6 py-12 text-center text-white shadow-xl sm:px-12 sm:py-16">
                        <div
                            aria-hidden="true"
                            className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(0,184,248,0.22),transparent_55%),radial-gradient(circle_at_bottom_left,rgba(0,112,248,0.22),transparent_55%)]"
                        />
                        <div className="relative z-10 mx-auto max-w-2xl">
                            <h2 className="text-[clamp(1.75rem,4vw,2.65rem)] leading-tight font-bold tracking-tight text-white">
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
                                    className="d2d-gradient-bg h-12 rounded-xl border-0 px-8 font-semibold text-white shadow-md transition-opacity hover:opacity-95"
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
                                    className="h-12 rounded-xl border-white/20 bg-white/5 px-7 font-semibold text-white hover:bg-white/10"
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
