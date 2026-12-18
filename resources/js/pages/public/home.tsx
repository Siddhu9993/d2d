import { Link } from '@inertiajs/react';
import {
    ArrowRight,
    ChevronDown,
    Compass,
    ExternalLink,
    Instagram,
    Languages,
    Linkedin,
    Play,
    Rocket,
    Search,
    Youtube,
} from 'lucide-react';
import { motion } from 'motion/react';
import { useMemo, useState } from 'react';
import { StarfieldLayer } from '@/components/public/CosmicBackdrop';
import { CourseCard } from '@/components/public/CourseCard';
import { Orbital3DHero } from '@/components/public/Orbital3DHero';
import { Scroll3DStatement } from '@/components/public/Scroll3DStatement';
import { ScrollWordReveal } from '@/components/public/ScrollWordReveal';
import { SectionHeading } from '@/components/public/SectionHeading';
import { SeoHead } from '@/components/public/SeoHead';
import { TrackShowcaseCarousel } from '@/components/public/TrackShowcaseCarousel';
import { VideoCard } from '@/components/public/VideoCard';
import { VideoPlayerModal } from '@/components/public/VideoPlayerModal';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { PublicLayout } from '@/layouts/PublicLayout';
import { cn } from '@/lib/utils';
import { getYoutubeThumbnailUrl, isValidYoutubeUrl } from '@/lib/youtube';
import { buildWhatsAppUrl } from '@/components/public/WhatsAppFloatingButton';
import type {
    Course,
    Faq,
    MentorProfile,
    SiteSettings,
    Testimonial,
    YoutubeVideo,
} from '@/types';

type HomePageProps = {
    site: SiteSettings;
    mentor: MentorProfile;
    featuredCourses: Course[];
    allCourses: Course[];
    featuredVideos: YoutubeVideo[];
    testimonials?: Testimonial[];
    faqs?: Faq[];
};

const FOUNDER_CUTOUT = '/images/founder-siddhesh-cutout.png';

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

const METHODOLOGY_STEPS = [
    {
        step: '01',
        title: 'Understand Concepts',
        desc: 'Learn how languages, memory, and algorithms work beneath the syntax.',
    },
    {
        step: '02',
        title: 'Practice Programming',
        desc: 'Write clean logic consistently across structured coding exercises.',
    },
    {
        step: '03',
        title: 'Build Practical Projects',
        desc: 'Apply fundamentals to real-world software modules and applications.',
    },
    {
        step: '04',
        title: 'Solve Real-World Problems',
        desc: 'Strengthen debugging, data modeling, and architectural thinking.',
    },
    {
        step: '05',
        title: 'Receive Mentor Guidance',
        desc: 'Get direct clarity in Marathi + English from Siddhesh Thorat.',
    },
] as const;

export default function HomePage({
    site,
    mentor,
    featuredCourses,
    allCourses,
    featuredVideos,
    testimonials = [],
    faqs = [],
}: HomePageProps) {
    const activeFaqs = faqs.length > 0 ? faqs : FAQ_ITEMS;
    const whatsappHref = buildWhatsAppUrl(site.whatsapp_number);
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

            {/* 1. 3D Orbital Planet + Centered Cutout Hero (from demo.mp4) */}
            <Orbital3DHero />

            {/* 2. Scroll-Lit Word Reveal Statement + 3D Rotating Tech Cube (from demo.mp4) */}
            <Scroll3DStatement />

            {/* 3. Centered 3D Orbital Showcase Carousel (from demo.mp4) */}
            <section className="relative overflow-hidden border-b border-white/10 bg-[#050609] py-20 sm:py-24">
                <StarfieldLayer />
                <div className="relative z-10 mx-auto max-w-7xl px-4 text-center sm:px-6 lg:px-8">
                    <span className="inline-flex items-center rounded-full border border-white/15 bg-white/[0.04] px-4 py-1 text-xs font-medium text-slate-300">
                        Learning Tracks
                    </span>
                    <h2 className="mx-auto mt-5 max-w-3xl font-display text-[clamp(1.75rem,3.8vw,2.85rem)] leading-[1.13] font-bold tracking-[-0.025em] text-white">
                        <ScrollWordReveal
                            mode="scroll"
                            text="Tailored Learning Tracks to Drive Real Skills and Innovation"
                            highlightWords={['Real', 'Skills', 'Innovation']}
                            className="justify-center"
                        />
                    </h2>

                    <TrackShowcaseCarousel courses={allCourses} />
                </div>
            </section>

            {/* 4. Featured Courses Catalog with Search & Category Filters */}
            <section className="bg-[#080A17] py-16 sm:py-24">
                <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                    <div className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-end">
                        <SectionHeading
                            align="left"
                            eyebrow="Curriculum"
                            title="Explore Courses Built for"
                            highlight="Practical Mastery"
                            description="Filter by track category or search for a technology to explore syllabi, learning outcomes, and prerequisites."
                        />
                        <Button
                            asChild
                            variant="outline"
                            className="shrink-0 rounded-full border-white/15 bg-white/[0.04] font-semibold text-white hover:border-[#00B8F8]/50 hover:bg-[#151729] hover:text-[#00B8F8]"
                        >
                            <Link href="/courses">
                                View All {allCourses.length} Tracks
                                <ArrowRight className="ml-2 h-4 w-4" />
                            </Link>
                        </Button>
                    </div>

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

            {/* 5. Founder & Mentor Spotlight */}
            <section className="border-t border-white/10 bg-[#050609] py-16 sm:py-24">
                <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                    <div className="overflow-hidden rounded-3xl border border-white/10 bg-[#0e101c]/90 shadow-2xl">
                        <div className="grid grid-cols-1 items-center lg:grid-cols-12">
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

                            <motion.div
                                initial={{ opacity: 0, x: 16 }}
                                whileInView={{ opacity: 1, x: 0 }}
                                viewport={{ once: true, amount: 0.25 }}
                                transition={{ duration: 0.45 }}
                                className="p-7 sm:p-10 lg:col-span-7 lg:p-12"
                            >
                                <span className="inline-flex items-center gap-2 rounded-full border border-[#00B8F8]/30 bg-[#00B8F8]/10 px-3.5 py-1 text-xs font-semibold text-[#00B8F8]">
                                    <Compass className="h-3.5 w-3.5" />
                                    Founder &amp; Mentor – Dream2Dev
                                </span>

                                <h2 className="mt-4 font-display text-2xl font-bold tracking-[-0.025em] text-white sm:text-3xl">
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
                                        className="d2d-gradient-bg d2d-glow-sm h-11 rounded-full border-0 px-6 font-semibold text-white"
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
                                                className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/15 bg-white/[0.04] text-slate-300 transition-colors hover:border-[#00B8F8]/50 hover:text-[#00B8F8]"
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
                                                className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/15 bg-white/[0.04] text-slate-300 transition-colors hover:border-[#00B8F8]/50 hover:text-[#00B8F8]"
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
                                                className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/15 bg-white/[0.04] text-slate-300 transition-colors hover:border-[#00B8F8]/50 hover:text-[#00B8F8]"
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

            {/* 5b. Learning Methodology (5-Step) */}
            <section className="border-t border-white/10 bg-[#080A17] py-16 sm:py-24">
                <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                    <SectionHeading
                        eyebrow="Learning Methodology"
                        title="How You"
                        highlight="Learn, Build & Grow"
                        description="A structured, concept-first workflow designed to turn beginners into confident problem solvers."
                    />
                    <div className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-5">
                        {METHODOLOGY_STEPS.map((item) => (
                            <div
                                key={item.step}
                                className="d2d-glass-card rounded-2xl p-5"
                            >
                                <span className="font-mono text-xs font-bold text-[#00B8F8]">
                                    {item.step}
                                </span>
                                <h3 className="mt-2 text-base font-bold text-white">
                                    {item.title}
                                </h3>
                                <p className="mt-2 text-xs leading-relaxed text-slate-400">
                                    {item.desc}
                                </p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* 5c. Verified Student Testimonials (rendered only when published in DB) */}
            {testimonials.length > 0 && (
                <section className="border-t border-white/10 bg-[#050609] py-16 sm:py-24">
                    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                        <SectionHeading
                            eyebrow="Student Feedback"
                            title="What Learners"
                            highlight="Say"
                            description="Verified feedback shared by Dream2Dev learners."
                        />
                        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
                            {testimonials.map((t) => (
                                <div
                                    key={t.id}
                                    className="d2d-glass-card flex flex-col justify-between rounded-2xl p-6"
                                >
                                    <p className="text-sm leading-relaxed text-slate-300">
                                        &ldquo;{t.feedback}&rdquo;
                                    </p>
                                    <div className="mt-5 flex items-center gap-3 border-t border-white/10 pt-4">
                                        {t.avatar_url && (
                                            <img
                                                src={t.avatar_url}
                                                alt={t.name}
                                                loading="lazy"
                                                className="h-10 w-10 rounded-full object-cover"
                                            />
                                        )}
                                        <div>
                                            <p className="text-sm font-bold text-white">
                                                {t.name}
                                            </p>
                                            {(t.role_or_company ||
                                                t.course_title) && (
                                                <p className="text-xs text-[#00B8F8]">
                                                    {[
                                                        t.role_or_company,
                                                        t.course_title,
                                                    ]
                                                        .filter(Boolean)
                                                        .join(' • ')}
                                                </p>
                                            )}
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </section>
            )}

            {/* 6. YouTube & Learning Videos */}
            {featuredVideos.length > 0 && (
                <section className="border-t border-white/10 bg-[#080A17] py-16 sm:py-24">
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
                                className="shrink-0 rounded-full border-white/15 bg-white/[0.04] font-semibold text-white hover:border-[#00B8F8]/50 hover:text-[#00B8F8]"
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
                                            className="d2d-gradient-bg rounded-full border-0 font-semibold text-white"
                                        >
                                            <Play className="mr-2 h-4 w-4 fill-current" />
                                            Watch Lecture
                                        </Button>
                                        <Button
                                            asChild
                                            variant="outline"
                                            className="rounded-full border-white/15 bg-white/[0.04] text-white"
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

            {/* 7. FAQ */}
            <section className="border-t border-white/10 bg-[#050609] py-16 sm:py-24">
                <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
                    <SectionHeading
                        eyebrow="FAQ"
                        title="Frequently Asked"
                        highlight="Questions"
                        description="Answers to common questions about Dream2Dev learning tracks, teaching style, and enquiries."
                    />

                    <div className="mt-10 divide-y divide-white/10 rounded-2xl border border-white/10 bg-[#0e101c]/90">
                        {activeFaqs.map((item, idx) => {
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

            {/* 8. Final CTA */}
            <section className="bg-[#080A17] py-16 sm:py-24">
                <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                    <div className="relative overflow-hidden rounded-3xl border border-[#00B8F8]/25 bg-[#0e101c] px-6 py-12 text-center shadow-2xl sm:px-12 sm:py-16">
                        <div
                            aria-hidden="true"
                            className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(0,184,248,0.22),transparent_55%),radial-gradient(circle_at_bottom_left,rgba(0,112,248,0.22),transparent_55%)]"
                        />
                        <div className="relative z-10 mx-auto max-w-2xl">
                            <h2 className="font-display text-[clamp(1.75rem,4vw,2.65rem)] leading-[1.14] font-bold tracking-[-0.025em] text-white">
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
                                    className="d2d-gradient-bg d2d-glow-sm h-12 rounded-full border-0 px-8 font-semibold text-white transition-opacity hover:opacity-95"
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
                                    className="h-12 rounded-full border-white/15 bg-white/[0.04] px-7 font-semibold text-white hover:bg-white/10"
                                >
                                    <Link href="/courses">Browse Courses</Link>
                                </Button>
                                {whatsappHref && (
                                    <Button
                                        asChild
                                        size="lg"
                                        variant="outline"
                                        className="h-12 rounded-full border-emerald-400/40 bg-emerald-500/10 px-7 font-semibold text-emerald-300 hover:bg-emerald-500/20"
                                    >
                                        <a
                                            href={whatsappHref}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                        >
                                            Chat on WhatsApp
                                        </a>
                                    </Button>
                                )}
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
