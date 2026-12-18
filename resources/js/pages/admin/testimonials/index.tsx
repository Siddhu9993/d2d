import { router, useForm } from '@inertiajs/react';
import { Plus, Trash2 } from 'lucide-react';
import { useState, type FormEvent } from 'react';
import { AdminPagination } from '@/components/admin/AdminPagination';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Checkbox } from '@/components/ui/checkbox';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { AdminLayout } from '@/layouts/AdminLayout';
import type { PaginatedData, Testimonial } from '@/types';

type Props = {
    testimonials: PaginatedData<Testimonial>;
    filters: { search: string };
};

export default function AdminTestimonialsPage({ testimonials }: Props) {
    const [showCreate, setShowCreate] = useState(false);

    const form = useForm({
        name: '',
        role_or_company: '',
        course_title: '',
        feedback: '',
        avatar_url: '',
        is_published: true,
        is_featured: false,
        sort_order: 0,
    });

    const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        form.post('/admin/testimonials', {
            onSuccess: () => {
                form.reset();
                setShowCreate(false);
            },
        });
    };

    const handleDelete = (item: Testimonial) => {
        if (!window.confirm(`Delete testimonial from ${item.name}?`)) {
            return;
        }
        router.delete(`/admin/testimonials/${item.id}`);
    };

    return (
        <AdminLayout
            title="Testimonials"
            heading="Student Testimonials"
            description="Publish only genuine, verified learner feedback."
        >
            <div className="mb-6 flex items-center justify-between gap-4">
                <p className="text-sm text-slate-400">
                    Total: {testimonials.meta.total}
                </p>
                <Button
                    type="button"
                    onClick={() => setShowCreate((v) => !v)}
                    className="d2d-gradient-bg border-0 text-white"
                >
                    <Plus className="mr-2 h-4 w-4" />
                    Add Testimonial
                </Button>
            </div>

            {showCreate && (
                <form
                    onSubmit={handleSubmit}
                    className="mb-8 space-y-4 rounded-2xl border border-[#00B8F8]/25 bg-[#151729] p-6"
                >
                    <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
                        <div className="space-y-1.5">
                            <Label>Student Name</Label>
                            <Input
                                value={form.data.name}
                                onChange={(e) =>
                                    form.setData('name', e.target.value)
                                }
                                className="border-[#00B8F8]/20 bg-[#0D0D1B]"
                                required
                            />
                        </div>
                        <div className="space-y-1.5">
                            <Label>Role / College (Optional)</Label>
                            <Input
                                value={form.data.role_or_company}
                                onChange={(e) =>
                                    form.setData(
                                        'role_or_company',
                                        e.target.value,
                                    )
                                }
                                className="border-[#00B8F8]/20 bg-[#0D0D1B]"
                            />
                        </div>
                        <div className="space-y-1.5">
                            <Label>Course (Optional)</Label>
                            <Input
                                value={form.data.course_title}
                                onChange={(e) =>
                                    form.setData('course_title', e.target.value)
                                }
                                className="border-[#00B8F8]/20 bg-[#0D0D1B]"
                            />
                        </div>
                    </div>

                    <div className="space-y-1.5">
                        <Label>Verified Feedback</Label>
                        <Textarea
                            rows={3}
                            value={form.data.feedback}
                            onChange={(e) =>
                                form.setData('feedback', e.target.value)
                            }
                            className="border-[#00B8F8]/20 bg-[#0D0D1B]"
                            required
                        />
                    </div>

                    <div className="flex flex-wrap items-center gap-6">
                        <label className="flex items-center gap-2 text-sm text-slate-200">
                            <Checkbox
                                checked={form.data.is_published}
                                onCheckedChange={(v) =>
                                    form.setData('is_published', v === true)
                                }
                            />
                            Publish on website
                        </label>
                        <Button
                            type="submit"
                            disabled={form.processing}
                            className="d2d-gradient-bg border-0 text-white"
                        >
                            Save Testimonial
                        </Button>
                    </div>
                </form>
            )}

            <div className="space-y-4">
                {testimonials.data.map((item) => (
                    <div
                        key={item.id}
                        className="flex flex-col justify-between gap-4 rounded-2xl border border-[#00B8F8]/20 bg-[#151729] p-5 sm:flex-row sm:items-center"
                    >
                        <div className="min-w-0">
                            <div className="flex flex-wrap items-center gap-2">
                                <h3 className="font-bold text-white">
                                    {item.name}
                                </h3>
                                {item.course_title && (
                                    <Badge className="bg-[#0070F8]/20 text-[#00B8F8]">
                                        {item.course_title}
                                    </Badge>
                                )}
                                <Badge
                                    variant="outline"
                                    className="border-[#00B8F8]/30 text-slate-300"
                                >
                                    {item.is_published ? 'Published' : 'Draft'}
                                </Badge>
                            </div>
                            <p className="mt-2 text-sm text-slate-300">
                                &ldquo;{item.feedback}&rdquo;
                            </p>
                        </div>

                        <div className="flex shrink-0 items-center gap-2">
                            <Button
                                type="button"
                                variant="outline"
                                size="sm"
                                onClick={() =>
                                    router.put(
                                        `/admin/testimonials/${item.id}`,
                                        {
                                            ...item,
                                            is_published: !item.is_published,
                                        },
                                    )
                                }
                                className="border-[#00B8F8]/30 bg-[#0D0D1B] text-white"
                            >
                                {item.is_published ? 'Unpublish' : 'Publish'}
                            </Button>
                            <Button
                                type="button"
                                variant="outline"
                                size="icon"
                                onClick={() => handleDelete(item)}
                                className="border-red-500/30 bg-[#0D0D1B] text-red-400 hover:bg-red-950/30"
                            >
                                <Trash2 className="h-4 w-4" />
                            </Button>
                        </div>
                    </div>
                ))}

                {testimonials.data.length === 0 && (
                    <div className="rounded-2xl border border-[#00B8F8]/20 bg-[#151729] p-10 text-center text-sm text-slate-400">
                        No testimonials added yet.
                    </div>
                )}
            </div>

            <div className="mt-6">
                <AdminPagination
                    meta={testimonials.meta}
                    onPageChange={(page) =>
                        router.get(
                            '/admin/testimonials',
                            { page },
                            { preserveState: true, preserveScroll: true },
                        )
                    }
                />
            </div>
        </AdminLayout>
    );
}
