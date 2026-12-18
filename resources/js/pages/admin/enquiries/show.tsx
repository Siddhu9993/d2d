import { Link, router, useForm, usePage } from '@inertiajs/react';
import {
    Activity,
    Archive,
    ArchiveRestore,
    ArrowLeft,
    Globe,
    Mail,
    MessageCircle,
    MessageSquarePlus,
    Phone,
    Trash2,
} from 'lucide-react';
import type { FormEvent } from 'react';
import { Alert, AlertDescription } from '@/components/ui/alert';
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
import { Textarea } from '@/components/ui/textarea';
import { AdminLayout } from '@/layouts/AdminLayout';
import type { AdminActivityLogItem } from '@/types/auth';
import type { Enquiry, EnquiryNote } from '@/types/dream2dev';

type EnquiryShowProps = {
    enquiry: Enquiry;
    notes: EnquiryNote[];
    history: AdminActivityLogItem[];
    statuses: string[];
};

function formatDateTime(iso: string | null | undefined): string {
    if (!iso) {
        return '—';
    }

    const parsed = new Date(iso);
    if (Number.isNaN(parsed.getTime())) {
        return iso;
    }

    return parsed.toLocaleString();
}

export default function AdminEnquiryShowPage({
    enquiry,
    notes,
    history,
    statuses,
}: EnquiryShowProps) {
    const { flash } = usePage().props;

    const statusForm = useForm({
        status: enquiry.status,
        follow_up_at: enquiry.follow_up_at
            ? enquiry.follow_up_at.slice(0, 16)
            : '',
    });

    const noteForm = useForm({
        note: '',
    });

    const handleUpdateStatus = (event: FormEvent<HTMLFormElement>) => {
        event.preventDefault();
        statusForm.patch(`/admin/enquiries/${enquiry.id}/status`, {
            preserveScroll: true,
        });
    };

    const handleAddNote = (event: FormEvent<HTMLFormElement>) => {
        event.preventDefault();
        noteForm.post(`/admin/enquiries/${enquiry.id}/notes`, {
            preserveScroll: true,
            onSuccess: () => noteForm.reset('note'),
        });
    };

    const handleArchiveToggle = () => {
        const url = enquiry.is_archived
            ? `/admin/enquiries/${enquiry.id}/unarchive`
            : `/admin/enquiries/${enquiry.id}/archive`;
        router.post(url, {}, { preserveScroll: true });
    };

    const handleDelete = () => {
        if (
            typeof window !== 'undefined' &&
            !window.confirm(
                `Permanently delete the enquiry from ${enquiry.full_name}? This also removes internal notes.`,
            )
        ) {
            return;
        }

        router.delete(`/admin/enquiries/${enquiry.id}`);
    };

    return (
        <AdminLayout
            title={`Enquiry: ${enquiry.full_name}`}
            heading={enquiry.full_name}
            description={`Course interest: ${enquiry.course_title}`}
        >
            <div className="space-y-6">
                <div className="flex flex-wrap items-center justify-between gap-3">
                    <Link
                        href="/admin/enquiries"
                        className="inline-flex items-center gap-1.5 text-xs font-medium text-[#00B8F8] hover:underline"
                    >
                        <ArrowLeft className="h-3.5 w-3.5" />
                        Back to Enquiries
                    </Link>

                    <div className="flex flex-wrap items-center gap-2">
                        <Button
                            type="button"
                            size="sm"
                            variant="outline"
                            onClick={handleArchiveToggle}
                            className="border-[#00B8F8]/25 bg-[#151729] text-xs text-white hover:bg-[#1D2340]"
                        >
                            {enquiry.is_archived ? (
                                <>
                                    <ArchiveRestore className="mr-1.5 h-3.5 w-3.5" />
                                    Restore Enquiry
                                </>
                            ) : (
                                <>
                                    <Archive className="mr-1.5 h-3.5 w-3.5" />
                                    Archive Enquiry
                                </>
                            )}
                        </Button>
                        <Button
                            type="button"
                            size="sm"
                            variant="destructive"
                            onClick={handleDelete}
                            className="bg-red-600 text-xs text-white hover:bg-red-700"
                        >
                            <Trash2 className="mr-1.5 h-3.5 w-3.5" />
                            Delete
                        </Button>
                    </div>
                </div>

                {flash?.status && (
                    <Alert className="border-[#00B8F8]/35 bg-[#0070F8]/15 text-slate-100">
                        <AlertDescription>{flash.status}</AlertDescription>
                    </Alert>
                )}

                <div className="grid gap-6 lg:grid-cols-3">
                    <div className="space-y-6 lg:col-span-2">
                        <Card className="border-[#00B8F8]/20 bg-[#151729] text-white">
                            <CardHeader>
                                <div className="flex flex-wrap items-center justify-between gap-2">
                                    <CardTitle className="text-base text-white">
                                        Student Details
                                    </CardTitle>
                                    <div className="flex items-center gap-2">
                                        {enquiry.is_archived && (
                                            <Badge className="border-slate-600 bg-[#0D0D1B] text-slate-300">
                                                Archived
                                            </Badge>
                                        )}
                                        <Badge className="border-[#00B8F8]/35 bg-[#0070F8]/20 text-[#00B8F8] capitalize">
                                            {enquiry.status}
                                        </Badge>
                                    </div>
                                </div>
                                <CardDescription className="text-xs text-slate-400">
                                    {enquiry.reference_code ? (
                                        <span className="mr-2 font-mono font-semibold text-[#00B8F8]">
                                            {enquiry.reference_code}
                                        </span>
                                    ) : null}
                                    Submitted on{' '}
                                    {formatDateTime(enquiry.created_at)}
                                    {enquiry.source_page ? (
                                        <span className="ml-2 inline-flex items-center gap-1 text-slate-300">
                                            • Source:{' '}
                                            <span className="capitalize">
                                                {enquiry.source_page.replace(
                                                    '_',
                                                    ' ',
                                                )}
                                            </span>
                                        </span>
                                    ) : null}
                                </CardDescription>
                            </CardHeader>
                            <CardContent className="space-y-4 text-sm">
                                <div className="grid gap-3 sm:grid-cols-2">
                                    <div className="rounded-xl border border-[#00B8F8]/15 bg-[#0D0D1B] p-3">
                                        <p className="text-[11px] text-slate-400">
                                            Email
                                        </p>
                                        <p className="mt-1 flex items-center gap-2 text-xs font-medium break-all text-white">
                                            <Mail className="h-3.5 w-3.5 shrink-0 text-[#00B8F8]" />
                                            {enquiry.email}
                                        </p>
                                    </div>
                                    <div className="rounded-xl border border-[#00B8F8]/15 bg-[#0D0D1B] p-3">
                                        <p className="text-[11px] text-slate-400">
                                            Phone
                                        </p>
                                        <p className="mt-1 flex items-center gap-2 text-xs font-medium text-white">
                                            <Phone className="h-3.5 w-3.5 shrink-0 text-[#00B8F8]" />
                                            {enquiry.phone}
                                        </p>
                                    </div>
                                </div>

                                <div className="flex flex-wrap gap-2">
                                    <a
                                        href={`tel:${enquiry.phone}`}
                                        className="inline-flex items-center gap-1.5 rounded-lg border border-[#00B8F8]/25 bg-[#0D0D1B] px-3 py-1.5 text-xs font-medium text-slate-200 transition-colors hover:border-[#00B8F8]/60 hover:text-white"
                                    >
                                        <Phone className="h-3.5 w-3.5 text-[#00B8F8]" />
                                        Call Student
                                    </a>
                                    <a
                                        href={`https://wa.me/${enquiry.phone.replace(/\D/g, '')}`}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="inline-flex items-center gap-1.5 rounded-lg border border-emerald-400/30 bg-emerald-500/10 px-3 py-1.5 text-xs font-medium text-emerald-200 transition-colors hover:bg-emerald-500/20"
                                    >
                                        <MessageCircle className="h-3.5 w-3.5" />
                                        WhatsApp
                                    </a>
                                    <a
                                        href={`mailto:${enquiry.email}?subject=${encodeURIComponent(`Dream2Dev Course Enquiry${enquiry.reference_code ? ` (${enquiry.reference_code})` : ''}`)}`}
                                        className="inline-flex items-center gap-1.5 rounded-lg border border-[#00B8F8]/25 bg-[#0D0D1B] px-3 py-1.5 text-xs font-medium text-slate-200 transition-colors hover:border-[#00B8F8]/60 hover:text-white"
                                    >
                                        <Mail className="h-3.5 w-3.5 text-[#00B8F8]" />
                                        Send Email
                                    </a>
                                </div>

                                {(enquiry.education ||
                                    enquiry.experience_level ||
                                    enquiry.preferred_mode ||
                                    enquiry.preferred_contact_method) && (
                                    <div className="grid gap-3 sm:grid-cols-2">
                                        {enquiry.education && (
                                            <div className="rounded-xl border border-[#00B8F8]/15 bg-[#0D0D1B] p-3">
                                                <p className="text-[11px] text-slate-400">
                                                    Current Education
                                                </p>
                                                <p className="mt-1 text-xs font-medium text-white">
                                                    {enquiry.education}
                                                </p>
                                            </div>
                                        )}
                                        {enquiry.experience_level && (
                                            <div className="rounded-xl border border-[#00B8F8]/15 bg-[#0D0D1B] p-3">
                                                <p className="text-[11px] text-slate-400">
                                                    Programming Experience
                                                </p>
                                                <p className="mt-1 text-xs font-medium text-white">
                                                    {enquiry.experience_level}
                                                </p>
                                            </div>
                                        )}
                                        {enquiry.preferred_mode && (
                                            <div className="rounded-xl border border-[#00B8F8]/15 bg-[#0D0D1B] p-3">
                                                <p className="text-[11px] text-slate-400">
                                                    Preferred Learning Mode
                                                </p>
                                                <p className="mt-1 text-xs font-medium text-white">
                                                    {enquiry.preferred_mode}
                                                </p>
                                            </div>
                                        )}
                                        {enquiry.preferred_contact_method && (
                                            <div className="rounded-xl border border-[#00B8F8]/15 bg-[#0D0D1B] p-3">
                                                <p className="text-[11px] text-slate-400">
                                                    Preferred Contact Method
                                                </p>
                                                <p className="mt-1 text-xs font-medium text-white">
                                                    {
                                                        enquiry.preferred_contact_method
                                                    }
                                                </p>
                                            </div>
                                        )}
                                    </div>
                                )}

                                <div className="rounded-xl border border-[#00B8F8]/15 bg-[#0D0D1B] p-4">
                                    <p className="text-[11px] text-slate-400">
                                        Selected Course (Snapshot)
                                    </p>
                                    <p className="mt-1 text-sm font-semibold text-white">
                                        {enquiry.course_title}
                                    </p>
                                </div>

                                <div className="rounded-xl border border-[#00B8F8]/15 bg-[#0D0D1B] p-4">
                                    <p className="text-[11px] text-slate-400">
                                        Student Message
                                    </p>
                                    <p className="mt-2 text-sm leading-relaxed whitespace-pre-wrap text-slate-200">
                                        {enquiry.message ||
                                            'No message provided.'}
                                    </p>
                                </div>

                                {enquiry.status_history &&
                                    enquiry.status_history.length > 0 && (
                                        <div className="rounded-xl border border-[#00B8F8]/15 bg-[#0D0D1B] p-4">
                                            <p className="flex items-center gap-1.5 text-[11px] text-slate-400">
                                                <Globe className="h-3.5 w-3.5 text-[#00B8F8]" />
                                                Status Change Timeline
                                            </p>
                                            <div className="mt-2 space-y-2">
                                                {enquiry.status_history.map(
                                                    (entry, idx) => (
                                                        <div
                                                            key={`${entry.status}-${idx}`}
                                                            className="flex flex-wrap items-center justify-between gap-2 border-b border-[#00B8F8]/10 pb-1.5 text-xs last:border-b-0 last:pb-0"
                                                        >
                                                            <span className="font-medium text-white capitalize">
                                                                {entry.status.replace(
                                                                    '_',
                                                                    ' ',
                                                                )}
                                                                {entry.changed_by
                                                                    ? ` — ${entry.changed_by}`
                                                                    : ''}
                                                            </span>
                                                            <span className="text-[11px] text-slate-400">
                                                                {formatDateTime(
                                                                    entry.changed_at,
                                                                )}
                                                            </span>
                                                        </div>
                                                    ),
                                                )}
                                            </div>
                                        </div>
                                    )}
                            </CardContent>
                        </Card>

                        <Card className="border-[#00B8F8]/20 bg-[#151729] text-white">
                            <CardHeader>
                                <div className="flex items-center gap-2">
                                    <MessageSquarePlus className="h-4 w-4 text-[#00B8F8]" />
                                    <CardTitle className="text-base text-white">
                                        Internal Admin Notes
                                    </CardTitle>
                                </div>
                                <CardDescription className="text-xs text-slate-400">
                                    Private follow-up notes visible only to
                                    authenticated administrators.
                                </CardDescription>
                            </CardHeader>
                            <CardContent className="space-y-5">
                                <form
                                    onSubmit={handleAddNote}
                                    className="space-y-3"
                                >
                                    <div className="space-y-1.5">
                                        <Label
                                            htmlFor="admin-note"
                                            className="text-xs text-slate-300"
                                        >
                                            Add Follow-Up Note
                                        </Label>
                                        <Textarea
                                            id="admin-note"
                                            rows={3}
                                            value={noteForm.data.note}
                                            onChange={(e) =>
                                                noteForm.setData(
                                                    'note',
                                                    e.target.value,
                                                )
                                            }
                                            placeholder="Record call outcome, counseling notes, or follow-up reminder..."
                                            aria-invalid={Boolean(
                                                noteForm.errors.note,
                                            )}
                                            className="border-[#00B8F8]/20 bg-[#0D0D1B] text-sm text-white"
                                        />
                                        {noteForm.errors.note && (
                                            <p className="text-xs text-red-400">
                                                {noteForm.errors.note}
                                            </p>
                                        )}
                                    </div>
                                    <Button
                                        type="submit"
                                        disabled={noteForm.processing}
                                        size="sm"
                                        className="bg-gradient-to-r from-[#00B8F8] to-[#0070F8] text-white"
                                    >
                                        {noteForm.processing
                                            ? 'Saving...'
                                            : 'Add Internal Note'}
                                    </Button>
                                </form>

                                <div className="space-y-3 border-t border-[#00B8F8]/15 pt-4">
                                    {notes.length === 0 ? (
                                        <p className="text-xs text-slate-400">
                                            No internal notes added yet.
                                        </p>
                                    ) : (
                                        notes.map((note) => (
                                            <div
                                                key={note.id}
                                                className="rounded-xl border border-[#00B8F8]/15 bg-[#0D0D1B] p-3.5"
                                            >
                                                <div className="flex items-center justify-between gap-2 text-[11px] text-slate-400">
                                                    <span className="font-semibold text-[#00B8F8]">
                                                        {note.admin_name}
                                                    </span>
                                                    <span>
                                                        {formatDateTime(
                                                            note.created_at,
                                                        )}
                                                    </span>
                                                </div>
                                                <p className="mt-1.5 text-xs leading-relaxed whitespace-pre-wrap text-slate-200">
                                                    {note.note}
                                                </p>
                                            </div>
                                        ))
                                    )}
                                </div>
                            </CardContent>
                        </Card>
                    </div>

                    <div className="space-y-6">
                        <Card className="border-[#00B8F8]/20 bg-[#151729] text-white">
                            <CardHeader>
                                <CardTitle className="text-base text-white">
                                    Pipeline Status
                                </CardTitle>
                            </CardHeader>
                            <CardContent>
                                <form
                                    onSubmit={handleUpdateStatus}
                                    className="space-y-4"
                                >
                                    <div className="space-y-1.5">
                                        <Label
                                            htmlFor="enquiry-status"
                                            className="text-xs text-slate-300"
                                        >
                                            Status
                                        </Label>
                                        <select
                                            id="enquiry-status"
                                            value={statusForm.data.status}
                                            onChange={(e) =>
                                                statusForm.setData(
                                                    'status',
                                                    e.target
                                                        .value as Enquiry['status'],
                                                )
                                            }
                                            className="h-10 w-full rounded-md border border-[#00B8F8]/25 bg-[#0D0D1B] px-3 text-sm text-white capitalize"
                                        >
                                            {statuses.map((item) => (
                                                <option key={item} value={item}>
                                                    {item}
                                                </option>
                                            ))}
                                        </select>
                                        {statusForm.errors.status && (
                                            <p className="text-xs text-red-400">
                                                {statusForm.errors.status}
                                            </p>
                                        )}
                                    </div>

                                    <div className="space-y-1.5">
                                        <Label
                                            htmlFor="follow-up-at"
                                            className="text-xs text-slate-300"
                                        >
                                            Follow-Up Date & Time (Optional)
                                        </Label>
                                        <Input
                                            id="follow-up-at"
                                            type="datetime-local"
                                            value={statusForm.data.follow_up_at}
                                            onChange={(e) =>
                                                statusForm.setData(
                                                    'follow_up_at',
                                                    e.target.value,
                                                )
                                            }
                                            className="h-10 border-[#00B8F8]/25 bg-[#0D0D1B] text-xs text-white"
                                        />
                                        {statusForm.errors.follow_up_at && (
                                            <p className="text-xs text-red-400">
                                                {statusForm.errors.follow_up_at}
                                            </p>
                                        )}
                                    </div>

                                    <Button
                                        type="submit"
                                        disabled={statusForm.processing}
                                        className="w-full bg-gradient-to-r from-[#00B8F8] to-[#0070F8] text-white"
                                    >
                                        {statusForm.processing
                                            ? 'Updating...'
                                            : 'Update Status'}
                                    </Button>
                                </form>
                            </CardContent>
                        </Card>

                        <Card className="border-[#00B8F8]/20 bg-[#151729] text-white">
                            <CardHeader>
                                <div className="flex items-center gap-2">
                                    <Activity className="h-4 w-4 text-[#00B8F8]" />
                                    <CardTitle className="text-base text-white">
                                        Enquiry Activity
                                    </CardTitle>
                                </div>
                            </CardHeader>
                            <CardContent>
                                {history.length === 0 ? (
                                    <p className="text-xs text-slate-400">
                                        No recorded audit entries yet.
                                    </p>
                                ) : (
                                    <div className="space-y-3">
                                        {history.map((item) => (
                                            <div
                                                key={item.id}
                                                className="border-l-2 border-[#00B8F8]/35 pl-3 text-xs"
                                            >
                                                <p className="font-medium text-slate-100">
                                                    {item.description}
                                                </p>
                                                <p className="mt-0.5 text-[11px] text-slate-400">
                                                    {item.admin_email ??
                                                        'Public submission'}{' '}
                                                    •{' '}
                                                    {formatDateTime(
                                                        item.created_at,
                                                    )}
                                                </p>
                                            </div>
                                        ))}
                                    </div>
                                )}
                            </CardContent>
                        </Card>
                    </div>
                </div>
            </div>
        </AdminLayout>
    );
}
