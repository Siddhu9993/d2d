import { router } from '@inertiajs/react';
import { Search } from 'lucide-react';
import { useState, type FormEvent } from 'react';
import { AdminPagination } from '@/components/admin/AdminPagination';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { AdminLayout } from '@/layouts/AdminLayout';
import type { AdminActivityLogItem } from '@/types/auth';
import type { PaginatedData } from '@/types/dream2dev';

type ActivityLogsProps = {
    logs: PaginatedData<AdminActivityLogItem>;
    filters: {
        search: string;
        action: string;
        date_from: string;
        date_to: string;
    };
};

function formatDateTime(iso: string | null): string {
    if (!iso) {
        return '—';
    }

    const parsed = new Date(iso);
    if (Number.isNaN(parsed.getTime())) {
        return iso;
    }

    return parsed.toLocaleString();
}

export default function AdminActivityLogsPage({
    logs,
    filters,
}: ActivityLogsProps) {
    const [search, setSearch] = useState(filters.search);
    const [action, setAction] = useState(filters.action);
    const [dateFrom, setDateFrom] = useState(filters.date_from);
    const [dateTo, setDateTo] = useState(filters.date_to);

    const buildQuery = (overrides: Record<string, unknown> = {}) => {
        const next = {
            search,
            action,
            date_from: dateFrom,
            date_to: dateTo,
            ...overrides,
        };

        return Object.fromEntries(
            Object.entries(next).filter(([, v]) => v !== '' && v !== null),
        );
    };

    const handleFilter = (event: FormEvent<HTMLFormElement>) => {
        event.preventDefault();
        router.get('/admin/activity-logs', buildQuery(), {
            preserveState: true,
            preserveScroll: true,
        });
    };

    const handleReset = () => {
        setSearch('');
        setAction('');
        setDateFrom('');
        setDateTo('');
        router.get('/admin/activity-logs', {}, { preserveState: true });
    };

    return (
        <AdminLayout
            title="Activity Logs"
            heading="System Activity Logs"
            description="Read-only audit trail of administrator actions, authentication, and CMS updates"
        >
            <div className="space-y-6">
                <Card className="border-[#00B8F8]/20 bg-[#151729] text-white">
                    <CardContent className="pt-6">
                        <form
                            onSubmit={handleFilter}
                            className="grid gap-3 sm:grid-cols-2 lg:grid-cols-5"
                        >
                            <div className="space-y-1 lg:col-span-2">
                                <Label
                                    htmlFor="log-search"
                                    className="text-xs text-slate-300"
                                >
                                    Search Description, Action, or Admin Email
                                </Label>
                                <div className="relative">
                                    <Search className="pointer-events-none absolute top-1/2 left-3 h-3.5 w-3.5 -translate-y-1/2 text-slate-400" />
                                    <Input
                                        id="log-search"
                                        value={search}
                                        onChange={(e) =>
                                            setSearch(e.target.value)
                                        }
                                        placeholder="Filter logs..."
                                        className="h-9 border-[#00B8F8]/20 bg-[#0D0D1B] pl-8 text-xs text-white"
                                    />
                                </div>
                            </div>

                            <div className="space-y-1">
                                <Label
                                    htmlFor="log-action"
                                    className="text-xs text-slate-300"
                                >
                                    Action Prefix
                                </Label>
                                <Input
                                    id="log-action"
                                    value={action}
                                    onChange={(e) => setAction(e.target.value)}
                                    placeholder="e.g. course, enquiry, admin"
                                    className="h-9 border-[#00B8F8]/20 bg-[#0D0D1B] text-xs text-white"
                                />
                            </div>

                            <div className="space-y-1">
                                <Label
                                    htmlFor="log-from"
                                    className="text-xs text-slate-300"
                                >
                                    From Date
                                </Label>
                                <Input
                                    id="log-from"
                                    type="date"
                                    value={dateFrom}
                                    onChange={(e) =>
                                        setDateFrom(e.target.value)
                                    }
                                    className="h-9 border-[#00B8F8]/20 bg-[#0D0D1B] text-xs text-white"
                                />
                            </div>

                            <div className="space-y-1">
                                <Label
                                    htmlFor="log-to"
                                    className="text-xs text-slate-300"
                                >
                                    To Date
                                </Label>
                                <Input
                                    id="log-to"
                                    type="date"
                                    value={dateTo}
                                    onChange={(e) => setDateTo(e.target.value)}
                                    className="h-9 border-[#00B8F8]/20 bg-[#0D0D1B] text-xs text-white"
                                />
                            </div>

                            <div className="flex justify-end gap-2 sm:col-span-2 lg:col-span-5">
                                {(filters.search ||
                                    filters.action ||
                                    filters.date_from ||
                                    filters.date_to) && (
                                    <Button
                                        type="button"
                                        size="sm"
                                        variant="outline"
                                        onClick={handleReset}
                                        className="h-9 border-[#00B8F8]/20 bg-[#0D0D1B] text-xs text-slate-300"
                                    >
                                        Reset
                                    </Button>
                                )}
                                <Button
                                    type="submit"
                                    size="sm"
                                    className="h-9 bg-gradient-to-r from-[#00B8F8] to-[#0070F8] text-xs text-white"
                                >
                                    Apply Filters
                                </Button>
                            </div>
                        </form>
                    </CardContent>
                </Card>

                <Card className="border-[#00B8F8]/20 bg-[#151729] text-white">
                    <CardContent className="p-0 sm:p-6">
                        {logs.data.length === 0 ? (
                            <div className="p-8 text-center text-sm text-slate-400">
                                No activity log entries matched the current
                                filters.
                            </div>
                        ) : (
                            <>
                                <div className="divide-y divide-[#00B8F8]/10 px-4 sm:px-0">
                                    {logs.data.map((log) => (
                                        <div
                                            key={log.id}
                                            className="flex flex-col justify-between gap-2 py-3.5 text-xs sm:flex-row sm:items-center"
                                        >
                                            <div className="min-w-0 space-y-1">
                                                <div className="flex flex-wrap items-center gap-2">
                                                    <Badge className="border-[#00B8F8]/35 bg-[#0070F8]/15 font-mono text-[10px] text-[#00B8F8]">
                                                        {log.action}
                                                    </Badge>
                                                    <span className="font-medium text-white">
                                                        {log.description}
                                                    </span>
                                                </div>
                                                <p className="truncate text-slate-400">
                                                    {log.admin_email ??
                                                        'System / Public'}
                                                    {log.ip_address
                                                        ? ` • IP ${log.ip_address}`
                                                        : ''}
                                                </p>
                                            </div>
                                            <span className="shrink-0 text-[11px] text-slate-500">
                                                {formatDateTime(log.created_at)}
                                            </span>
                                        </div>
                                    ))}
                                </div>

                                <div className="px-4 pb-4 sm:px-0 sm:pb-0">
                                    <AdminPagination
                                        meta={logs.meta}
                                        onPageChange={(page) =>
                                            router.get(
                                                '/admin/activity-logs',
                                                buildQuery({ page }),
                                                {
                                                    preserveState: true,
                                                    preserveScroll: true,
                                                },
                                            )
                                        }
                                    />
                                </div>
                            </>
                        )}
                    </CardContent>
                </Card>
            </div>
        </AdminLayout>
    );
}
