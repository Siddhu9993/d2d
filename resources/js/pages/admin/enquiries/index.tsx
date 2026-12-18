import { Link, router, usePage } from '@inertiajs/react';
import { Archive, ArchiveRestore, Download, Eye, Search } from 'lucide-react';
import { useState, type FormEvent } from 'react';
import { AdminPagination } from '@/components/admin/AdminPagination';
import { Alert, AlertDescription } from '@/components/ui/alert';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { AdminLayout } from '@/layouts/AdminLayout';
import type { Enquiry, PaginatedData } from '@/types/dream2dev';

type EnquiriesIndexProps = {
    enquiries: PaginatedData<Enquiry>;
    filters: {
        search: string;
        status: string;
        course_id: string;
        date_from: string;
        date_to: string;
        archived: boolean;
        sort?: 'newest' | 'oldest';
    };
    statusCounts: Record<string, number>;
    courseOptions: Array<{ id: string; title: string }>;
    statuses: string[];
};

const statusBadgeStyles: Record<string, string> = {
    new: 'border-[#00B8F8]/40 bg-[#0070F8]/20 text-[#00B8F8]',
    contacted: 'border-sky-400/35 bg-sky-500/15 text-sky-200',
    interested: 'border-amber-400/35 bg-amber-500/15 text-amber-200',
    converted: 'border-emerald-400/35 bg-emerald-500/15 text-emerald-200',
    rejected: 'border-red-400/35 bg-red-500/15 text-red-200',
};

function formatDate(iso: string | undefined): string {
    if (!iso) {
        return '—';
    }

    const parsed = new Date(iso);
    if (Number.isNaN(parsed.getTime())) {
        return iso;
    }

    return parsed.toLocaleDateString();
}

export default function AdminEnquiriesIndexPage({
    enquiries,
    filters,
    statusCounts,
    courseOptions,
    statuses,
}: EnquiriesIndexProps) {
    const { flash } = usePage().props;

    const [search, setSearch] = useState(filters.search);
    const [status, setStatus] = useState(filters.status);
    const [courseId, setCourseId] = useState(filters.course_id);
    const [dateFrom, setDateFrom] = useState(filters.date_from);
    const [dateTo, setDateTo] = useState(filters.date_to);
    const [archived, setArchived] = useState(filters.archived);
    const [sort, setSort] = useState<'newest' | 'oldest'>(
        filters.sort ?? 'newest',
    );

    const buildQuery = (overrides: Record<string, unknown> = {}) => {
        const next = {
            search,
            status,
            course_id: courseId,
            date_from: dateFrom,
            date_to: dateTo,
            archived,
            sort,
            ...overrides,
        };

        return Object.fromEntries(
            Object.entries(next).filter(
                ([, value]) =>
                    value !== '' && value !== false && value !== null,
            ),
        );
    };

    const handleFilter = (event: FormEvent<HTMLFormElement>) => {
        event.preventDefault();
        router.get('/admin/enquiries', buildQuery(), {
            preserveState: true,
            preserveScroll: true,
        });
    };

    const handleReset = () => {
        setSearch('');
        setStatus('');
        setCourseId('');
        setDateFrom('');
        setDateTo('');
        setArchived(false);
        setSort('newest');
        router.get('/admin/enquiries', {}, { preserveState: true });
    };

    const handlePageChange = (page: number) => {
        router.get('/admin/enquiries', buildQuery({ page }), {
            preserveState: true,
            preserveScroll: true,
        });
    };

    const toggleArchive = (enquiry: Enquiry) => {
        const routeUrl = enquiry.is_archived
            ? `/admin/enquiries/${enquiry.id}/unarchive`
            : `/admin/enquiries/${enquiry.id}/archive`;
        router.post(routeUrl, {}, { preserveScroll: true });
    };

    return (
        <AdminLayout
            title="Enquiries"
            heading="Student Enquiries"
            description="Search, filter, update pipeline status, record notes, and manage archived leads"
        >
            <div className="space-y-6">
                {flash?.status && (
                    <Alert className="border-[#00B8F8]/35 bg-[#0070F8]/15 text-slate-100">
                        <AlertDescription>{flash.status}</AlertDescription>
                    </Alert>
                )}

                <div className="flex flex-wrap gap-2">
                    <Badge
                        variant="outline"
                        className="border-[#00B8F8]/30 bg-[#151729] px-3 py-1 text-xs text-slate-200"
                    >
                        Active Total: {statusCounts.total ?? 0}
                    </Badge>
                    {statuses.map((item) => (
                        <Badge
                            key={item}
                            className={`px-3 py-1 text-xs capitalize ${statusBadgeStyles[item] ?? ''}`}
                        >
                            {item}: {statusCounts[item] ?? 0}
                        </Badge>
                    ))}
                </div>

                <Card className="border-[#00B8F8]/20 bg-[#151729] text-white">
                    <CardHeader className="pb-3">
                        <CardTitle className="text-sm font-semibold text-white">
                            Filter Enquiries
                        </CardTitle>
                    </CardHeader>
                    <CardContent>
                        <form
                            onSubmit={handleFilter}
                            className="grid gap-3 sm:grid-cols-2 lg:grid-cols-6"
                        >
                            <div className="space-y-1 lg:col-span-2">
                                <Label
                                    htmlFor="enq-search"
                                    className="text-xs text-slate-300"
                                >
                                    Search (Name, Email, Phone)
                                </Label>
                                <div className="relative">
                                    <Search className="pointer-events-none absolute top-1/2 left-3 h-3.5 w-3.5 -translate-y-1/2 text-slate-400" />
                                    <Input
                                        id="enq-search"
                                        value={search}
                                        onChange={(e) =>
                                            setSearch(e.target.value)
                                        }
                                        placeholder="Search student..."
                                        className="h-9 border-[#00B8F8]/20 bg-[#0D0D1B] pl-8 text-xs text-white"
                                    />
                                </div>
                            </div>

                            <div className="space-y-1">
                                <Label
                                    htmlFor="enq-status"
                                    className="text-xs text-slate-300"
                                >
                                    Status
                                </Label>
                                <select
                                    id="enq-status"
                                    value={status}
                                    onChange={(e) => setStatus(e.target.value)}
                                    className="h-9 w-full rounded-md border border-[#00B8F8]/20 bg-[#0D0D1B] px-2.5 text-xs text-white capitalize"
                                >
                                    <option value="">All statuses</option>
                                    {statuses.map((item) => (
                                        <option key={item} value={item}>
                                            {item}
                                        </option>
                                    ))}
                                </select>
                            </div>

                            <div className="space-y-1">
                                <Label
                                    htmlFor="enq-course"
                                    className="text-xs text-slate-300"
                                >
                                    Course
                                </Label>
                                <select
                                    id="enq-course"
                                    value={courseId}
                                    onChange={(e) =>
                                        setCourseId(e.target.value)
                                    }
                                    className="h-9 w-full rounded-md border border-[#00B8F8]/20 bg-[#0D0D1B] px-2.5 text-xs text-white"
                                >
                                    <option value="">All courses</option>
                                    {courseOptions.map((course) => (
                                        <option
                                            key={course.id}
                                            value={course.id}
                                        >
                                            {course.title}
                                        </option>
                                    ))}
                                </select>
                            </div>

                            <div className="space-y-1">
                                <Label
                                    htmlFor="enq-from"
                                    className="text-xs text-slate-300"
                                >
                                    From Date
                                </Label>
                                <Input
                                    id="enq-from"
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
                                    htmlFor="enq-to"
                                    className="text-xs text-slate-300"
                                >
                                    To Date
                                </Label>
                                <Input
                                    id="enq-to"
                                    type="date"
                                    value={dateTo}
                                    onChange={(e) => setDateTo(e.target.value)}
                                    className="h-9 border-[#00B8F8]/20 bg-[#0D0D1B] text-xs text-white"
                                />
                            </div>

                            <div className="flex flex-wrap items-center justify-between gap-3 pt-1 sm:col-span-2 lg:col-span-6">
                                <div className="flex flex-wrap items-center gap-4">
                                    <label className="inline-flex cursor-pointer items-center gap-2 text-xs text-slate-300">
                                        <input
                                            type="checkbox"
                                            checked={archived}
                                            onChange={(e) =>
                                                setArchived(e.target.checked)
                                            }
                                            className="rounded border-[#00B8F8]/30 bg-[#0D0D1B]"
                                        />
                                        <span>Show archived enquiries</span>
                                    </label>

                                    <div className="flex items-center gap-2">
                                        <Label
                                            htmlFor="enq-sort"
                                            className="text-xs text-slate-300"
                                        >
                                            Sort
                                        </Label>
                                        <select
                                            id="enq-sort"
                                            value={sort}
                                            onChange={(e) =>
                                                setSort(
                                                    e.target.value as
                                                        | 'newest'
                                                        | 'oldest',
                                                )
                                            }
                                            className="h-8 rounded-md border border-[#00B8F8]/20 bg-[#0D0D1B] px-2 text-xs text-white"
                                        >
                                            <option value="newest">
                                                Newest first
                                            </option>
                                            <option value="oldest">
                                                Oldest first
                                            </option>
                                        </select>
                                    </div>
                                </div>

                                <div className="flex items-center gap-2">
                                    <a
                                        href={`/admin/enquiries/export?${new URLSearchParams(
                                            Object.entries(buildQuery()).map(
                                                ([k, v]) => [k, String(v)],
                                            ),
                                        ).toString()}`}
                                        className="inline-flex h-9 items-center gap-1.5 rounded-md border border-[#00B8F8]/25 bg-[#0D0D1B] px-3 text-xs font-medium text-[#00B8F8] transition-colors hover:bg-[#1D2340]"
                                    >
                                        <Download className="h-3.5 w-3.5" />
                                        Export CSV
                                    </a>
                                    <Button
                                        type="button"
                                        size="sm"
                                        variant="outline"
                                        onClick={handleReset}
                                        className="h-9 border-[#00B8F8]/20 bg-[#0D0D1B] text-xs text-slate-300"
                                    >
                                        Reset
                                    </Button>
                                    <Button
                                        type="submit"
                                        size="sm"
                                        className="h-9 bg-gradient-to-r from-[#00B8F8] to-[#0070F8] text-xs text-white"
                                    >
                                        Apply Filters
                                    </Button>
                                </div>
                            </div>
                        </form>
                    </CardContent>
                </Card>

                <Card className="border-[#00B8F8]/20 bg-[#151729] text-white">
                    <CardContent className="p-0 sm:p-6">
                        {enquiries.data.length === 0 ? (
                            <div className="p-8 text-center text-sm text-slate-400">
                                No enquiries matched the current filters.
                            </div>
                        ) : (
                            <>
                                <div className="overflow-x-auto">
                                    <table className="w-full min-w-[720px] text-left text-xs">
                                        <thead className="border-b border-[#00B8F8]/15 text-[11px] text-slate-400 uppercase">
                                            <tr>
                                                <th className="px-4 py-3 font-medium">
                                                    Student
                                                </th>
                                                <th className="px-4 py-3 font-medium">
                                                    Contact
                                                </th>
                                                <th className="px-4 py-3 font-medium">
                                                    Course
                                                </th>
                                                <th className="px-4 py-3 font-medium">
                                                    Status
                                                </th>
                                                <th className="px-4 py-3 font-medium">
                                                    Submitted
                                                </th>
                                                <th className="px-4 py-3 text-right font-medium">
                                                    Actions
                                                </th>
                                            </tr>
                                        </thead>
                                        <tbody className="divide-y divide-[#00B8F8]/10">
                                            {enquiries.data.map((enquiry) => (
                                                <tr
                                                    key={enquiry.id}
                                                    className="transition-colors hover:bg-[#1D2340]/40"
                                                >
                                                    <td className="px-4 py-3 font-medium text-white">
                                                        {enquiry.full_name}
                                                    </td>
                                                    <td className="px-4 py-3 text-slate-300">
                                                        <div>
                                                            {enquiry.email}
                                                        </div>
                                                        <div className="text-[11px] text-slate-400">
                                                            {enquiry.phone}
                                                        </div>
                                                    </td>
                                                    <td className="px-4 py-3 text-slate-200">
                                                        {enquiry.course_title}
                                                    </td>
                                                    <td className="px-4 py-3">
                                                        <Badge
                                                            className={`capitalize ${statusBadgeStyles[enquiry.status] ?? ''}`}
                                                        >
                                                            {enquiry.status}
                                                        </Badge>
                                                    </td>
                                                    <td className="px-4 py-3 text-slate-400">
                                                        {formatDate(
                                                            enquiry.created_at,
                                                        )}
                                                    </td>
                                                    <td className="px-4 py-3 text-right">
                                                        <div className="inline-flex items-center gap-1.5">
                                                            <Button
                                                                asChild
                                                                size="sm"
                                                                variant="outline"
                                                                className="h-8 border-[#00B8F8]/25 bg-[#0D0D1B] text-xs text-white hover:bg-[#1D2340]"
                                                            >
                                                                <Link
                                                                    href={`/admin/enquiries/${enquiry.id}`}
                                                                >
                                                                    <Eye className="mr-1 h-3.5 w-3.5 text-[#00B8F8]" />
                                                                    View
                                                                </Link>
                                                            </Button>
                                                            <Button
                                                                type="button"
                                                                size="sm"
                                                                variant="outline"
                                                                onClick={() =>
                                                                    toggleArchive(
                                                                        enquiry,
                                                                    )
                                                                }
                                                                className="h-8 border-[#00B8F8]/20 bg-[#0D0D1B] text-xs text-slate-300 hover:bg-[#1D2340]"
                                                            >
                                                                {enquiry.is_archived ? (
                                                                    <>
                                                                        <ArchiveRestore className="mr-1 h-3.5 w-3.5" />
                                                                        Restore
                                                                    </>
                                                                ) : (
                                                                    <>
                                                                        <Archive className="mr-1 h-3.5 w-3.5" />
                                                                        Archive
                                                                    </>
                                                                )}
                                                            </Button>
                                                        </div>
                                                    </td>
                                                </tr>
                                            ))}
                                        </tbody>
                                    </table>
                                </div>

                                <div className="px-4 pb-4 sm:px-0 sm:pb-0">
                                    <AdminPagination
                                        meta={enquiries.meta}
                                        onPageChange={handlePageChange}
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
