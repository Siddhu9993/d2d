import { Link } from '@inertiajs/react';
import { ArrowRight, Search, SlidersHorizontal, X } from 'lucide-react';
import { useMemo, useState } from 'react';
import { CourseCard } from '@/components/public/CourseCard';
import { SectionHeading } from '@/components/public/SectionHeading';
import { SeoHead } from '@/components/public/SeoHead';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { PublicLayout } from '@/layouts/PublicLayout';
import { cn } from '@/lib/utils';
import type { Course, CourseDifficulty } from '@/types';

type CoursesIndexProps = {
    courses: Course[];
    categories: string[];
};

const DIFFICULTIES: Array<'All' | CourseDifficulty> = [
    'All',
    'Beginner',
    'Intermediate',
    'Advanced',
];

export default function CoursesIndexPage({
    courses,
    categories,
}: CoursesIndexProps) {
    const [searchQuery, setSearchQuery] = useState('');
    const [selectedCategory, setSelectedCategory] = useState<string>('All');
    const [selectedDifficulty, setSelectedDifficulty] = useState<
        'All' | CourseDifficulty
    >('All');

    const filteredCourses = useMemo(() => {
        const q = searchQuery.trim().toLowerCase();

        return courses.filter((course) => {
            if (
                selectedCategory !== 'All' &&
                course.category !== selectedCategory
            ) {
                return false;
            }

            if (
                selectedDifficulty !== 'All' &&
                course.difficulty !== selectedDifficulty
            ) {
                return false;
            }

            if (q === '') {
                return true;
            }

            return (
                course.title.toLowerCase().includes(q) ||
                course.description.toLowerCase().includes(q) ||
                course.category.toLowerCase().includes(q) ||
                course.technologies.some((t) => t.toLowerCase().includes(q))
            );
        });
    }, [courses, searchQuery, selectedCategory, selectedDifficulty]);

    const hasActiveFilters =
        searchQuery !== '' ||
        selectedCategory !== 'All' ||
        selectedDifficulty !== 'All';

    return (
        <PublicLayout>
            <SeoHead
                title="Courses & Learning Tracks"
                description="Explore structured Dream2Dev programming and technology courses across Java, C/C++, DSA, Flutter, SQL, Data Analytics, Data Science, AI, and System Design."
                path="/courses"
            />

            <section className="bg-[#050609] pt-12 pb-20 sm:pt-18 sm:pb-24">
                <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                    <SectionHeading
                        eyebrow="Courses & Learning Tracks"
                        title="Structured Courses Built for"
                        highlight="Real Skills"
                        description="Search by technology, filter by track category, or choose your difficulty level to inspect full course syllabi."
                    />

                    <div className="mt-10 rounded-2xl border border-white/10 bg-[#0e101c]/90 p-5 backdrop-blur-md sm:p-6">
                        <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
                            <div className="relative w-full lg:max-w-md">
                                <Search className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-slate-400" />
                                <Input
                                    type="search"
                                    value={searchQuery}
                                    onChange={(e) =>
                                        setSearchQuery(e.target.value)
                                    }
                                    placeholder="Search Java, C++, Flutter, SQL, AI..."
                                    aria-label="Search courses"
                                    className="h-11 rounded-xl border-white/10 bg-[#050609] pl-10 text-sm text-white placeholder:text-slate-500"
                                />
                            </div>

                            <div className="flex flex-wrap items-center gap-2">
                                <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-400">
                                    <SlidersHorizontal className="h-3.5 w-3.5" />
                                    Level:
                                </span>
                                {DIFFICULTIES.map((diff) => (
                                    <button
                                        key={diff}
                                        type="button"
                                        onClick={() =>
                                            setSelectedDifficulty(diff)
                                        }
                                        className={cn(
                                            'rounded-lg px-3 py-1.5 text-xs font-semibold transition-colors',
                                            selectedDifficulty === diff
                                                ? 'd2d-gradient-bg text-white'
                                                : 'bg-white/[0.05] text-slate-300 hover:bg-white/10 hover:text-[#00B8F8]',
                                        )}
                                    >
                                        {diff}
                                    </button>
                                ))}
                            </div>
                        </div>

                        <div className="mt-4 flex flex-wrap items-center gap-2 border-t border-white/10 pt-4">
                            {['All', ...categories].map((category) => (
                                <button
                                    key={category}
                                    type="button"
                                    onClick={() =>
                                        setSelectedCategory(category)
                                    }
                                    className={cn(
                                        'rounded-lg px-3 py-1.5 text-xs font-semibold transition-colors',
                                        selectedCategory === category
                                            ? 'bg-white text-[#050609]'
                                            : 'bg-white/[0.05] text-slate-300 hover:bg-white/10 hover:text-[#00B8F8]',
                                    )}
                                >
                                    {category}
                                </button>
                            ))}

                            {hasActiveFilters && (
                                <button
                                    type="button"
                                    onClick={() => {
                                        setSearchQuery('');
                                        setSelectedCategory('All');
                                        setSelectedDifficulty('All');
                                    }}
                                    className="ml-auto inline-flex items-center gap-1 text-xs font-semibold text-[#00B8F8] hover:underline"
                                >
                                    <X className="h-3.5 w-3.5" />
                                    Clear Filters
                                </button>
                            )}
                        </div>
                    </div>

                    {filteredCourses.length > 0 ? (
                        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
                            {filteredCourses.map((course) => (
                                <CourseCard key={course.id} course={course} />
                            ))}
                        </div>
                    ) : (
                        <div className="mt-10 rounded-2xl border border-white/10 bg-[#0e101c] p-12 text-center">
                            <h2 className="text-lg font-bold text-white">
                                No courses match your current filters
                            </h2>
                            <p className="mt-2 text-sm text-slate-400">
                                Try adjusting your search term or resetting the
                                category and difficulty filters.
                            </p>
                            <Button
                                type="button"
                                variant="outline"
                                onClick={() => {
                                    setSearchQuery('');
                                    setSelectedCategory('All');
                                    setSelectedDifficulty('All');
                                }}
                                className="mt-5 rounded-xl border-white/15 bg-white/5 text-white"
                            >
                                Show All Courses
                            </Button>
                        </div>
                    )}

                    <div className="d2d-glass-card mt-16 flex flex-col items-center justify-between gap-6 rounded-2xl p-7 sm:flex-row sm:p-9">
                        <div>
                            <h2 className="text-xl font-bold text-white">
                                Not sure which track fits your goals?
                            </h2>
                            <p className="mt-1 text-sm text-slate-400">
                                Share your background and learning goals via our
                                student enquiry form.
                            </p>
                        </div>
                        <Button
                            asChild
                            className="d2d-gradient-bg shrink-0 rounded-xl border-0 px-6 font-semibold text-white"
                        >
                            <Link href="/contact">
                                Enquire About a Track
                                <ArrowRight className="ml-2 h-4 w-4" />
                            </Link>
                        </Button>
                    </div>
                </div>
            </section>
        </PublicLayout>
    );
}
