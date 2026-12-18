import { router, useForm } from '@inertiajs/react';
import { Plus, Trash2 } from 'lucide-react';
import { useState, type FormEvent } from 'react';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Checkbox } from '@/components/ui/checkbox';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { AdminLayout } from '@/layouts/AdminLayout';
import type { Faq, PaginatedData } from '@/types';

type Props = {
    faqs: PaginatedData<Faq>;
};

export default function AdminFaqsPage({ faqs }: Props) {
    const [showCreate, setShowCreate] = useState(false);

    const form = useForm({
        question: '',
        answer: '',
        category: 'General',
        is_published: true,
        sort_order: faqs.meta.total + 1,
    });

    const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        form.post('/admin/faqs', {
            onSuccess: () => {
                form.reset('question', 'answer');
                setShowCreate(false);
            },
        });
    };

    const handleDelete = (faq: Faq) => {
        if (!window.confirm('Delete this FAQ?')) {
            return;
        }
        router.delete(`/admin/faqs/${faq.id}`);
    };

    return (
        <AdminLayout
            title="FAQs"
            heading="FAQ Management"
            description="Manage frequently asked questions displayed on the public website."
        >
            <div className="mb-6 flex items-center justify-between gap-4">
                <p className="text-sm text-slate-400">
                    Total FAQs: {faqs.meta.total}
                </p>
                <Button
                    type="button"
                    onClick={() => setShowCreate((v) => !v)}
                    className="d2d-gradient-bg border-0 text-white"
                >
                    <Plus className="mr-2 h-4 w-4" />
                    Add FAQ
                </Button>
            </div>

            {showCreate && (
                <form
                    onSubmit={handleSubmit}
                    className="mb-8 space-y-4 rounded-2xl border border-[#00B8F8]/25 bg-[#151729] p-6"
                >
                    <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
                        <div className="space-y-1.5 sm:col-span-2">
                            <Label>Question</Label>
                            <Input
                                value={form.data.question}
                                onChange={(e) =>
                                    form.setData('question', e.target.value)
                                }
                                className="border-[#00B8F8]/20 bg-[#0D0D1B]"
                                required
                            />
                        </div>
                        <div className="space-y-1.5">
                            <Label>Category</Label>
                            <Input
                                value={form.data.category}
                                onChange={(e) =>
                                    form.setData('category', e.target.value)
                                }
                                className="border-[#00B8F8]/20 bg-[#0D0D1B]"
                                required
                            />
                        </div>
                    </div>

                    <div className="space-y-1.5">
                        <Label>Answer</Label>
                        <Textarea
                            rows={3}
                            value={form.data.answer}
                            onChange={(e) =>
                                form.setData('answer', e.target.value)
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
                            Published
                        </label>
                        <Button
                            type="submit"
                            disabled={form.processing}
                            className="d2d-gradient-bg border-0 text-white"
                        >
                            Save FAQ
                        </Button>
                    </div>
                </form>
            )}

            <div className="space-y-3">
                {faqs.data.map((faq) => (
                    <div
                        key={faq.id}
                        className="flex flex-col justify-between gap-4 rounded-2xl border border-[#00B8F8]/20 bg-[#151729] p-5 sm:flex-row sm:items-start"
                    >
                        <div className="min-w-0">
                            <div className="flex flex-wrap items-center gap-2">
                                <Badge className="bg-[#0070F8]/20 text-[#00B8F8]">
                                    {faq.category}
                                </Badge>
                                <Badge
                                    variant="outline"
                                    className="border-[#00B8F8]/30 text-slate-300"
                                >
                                    {faq.is_published ? 'Published' : 'Hidden'}
                                </Badge>
                            </div>
                            <h3 className="mt-2 font-bold text-white">
                                {faq.question}
                            </h3>
                            <p className="mt-1.5 text-sm text-slate-300">
                                {faq.answer}
                            </p>
                        </div>

                        <div className="flex shrink-0 items-center gap-2">
                            <Button
                                type="button"
                                variant="outline"
                                size="sm"
                                onClick={() =>
                                    router.put(`/admin/faqs/${faq.id}`, {
                                        ...faq,
                                        is_published: !faq.is_published,
                                    })
                                }
                                className="border-[#00B8F8]/30 bg-[#0D0D1B] text-white"
                            >
                                {faq.is_published ? 'Hide' : 'Publish'}
                            </Button>
                            <Button
                                type="button"
                                variant="outline"
                                size="icon"
                                onClick={() => handleDelete(faq)}
                                className="border-red-500/30 bg-[#0D0D1B] text-red-400 hover:bg-red-950/30"
                            >
                                <Trash2 className="h-4 w-4" />
                            </Button>
                        </div>
                    </div>
                ))}
            </div>
        </AdminLayout>
    );
}
