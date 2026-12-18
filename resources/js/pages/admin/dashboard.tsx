import { Link, router, usePage } from '@inertiajs/react';
import {
    Activity,
    ArrowRight,
    BookOpen,
    Calendar,
    Inbox,
    ShieldAlert,
    ShieldCheck,
    Youtube,
} from 'lucide-react';
import { useState, type FormEvent } from 'react';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import {
    Card,
    CardContent,
    CardDescription,
    CardHeader,
    CardTitle,
} from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { AdminLayout } from '@/layouts/AdminLayout';
import type { AdminActivityLogItem } from '@/types/auth';
import type { Enquiry } from '@/types/dream2dev';

type DashboardProps = {
    filters: {
        date_from: string;
        date_to: string;
    };
    securitySummary: {
        two_factor_enabled: boolean;
        remaining_recovery_codes: number;
        last_login_at: string | null;
        role: string;
    };
    enquiryStats: {
        total: number;
        new: number;
        contacted: number;
        interested: number;
        converted: number;
        rejected: number;
    };
    courseStats: {
        total: number;
        published: number;
        featured: number;
    };
    videoStats: {
        total: number;
        visible: number;
        featured: number;
    };
    courseEnquiryBreakdown: Array<{
        course_title: string;
        total: number;
    }>;
    enquirySourceBreakdown?: Array<{
        source_page: string;
        total: number;
    }>;
    enquiryDailyTrend?: Array<{
        date: string;
        total: number;
    }>;
    upcomingFollowUps?: Enquiry[];
    recentEnquiries: Enquiry[];
    recentActivity: AdminActivityLogItem[];
};

const statusBadgeStyles: Record<string, string> = {
    new: 'border-[#00B8F8]/40 bg-[#0070F8]/20 text-[#00B8F8]',
    contacted: 'border-sky-400/35 bg-sky-500/15 text-sky-200',
    interested: 'border-amber-400/35 bg-amber-500/15 text-amber-200',
    converted: 'border-emerald-400/35 bg-emerald-500/15 text-emerald-200',
    rejected: 'border-red-400/35 bg-red-500/15 text-red-200',
};

function formatTimestamp(iso: string | null | undefined): string {
    if (!iso) {
        return '—';
    }

    const parsed = new Date(iso);
    if (Number.isNaN(parsed.getTime())) {
        return iso;
    }

    return parsed.toLocaleString();
}

export default function AdminDashboardPage({
    filters,
    securitySummary,
    enquiryStats,
    courseStats,
    videoStats,
    courseEnquiryBreakdown,
    enquirySourceBreakdown = [],
    enquiryDailyTrend = [],
    upcomingFollowUps = [],
    recentEnquiries,
    recentActivity,
}: DashboardProps) {
    const { auth } = usePage().props;
    const admin = auth.admin;

    const [dateFrom, setDateFrom] = useState(filters.date_from);
    const [dateTo, setDateTo] = useState(filters.date_to);

    const applyDateFilter = (event: FormEvent<HTMLFormElement>) => {
        event.preventDefault();
        router.get(
            '/admin',
            {
                ...(dateFrom ? { date_from: dateFrom } : {}),
                ...(dateTo ? { date_to: dateTo } : {}),
            },
            { preserveState: true, preserveScroll: true },
        );
    };

    const clearDateFilter = () => {
        setDateFrom('');
        setDateTo('');
        router.get('/admin', {}, { preserveState: true, preserveScroll: true });
    };

    return (
        <AdminLayout
            title="Dashboard"
            heading="Admin Dashboard"
            description="Database-derived enquiry pipeline, catalog overview, and recent activity"
        >
            <div className="space-y-6">
                <section className="rounded-2xl border border-[#00B8F8]/20 bg-gradient-to-br from-[#151729] via-[#151729] to-[#1D2340] p-6">
                    <div className="flex flex-col justify-between gap-4 lg:flex-row lg:items-center">
                        <div className="space-y-1">
                            <h2 className="text-xl font-bold text-white sm:text-2xl">
                                Welcome back{admin ? `, ${admin.name}` : ''}
                            </h2>
                            <p className="text-xs text-slate-400">
                                Last recorded sign-in:{' '}
                                <span className="text-slate-200">
                                    {formatTimestamp(
                                        securitySummary.last_login_at,
                                    )}
                                </span>
                            </p>
                        </div>

                        <form
                            onSubmit={applyDateFilter}
                            className="flex flex-wrap items-end gap-2.5"
                        >
                            <div className="space-y-1">
                                <Label
                                    htmlFor="dash-from"
                                    className="flex items-center gap-1 text-[11px] text-slate-400"
                                >
                                    <Calendar className="h-3 w-3" />
                                    From
                                </Label>
                                <Input
                                    id="dash-from"
                                    type="date"
                                    value={dateFrom}
                                    onChange={(e) =>
                                        setDateFrom(e.target.value)
                                    }
                                    className="h-9 w-36 border-[#00B8F8]/25 bg-[#0D0D1B] text-xs text-white"
                                />
                            </div>
                            <div className="space-y-1">
                                <Label
                                    htmlFor="dash-to"
                                    className="flex items-center gap-1 text-[11px] text-slate-400"
                                >
                                    <Calendar className="h-3 w-3" />
                                    To
                                </Label>
                                <Input
                                    id="dash-to"
                                    type="date"
                                    value={dateTo}
                                    onChange={(e) => setDateTo(e.target.value)}
                                    className="h-9 w-36 border-[#00B8F8]/25 bg-[#0D0D1B] text-xs text-white"
                                />
                            </div>
                            <Button
                                type="submit"
                                size="sm"
                                className="h-9 bg-gradient-to-r from-[#00B8F8] to-[#0070F8] text-white"
                            >
                                Filter
                            </Button>
                            {(filters.date_from || filters.date_to) && (
                                <Button
                                    type="button"
                                    size="sm"
                                    variant="outline"
                                    onClick={clearDateFilter}
                                    className="h-9 border-[#00B8F8]/25 bg-[#0D0D1B] text-slate-300"
                                >
                                    Reset
                                </Button>
                            )}
                        </form>
                    </div>
                </section>

                {!securitySummary.two_factor_enabled && (
                    <section className="rounded-2xl border border-amber-400/35 bg-amber-500/10 p-4">
                        <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
                            <div className="flex items-start gap-3">
                                <ShieldAlert className="mt-0.5 h-5 w-5 shrink-0 text-amber-300" />
                                <div>
                                    <p className="text-sm font-semibold text-white">
                                        Two-Factor Authentication is Not Enabled
                                    </p>
                                    <p className="text-xs text-slate-300">
                                        Enroll an authenticator app in Security
                                        & 2FA to protect administrator access.
                                    </p>
                                </div>
                            </div>
                            <Button
                                asChild
                                size="sm"
                                variant="outline"
                                className="shrink-0 border-amber-400/30 bg-[#0D0D1B] text-white hover:bg-[#1D2340]"
                            >
                                <Link href="/admin/security">
                                    <ShieldCheck className="mr-1.5 h-3.5 w-3.5 text-[#00B8F8]" />
                                    Enable 2FA
                                </Link>
                            </Button>
                        </div>
                    </section>
                )}

                <section className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                    <Card className="border-[#00B8F8]/20 bg-[#151729] text-white">
                        <CardHeader className="pb-2">
                            <div className="flex items-center justify-between">
                                <CardDescription className="text-xs text-slate-400">
                                    Active Enquiries
                                </CardDescription>
                                <Inbox className="h-4 w-4 text-[#00B8F8]" />
                            </div>
                            <CardTitle className="text-3xl font-bold text-white">
                                {enquiryStats.total}
                            </CardTitle>
                        </CardHeader>
                        <CardContent className="space-y-2">
                            <div className="flex flex-wrap gap-1.5 text-[11px]">
                                <Badge className={statusBadgeStyles.new}>
                                    New: {enquiryStats.new}
                                </Badge>
                                <Badge className={statusBadgeStyles.contacted}>
                                    Contacted: {enquiryStats.contacted}
                                </Badge>
                                <Badge className={statusBadgeStyles.interested}>
                                    Interested: {enquiryStats.interested}
                                </Badge>
                                <Badge className={statusBadgeStyles.converted}>
                                    Converted: {enquiryStats.converted}
                                </Badge>
                                <Badge className={statusBadgeStyles.rejected}>
                                    Rejected: {enquiryStats.rejected}
                                </Badge>
                            </div>
                            <Link
                                href="/admin/enquiries"
                                className="inline-flex items-center text-xs font-medium text-[#00B8F8] hover:underline"
                            >
                                Manage enquiries
                                <ArrowRight className="ml-1 h-3 w-3" />
                            </Link>
                        </CardContent>
                    </Card>

                    <Card className="border-[#00B8F8]/20 bg-[#151729] text-white">
                        <CardHeader className="pb-2">
                            <div className="flex items-center justify-between">
                                <CardDescription className="text-xs text-slate-400">
                                    Courses Catalog
                                </CardDescription>
                                <BookOpen className="h-4 w-4 text-[#00B8F8]" />
                            </div>
                            <CardTitle className="text-3xl font-bold text-white">
                                {courseStats.total}
                            </CardTitle>
                        </CardHeader>
                        <CardContent className="space-y-2 text-xs text-slate-300">
                            <p>
                                Published:{' '}
                                <span className="font-semibold text-white">
                                    {courseStats.published}
                                </span>{' '}
                                • Featured:{' '}
                                <span className="font-semibold text-[#00B8F8]">
                                    {courseStats.featured}
                                </span>
                            </p>
                            <Link
                                href="/admin/courses"
                                className="inline-flex items-center text-xs font-medium text-[#00B8F8] hover:underline"
                            >
                                Manage courses
                                <ArrowRight className="ml-1 h-3 w-3" />
                            </Link>
                        </CardContent>
                    </Card>

                    <Card className="border-[#00B8F8]/20 bg-[#151729] text-white sm:col-span-2 lg:col-span-1">
                        <CardHeader className="pb-2">
                            <div className="flex items-center justify-between">
                                <CardDescription className="text-xs text-slate-400">
                                    YouTube Library
                                </CardDescription>
                                <Youtube className="h-4 w-4 text-[#00B8F8]" />
                            </div>
                            <CardTitle className="text-3xl font-bold text-white">
                                {videoStats.total}
                            </CardTitle>
                        </CardHeader>
                        <CardContent className="space-y-2 text-xs text-slate-300">
                            <p>
                                Visible:{' '}
                                <span className="font-semibold text-white">
                                    {videoStats.visible}
                                </span>{' '}
                                • Featured:{' '}
                                <span className="font-semibold text-[#00B8F8]">
                                    {videoStats.featured}
                                </span>
                            </p>
                            <Link
                                href="/admin/videos"
                                className="inline-flex items-center text-xs font-medium text-[#00B8F8] hover:underline"
                            >
                                Manage videos
                                <ArrowRight className="ml-1 h-3 w-3" />
                            </Link>
                        </CardContent>
                    </Card>
                </section>

                <div className="grid gap-6 lg:grid-cols-2">
                    <Card className="border-[#00B8F8]/20 bg-[#151729] text-white">
                        <CardHeader>
                            <div className="flex items-center justify-between">
                                <CardTitle className="text-base text-white">
                                    Recent Enquiries
                                </CardTitle>
                                <Link
                                    href="/admin/enquiries"
                                    className="text-xs font-medium text-[#00B8F8] hover:underline"
                                >
                                    View all
                                </Link>
                            </div>
                        </CardHeader>
                        <CardContent>
                            {recentEnquiries.length === 0 ? (
                                <p className="text-xs text-slate-400">
                                    No enquiries match the selected filter.
                                </p>
                            ) : (
                                <div className="divide-y divide-[#00B8F8]/10">
                                    {recentEnquiries.map((enquiry) => (
                                        <Link
                                            key={enquiry.id}
                                            href={`/admin/enquiries/${enquiry.id}`}
                                            className="flex items-center justify-between gap-3 py-3 transition-colors hover:bg-[#1D2340]/40"
                                        >
                                            <div className="min-w-0">
                                                <p className="truncate text-sm font-medium text-white">
                                                    {enquiry.full_name}
                                                </p>
                                                <p className="truncate text-xs text-slate-400">
                                                    {enquiry.course_title} •{' '}
                                                    {enquiry.email}
                                                </p>
                                            </div>
                                            <Badge
                                                className={
                                                    statusBadgeStyles[
                                                        enquiry.status
                                                    ] ??
                                                    'border-slate-700 bg-[#0D0D1B] text-slate-300'
                                                }
                                            >
                                                {enquiry.status}
                                            </Badge>
                                        </Link>
                                    ))}
                                </div>
                            )}
                        </CardContent>
                    </Card>

                    <Card className="border-[#00B8F8]/20 bg-[#151729] text-white">
                        <CardHeader>
                            <CardTitle className="text-base text-white">
                                Enquiries by Course
                            </CardTitle>
                            <CardDescription className="text-xs text-slate-400">
                                Non-archived student enquiries grouped by course
                                title snapshot.
                            </CardDescription>
                        </CardHeader>
                        <CardContent>
                            {courseEnquiryBreakdown.length === 0 ? (
                                <p className="text-xs text-slate-400">
                                    No course enquiry data for the selected
                                    filter yet.
                                </p>
                            ) : (
                                <div className="space-y-2.5">
                                    {courseEnquiryBreakdown.map((item) => (
                                        <div
                                            key={item.course_title}
                                            className="flex items-center justify-between gap-3 rounded-lg border border-[#00B8F8]/15 bg-[#0D0D1B]/70 px-3 py-2 text-xs"
                                        >
                                            <span className="truncate font-medium text-slate-200">
                                                {item.course_title}
                                            </span>
                                            <span className="shrink-0 font-semibold text-[#00B8F8]">
                                                {item.total}
                                            </span>
                                        </div>
                                    ))}
                                </div>
                            )}
                        </CardContent>
                    </Card>
                </div>

                <div className="grid gap-6 lg:grid-cols-3">
                    <Card className="border-[#00B8F8]/20 bg-[#151729] text-white">
                        <CardHeader>
                            <CardTitle className="text-base text-white">
                                Enquiry Sources
                            </CardTitle>
                            <CardDescription className="text-xs text-slate-400">
                                Where student enquiries originated.
                            </CardDescription>
                        </CardHeader>
                        <CardContent>
                            {enquirySourceBreakdown.length === 0 ? (
                                <p className="text-xs text-slate-400">
                                    No source tracking data yet.
                                </p>
                            ) : (
                                <div className="space-y-2">
                                    {enquirySourceBreakdown.map((item) => (
                                        <div
                                            key={item.source_page}
                                            className="flex items-center justify-between rounded-lg border border-[#00B8F8]/15 bg-[#0D0D1B]/70 px-3 py-2 text-xs"
                                        >
                                            <span className="font-medium text-slate-200 capitalize">
                                                {item.source_page.replace(
                                                    '_',
                                                    ' ',
                                                )}
                                            </span>
                                            <span className="font-semibold text-[#00B8F8]">
                                                {item.total}
                                            </span>
                                        </div>
                                    ))}
                                </div>
                            )}
                        </CardContent>
                    </Card>

                    <Card className="border-[#00B8F8]/20 bg-[#151729] text-white">
                        <CardHeader>
                            <CardTitle className="text-base text-white">
                                Daily Enquiry Trend
                            </CardTitle>
                            <CardDescription className="text-xs text-slate-400">
                                Recent enquiry volume by date.
                            </CardDescription>
                        </CardHeader>
                        <CardContent>
                            {enquiryDailyTrend.length === 0 ? (
                                <p className="text-xs text-slate-400">
                                    No daily trend data for this range.
                                </p>
                            ) : (
                                <div className="space-y-2">
                                    {enquiryDailyTrend.slice(-7).map((item) => (
                                        <div
                                            key={item.date}
                                            className="flex items-center justify-between rounded-lg border border-[#00B8F8]/15 bg-[#0D0D1B]/70 px-3 py-2 text-xs"
                                        >
                                            <span className="font-mono text-slate-300">
                                                {item.date}
                                            </span>
                                            <span className="font-semibold text-[#00B8F8]">
                                                {item.total}
                                            </span>
                                        </div>
                                    ))}
                                </div>
                            )}
                        </CardContent>
                    </Card>

                    <Card className="border-[#00B8F8]/20 bg-[#151729] text-white">
                        <CardHeader>
                            <CardTitle className="text-base text-white">
                                Follow-up Reminders
                            </CardTitle>
                            <CardDescription className="text-xs text-slate-400">
                                Upcoming scheduled student follow-ups.
                            </CardDescription>
                        </CardHeader>
                        <CardContent>
                            {upcomingFollowUps.length === 0 ? (
                                <p className="text-xs text-slate-400">
                                    No upcoming follow-ups scheduled.
                                </p>
                            ) : (
                                <div className="space-y-2">
                                    {upcomingFollowUps.map((item) => (
                                        <Link
                                            key={item.id}
                                            href={`/admin/enquiries/${item.id}`}
                                            className="flex items-center justify-between gap-2 rounded-lg border border-[#00B8F8]/15 bg-[#0D0D1B]/70 px-3 py-2 text-xs transition-colors hover:border-[#00B8F8]/40"
                                        >
                                            <span className="truncate font-medium text-white">
                                                {item.full_name}
                                            </span>
                                            <span className="shrink-0 text-[11px] text-amber-300">
                                                {item.follow_up_at
                                                    ? new Date(
                                                          item.follow_up_at,
                                                      ).toLocaleDateString()
                                                    : '—'}
                                            </span>
                                        </Link>
                                    ))}
                                </div>
                            )}
                        </CardContent>
                    </Card>
                </div>

                <Card className="border-[#00B8F8]/20 bg-[#151729] text-white">
                    <CardHeader>
                        <div className="flex items-center justify-between gap-2">
                            <div className="flex items-center gap-2">
                                <Activity className="h-4 w-4 text-[#00B8F8]" />
                                <CardTitle className="text-base text-white">
                                    Recent Admin Activity
                                </CardTitle>
                            </div>
                            <Link
                                href="/admin/activity-logs"
                                className="text-xs font-medium text-[#00B8F8] hover:underline"
                            >
                                View Activity Logs
                            </Link>
                        </div>
                    </CardHeader>
                    <CardContent>
                        {recentActivity.length === 0 ? (
                            <p className="text-xs text-slate-400">
                                No activity recorded yet.
                            </p>
                        ) : (
                            <div className="divide-y divide-[#00B8F8]/10">
                                {recentActivity.map((item) => (
                                    <div
                                        key={item.id}
                                        className="flex flex-col justify-between gap-1.5 py-3 text-xs sm:flex-row sm:items-center"
                                    >
                                        <div className="min-w-0 space-y-0.5">
                                            <p className="font-medium text-slate-100">
                                                {item.description}
                                            </p>
                                            <p className="truncate text-slate-400">
                                                <span className="font-mono text-[#00B8F8]">
                                                    {item.action}
                                                </span>
                                                {item.admin_email
                                                    ? ` • ${item.admin_email}`
                                                    : ''}
                                            </p>
                                        </div>
                                        <span className="shrink-0 text-[11px] text-slate-500">
                                            {formatTimestamp(item.created_at)}
                                        </span>
                                    </div>
                                ))}
                            </div>
                        )}
                    </CardContent>
                </Card>
            </div>
        </AdminLayout>
    );
}
