import { Link, useForm } from '@inertiajs/react';
import { ArrowLeft, Save } from 'lucide-react';
import { useState, type FormEvent } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Checkbox } from '@/components/ui/checkbox';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { AdminLayout } from '@/layouts/AdminLayout';
import type { Course, CourseDifficulty } from '@/types/dream2dev';

type CourseFormProps = {
    course: Course | null;
    nextSortOrder: number;
};

function linesToArray(text: string): string[] {
    return text
        .split('\n')
        .map((line) => line.trim())
        .filter((line) => line !== '');
}

function commaToArray(text: string): string[] {
    return text
        .split(',')
        .map((item) => item.trim())
        .filter((item) => item !== '');
}

export default function AdminCourseFormPage({
    course,
    nextSortOrder,
}: CourseFormProps) {
    const isEditing = course !== null;

    const [techText, setTechText] = useState(
        course?.technologies?.join(', ') ?? '',
    );
    const [syllabusText, setSyllabusText] = useState(
        course?.syllabus_summary?.join('\n') ?? '',
    );
    const [outcomesText, setOutcomesText] = useState(
        course?.learning_outcomes?.join('\n') ?? '',
    );
    const [prereqText, setPrereqText] = useState(
        course?.prerequisites?.join('\n') ?? '',
    );

    const { data, setData, post, processing, errors, transform } = useForm<{
        title: string;
        slug: string;
        category: string;
        description: string;
        difficulty: CourseDifficulty;
        technologies: string[];
        syllabus_summary: string[];
        learning_outcomes: string[];
        prerequisites: string[];
        duration: string;
        thumbnail_url: string;
        thumbnail_file: File | null;
        is_featured: boolean;
        is_published: boolean;
        sort_order: number;
        _method?: string;
    }>({
        title: course?.title ?? '',
        slug: course?.slug ?? '',
        category: course?.category ?? '',
        description: course?.description ?? '',
        difficulty: course?.difficulty ?? 'Beginner',
        technologies: course?.technologies ?? [],
        syllabus_summary: course?.syllabus_summary ?? [],
        learning_outcomes: course?.learning_outcomes ?? [],
        prerequisites: course?.prerequisites ?? [],
        duration: course?.duration ?? '',
        thumbnail_url: course?.thumbnail_url ?? '',
        thumbnail_file: null,
        is_featured: course?.is_featured ?? false,
        is_published: course?.is_published ?? true,
        sort_order: course?.sort_order ?? nextSortOrder,
    });

    const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
        event.preventDefault();

        transform((current) => ({
            ...current,
            technologies: commaToArray(techText),
            syllabus_summary: linesToArray(syllabusText),
            learning_outcomes: linesToArray(outcomesText),
            prerequisites: linesToArray(prereqText),
            ...(isEditing ? { _method: 'put' } : {}),
        }));

        post(isEditing ? `/admin/courses/${course.id}` : '/admin/courses', {
            forceFormData: true,
        });
    };

    return (
        <AdminLayout
            title={isEditing ? `Edit ${course.title}` : 'Create Course'}
            heading={
                isEditing ? `Edit Course: ${course.title}` : 'Create New Course'
            }
            description="Manage curriculum details, slug, outcomes, prerequisites, and publication state"
        >
            <div className="space-y-6">
                <Link
                    href="/admin/courses"
                    className="inline-flex items-center gap-1.5 text-xs font-medium text-[#00B8F8] hover:underline"
                >
                    <ArrowLeft className="h-3.5 w-3.5" />
                    Back to Courses
                </Link>

                <form onSubmit={handleSubmit} className="space-y-6" noValidate>
                    <Card className="border-[#00B8F8]/20 bg-[#151729] text-white">
                        <CardHeader>
                            <CardTitle className="text-base text-white">
                                Core Course Information
                            </CardTitle>
                        </CardHeader>
                        <CardContent className="grid gap-4 sm:grid-cols-2">
                            <div className="space-y-1.5">
                                <Label htmlFor="course-title">
                                    Course Title
                                </Label>
                                <Input
                                    id="course-title"
                                    value={data.title}
                                    onChange={(e) =>
                                        setData('title', e.target.value)
                                    }
                                    aria-invalid={Boolean(errors.title)}
                                    className="border-[#00B8F8]/25 bg-[#0D0D1B] text-white"
                                />
                                {errors.title && (
                                    <p className="text-xs text-red-400">
                                        {errors.title}
                                    </p>
                                )}
                            </div>

                            <div className="space-y-1.5">
                                <Label htmlFor="course-slug">
                                    URL Slug (auto-generated if blank)
                                </Label>
                                <Input
                                    id="course-slug"
                                    value={data.slug}
                                    onChange={(e) =>
                                        setData('slug', e.target.value)
                                    }
                                    placeholder="e.g. java-fundamentals"
                                    aria-invalid={Boolean(errors.slug)}
                                    className="border-[#00B8F8]/25 bg-[#0D0D1B] font-mono text-xs text-white"
                                />
                                {errors.slug && (
                                    <p className="text-xs text-red-400">
                                        {errors.slug}
                                    </p>
                                )}
                            </div>

                            <div className="space-y-1.5">
                                <Label htmlFor="course-category">
                                    Category
                                </Label>
                                <Input
                                    id="course-category"
                                    value={data.category}
                                    onChange={(e) =>
                                        setData('category', e.target.value)
                                    }
                                    placeholder="e.g. Core Programming"
                                    aria-invalid={Boolean(errors.category)}
                                    className="border-[#00B8F8]/25 bg-[#0D0D1B] text-white"
                                />
                                {errors.category && (
                                    <p className="text-xs text-red-400">
                                        {errors.category}
                                    </p>
                                )}
                            </div>

                            <div className="grid grid-cols-2 gap-3">
                                <div className="space-y-1.5">
                                    <Label htmlFor="course-difficulty">
                                        Difficulty
                                    </Label>
                                    <select
                                        id="course-difficulty"
                                        value={data.difficulty}
                                        onChange={(e) =>
                                            setData(
                                                'difficulty',
                                                e.target
                                                    .value as CourseDifficulty,
                                            )
                                        }
                                        className="h-9 w-full rounded-md border border-[#00B8F8]/25 bg-[#0D0D1B] px-3 text-sm text-white"
                                    >
                                        <option value="Beginner">
                                            Beginner
                                        </option>
                                        <option value="Intermediate">
                                            Intermediate
                                        </option>
                                        <option value="Advanced">
                                            Advanced
                                        </option>
                                    </select>
                                    {errors.difficulty && (
                                        <p className="text-xs text-red-400">
                                            {errors.difficulty}
                                        </p>
                                    )}
                                </div>

                                <div className="space-y-1.5">
                                    <Label htmlFor="course-order">
                                        Display Order
                                    </Label>
                                    <Input
                                        id="course-order"
                                        type="number"
                                        min={0}
                                        max={9999}
                                        value={data.sort_order}
                                        onChange={(e) =>
                                            setData(
                                                'sort_order',
                                                Number(e.target.value) || 0,
                                            )
                                        }
                                        className="border-[#00B8F8]/25 bg-[#0D0D1B] text-white"
                                    />
                                    {errors.sort_order && (
                                        <p className="text-xs text-red-400">
                                            {errors.sort_order}
                                        </p>
                                    )}
                                </div>
                            </div>

                            <div className="space-y-1.5 sm:col-span-2">
                                <Label htmlFor="course-description">
                                    Description
                                </Label>
                                <Textarea
                                    id="course-description"
                                    rows={4}
                                    value={data.description}
                                    onChange={(e) =>
                                        setData('description', e.target.value)
                                    }
                                    aria-invalid={Boolean(errors.description)}
                                    className="border-[#00B8F8]/25 bg-[#0D0D1B] text-white"
                                />
                                {errors.description && (
                                    <p className="text-xs text-red-400">
                                        {errors.description}
                                    </p>
                                )}
                            </div>
                        </CardContent>
                    </Card>

                    <Card className="border-[#00B8F8]/20 bg-[#151729] text-white">
                        <CardHeader>
                            <CardTitle className="text-base text-white">
                                Curriculum, Outcomes & Media
                            </CardTitle>
                        </CardHeader>
                        <CardContent className="grid gap-4 sm:grid-cols-2">
                            <div className="space-y-1.5 sm:col-span-2">
                                <Label htmlFor="course-tech">
                                    Technologies (comma-separated)
                                </Label>
                                <Input
                                    id="course-tech"
                                    value={techText}
                                    onChange={(e) =>
                                        setTechText(e.target.value)
                                    }
                                    placeholder="Java, OOP, Collections, File I/O"
                                    className="border-[#00B8F8]/25 bg-[#0D0D1B] text-white"
                                />
                                {errors.technologies && (
                                    <p className="text-xs text-red-400">
                                        {errors.technologies}
                                    </p>
                                )}
                            </div>

                            <div className="space-y-1.5 sm:col-span-2">
                                <Label htmlFor="course-syllabus">
                                    Syllabus Summary (one topic per line)
                                </Label>
                                <Textarea
                                    id="course-syllabus"
                                    rows={4}
                                    value={syllabusText}
                                    onChange={(e) =>
                                        setSyllabusText(e.target.value)
                                    }
                                    className="border-[#00B8F8]/25 bg-[#0D0D1B] text-white"
                                />
                                {errors.syllabus_summary && (
                                    <p className="text-xs text-red-400">
                                        {errors.syllabus_summary}
                                    </p>
                                )}
                            </div>

                            <div className="space-y-1.5">
                                <Label htmlFor="course-outcomes">
                                    Learning Outcomes (one per line)
                                </Label>
                                <Textarea
                                    id="course-outcomes"
                                    rows={4}
                                    value={outcomesText}
                                    onChange={(e) =>
                                        setOutcomesText(e.target.value)
                                    }
                                    className="border-[#00B8F8]/25 bg-[#0D0D1B] text-white"
                                />
                            </div>

                            <div className="space-y-1.5">
                                <Label htmlFor="course-prereq">
                                    Prerequisites (one per line)
                                </Label>
                                <Textarea
                                    id="course-prereq"
                                    rows={4}
                                    value={prereqText}
                                    onChange={(e) =>
                                        setPrereqText(e.target.value)
                                    }
                                    className="border-[#00B8F8]/25 bg-[#0D0D1B] text-white"
                                />
                            </div>

                            <div className="space-y-1.5">
                                <Label htmlFor="course-thumb-url">
                                    Thumbnail URL (Optional)
                                </Label>
                                <Input
                                    id="course-thumb-url"
                                    value={data.thumbnail_url}
                                    onChange={(e) =>
                                        setData('thumbnail_url', e.target.value)
                                    }
                                    placeholder="/storage/uploads/courses/... or https://..."
                                    className="border-[#00B8F8]/25 bg-[#0D0D1B] text-white"
                                />
                                {errors.thumbnail_url && (
                                    <p className="text-xs text-red-400">
                                        {errors.thumbnail_url}
                                    </p>
                                )}
                            </div>

                            <div className="space-y-1.5">
                                <Label htmlFor="course-thumb-file">
                                    Or Upload Thumbnail (JPG, PNG, WEBP, max
                                    2MB)
                                </Label>
                                <Input
                                    id="course-thumb-file"
                                    type="file"
                                    accept="image/jpeg,image/png,image/webp"
                                    onChange={(e) =>
                                        setData(
                                            'thumbnail_file',
                                            e.target.files?.[0] ?? null,
                                        )
                                    }
                                    className="border-[#00B8F8]/25 bg-[#0D0D1B] text-xs text-slate-300"
                                />
                                {errors.thumbnail_file && (
                                    <p className="text-xs text-red-400">
                                        {errors.thumbnail_file}
                                    </p>
                                )}
                            </div>

                            <div className="flex flex-wrap gap-6 pt-2 sm:col-span-2">
                                <label className="inline-flex cursor-pointer items-center gap-2.5 text-sm text-slate-200">
                                    <Checkbox
                                        checked={data.is_published}
                                        onCheckedChange={(checked) =>
                                            setData(
                                                'is_published',
                                                checked === true,
                                            )
                                        }
                                    />
                                    <span>
                                        Published (visible on public website)
                                    </span>
                                </label>

                                <label className="inline-flex cursor-pointer items-center gap-2.5 text-sm text-slate-200">
                                    <Checkbox
                                        checked={data.is_featured}
                                        onCheckedChange={(checked) =>
                                            setData(
                                                'is_featured',
                                                checked === true,
                                            )
                                        }
                                    />
                                    <span>Featured on homepage</span>
                                </label>
                            </div>
                        </CardContent>
                    </Card>

                    <div className="flex justify-end gap-3">
                        <Button
                            asChild
                            type="button"
                            variant="outline"
                            className="border-[#00B8F8]/25 bg-[#151729] text-slate-200"
                        >
                            <Link href="/admin/courses">Cancel</Link>
                        </Button>
                        <Button
                            type="submit"
                            disabled={processing}
                            className="bg-gradient-to-r from-[#00B8F8] to-[#0070F8] text-white"
                        >
                            <Save className="mr-1.5 h-4 w-4" />
                            {processing
                                ? 'Saving...'
                                : isEditing
                                  ? 'Save Changes'
                                  : 'Create Course'}
                        </Button>
                    </div>
                </form>
            </div>
        </AdminLayout>
    );
}
