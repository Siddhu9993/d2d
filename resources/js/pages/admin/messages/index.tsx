import { router } from '@inertiajs/react';
import { Check, Eye, Trash2 } from 'lucide-react';
import { AdminPagination } from '@/components/admin/AdminPagination';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { AdminLayout } from '@/layouts/AdminLayout';
import type { ContactMessage, PaginatedData } from '@/types';

type Props = {
    messages: PaginatedData<ContactMessage>;
    statusCounts: Record<string, number>;
};

export default function AdminMessagesPage({ messages, statusCounts }: Props) {
    const handleDelete = (m: ContactMessage) => {
        if (!window.confirm(`Delete message from ${m.name}?`)) {
            return;
        }
        router.delete(`/admin/messages/${m.id}`);
    };

    return (
        <AdminLayout
            title="Contact Messages"
            heading="General Contact Messages"
            description="Review general messages submitted from the Contact page."
        >
            <div className="mb-6 flex flex-wrap gap-3 text-xs">
                <Badge className="bg-[#151729] text-white">
                    Total: {statusCounts.total ?? 0}
                </Badge>
                <Badge className="bg-amber-500/15 text-amber-300">
                    Unread: {statusCounts.unread ?? 0}
                </Badge>
                <Badge className="bg-emerald-500/15 text-emerald-300">
                    Resolved: {statusCounts.resolved ?? 0}
                </Badge>
            </div>

            <div className="space-y-4">
                {messages.data.map((item) => (
                    <div
                        key={item.id}
                        className="flex flex-col justify-between gap-4 rounded-2xl border border-[#00B8F8]/20 bg-[#151729] p-5 sm:flex-row sm:items-start"
                    >
                        <div className="min-w-0">
                            <div className="flex flex-wrap items-center gap-2">
                                <h3 className="font-bold text-white">
                                    {item.subject}
                                </h3>
                                <Badge className="bg-[#0070F8]/20 text-[#00B8F8]">
                                    {item.status}
                                </Badge>
                            </div>
                            <p className="mt-1 text-xs text-slate-400">
                                {item.name} • {item.email}
                                {item.phone ? ` • ${item.phone}` : ''}
                            </p>
                            <p className="mt-3 text-sm text-slate-300">
                                {item.message}
                            </p>
                        </div>

                        <div className="flex shrink-0 items-center gap-2">
                            {item.status === 'unread' && (
                                <Button
                                    type="button"
                                    size="sm"
                                    variant="outline"
                                    onClick={() =>
                                        router.patch(
                                            `/admin/messages/${item.id}/status`,
                                            { status: 'read' },
                                        )
                                    }
                                    className="border-[#00B8F8]/30 bg-[#0D0D1B] text-white"
                                >
                                    <Eye className="mr-1.5 h-3.5 w-3.5" />
                                    Mark Read
                                </Button>
                            )}
                            {item.status !== 'resolved' && (
                                <Button
                                    type="button"
                                    size="sm"
                                    variant="outline"
                                    onClick={() =>
                                        router.patch(
                                            `/admin/messages/${item.id}/status`,
                                            { status: 'resolved' },
                                        )
                                    }
                                    className="border-emerald-400/30 bg-[#0D0D1B] text-emerald-300"
                                >
                                    <Check className="mr-1.5 h-3.5 w-3.5" />
                                    Resolve
                                </Button>
                            )}
                            <Button
                                type="button"
                                size="icon"
                                variant="outline"
                                onClick={() => handleDelete(item)}
                                className="border-red-500/30 bg-[#0D0D1B] text-red-400"
                            >
                                <Trash2 className="h-4 w-4" />
                            </Button>
                        </div>
                    </div>
                ))}

                {messages.data.length === 0 && (
                    <div className="rounded-2xl border border-[#00B8F8]/20 bg-[#151729] p-10 text-center text-sm text-slate-400">
                        No contact messages yet.
                    </div>
                )}
            </div>

            <div className="mt-6">
                <AdminPagination
                    meta={messages.meta}
                    onPageChange={(page) =>
                        router.get(
                            '/admin/messages',
                            { page },
                            { preserveState: true, preserveScroll: true },
                        )
                    }
                />
            </div>
        </AdminLayout>
    );
}
