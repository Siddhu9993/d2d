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
                course.technologies.some((tech) =>
                    tech.toLowerCase().includes(q),
                )
            );
        });
    }, [courses, searchQuery, selectedCategory, selectedDifficulty]);

    const hasActiveFilters =
        searchQuery.trim() !== '' ||
        selectedCategory !== 'All' ||
        selectedDifficulty !== 'All';

    const resetFilters = () => {
        setSearchQuery('');
        setSelectedCategory('All');
        setSelectedDifficulty('All');
    };

    return (
        <PublicLayout>
            <SeoHead
                title="Courses"
                description="Explore structured Dream2Dev courses across Core Programming, Mobile Development, Databases, Data Analytics, and AI."
                path="/courses"
            />

            <section className="pt-12 pb-10 sm:pt-20 sm:pb-12">
                <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                    <SectionHeading
                        eyebrow="Course Catalog"
                        title="Structured Tracks for"
                        highlight="Every Stage"
                        description="Explore all 9 foundational and advanced tracks covering programming languages, DSA, mobile development, databases, analytics, AI, and system design."
                    />

                    {/* Filter Controls */}
                    <div className="mt-10 rounded-2xl border border-[#00B8F8]/20 bg-[#151729] p-4 sm:mt-12 sm:p-6">
                        <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
                            <div className="relative min-w-0 flex-1 lg:max-w-md">
                                <Search className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-slate-400" />
                                <Input
                                    type="search"
                                    aria-label="Search courses"
                                    placeholder="Search courses or technologies..."
                                    value={searchQuery}
                                    onChange={(e) =>
                                        setSearchQuery(e.target.value)
                                    }
                                    className="h-11 w-full border-[#00B8F8]/25 bg-[#0D0D1B] pl-10 text-white placeholder:text-slate-500"
                                />
                            </div>

                            <div className="flex flex-wrap items-center gap-2">
                                <span className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-400">
                                    <SlidersHorizontal className="h-3.5 w-3.5 text-[#00B8F8]" />
                                    Difficulty:
                                </span>
                                {DIFFICULTIES.map((level) => (
                                    <button
                                        key={level}
                                        type="button"
                                        onClick={() =>
                                            setSelectedDifficulty(level)
                                        }
                                        className={cn(
                                            'rounded-lg px-3 py-1.5 text-xs font-semibold transition-colors',
                                            selectedDifficulty === level
                                                ? 'd2d-gradient-bg text-white'
                                                : 'border border-[#00B8F8]/20 bg-[#0D0D1B] text-slate-300 hover:border-[#00B8F8]/50 hover:text-white',
                                        )}
                                    >
                                        {level}
                                    </button>
                                ))}
                            </div>
                        </div>

                        <div className="mt-4 flex flex-wrap items-center gap-2 border-t border-[#00B8F8]/15 pt-4">
                            {['All', ...categories].map((category) => (
                                <button
                                    key={category}
                                    type="button"
                                    onClick={() =>
                                        setSelectedCategory(category)
                                    }
                                    className={cn(
                                        'rounded-full px-3 py-1.5 text-xs font-medium transition-colors sm:px-3.5',
                                        selectedCategory === category
                                            ? 'border border-[#00B8F8]/60 bg-[#1D2340] text-[#00B8F8]'
                                            : 'border border-[#00B8F8]/15 bg-[#0D0D1B] text-slate-300 hover:border-[#00B8F8]/40 hover:text-white',
                                    )}
                                >
                                    {category}
                                </button>
                            ))}

                            {hasActiveFilters && (
                                <button
                                    type="button"
                                    onClick={resetFilters}
                                    className="inline-flex items-center gap-1 px-2 py-1 text-xs font-semibold text-[#00B8F8] hover:underline sm:ml-auto"
                                >
                                    <X className="h-3.5 w-3.5" />
                                    Reset filters
                                </button>
                            )}
                        </div>
                    </div>
                </div>
            </section>

            <section className="pb-20 sm:pb-24">
                <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                    {filteredCourses.length > 0 ? (
                        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
                            {filteredCourses.map((course) => (
                                <CourseCard key={course.id} course={course} />
                            ))}
                        </div>
                    ) : (
                        <div className="rounded-2xl border border-[#00B8F8]/20 bg-[#151729] p-8 text-center sm:p-12">
                            <p className="text-lg font-semibold text-white">
                                No courses match your current filters.
                            </p>
                            <p className="mt-2 text-sm text-slate-300">
                                Clear your search or switch categories to view
                                all available tracks.
                            </p>
                            <Button
                                type="button"
                                onClick={resetFilters}
                                className="d2d-gradient-bg mt-6 border-0 font-semibold text-white"
                            >
                                Show All Courses
                            </Button>
                        </div>
                    )}

                    <div className="mt-12 rounded-3xl border border-[#00B8F8]/25 bg-[#151729] p-6 text-center sm:mt-16 sm:p-10">
                        <h2 className="text-xl font-bold text-white sm:text-2xl">
                            Unsure Which Track Fits Your Goals?
                        </h2>
                        <p className="mx-auto mt-2.5 max-w-xl text-sm text-slate-300">
                            Reach out through the student enquiry form and share
                            your current background for course guidance.
                        </p>
                        <Button
                            asChild
                            size="lg"
                            className="d2d-gradient-bg mt-6 w-full border-0 font-semibold text-white sm:w-auto"
                        >
                            <Link href="/contact">
                                Ask for Guidance
                                <ArrowRight className="ml-2 h-4 w-4" />
                            </Link>
                        </Button>
                    </div>
                </div>
            </section>
        </PublicLayout>
    );
}
