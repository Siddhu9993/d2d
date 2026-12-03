import { router, useForm, usePage } from '@inertiajs/react';
import {
    Activity,
    Check,
    Copy,
    Download,
    Eye,
    EyeOff,
    KeyRound,
    RefreshCw,
    ShieldAlert,
    ShieldCheck,
    ShieldOff,
} from 'lucide-react';
import { useState, type FormEvent } from 'react';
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
import { AdminLayout } from '@/layouts/AdminLayout';
import type {
    AdminActivityLogItem,
    AdminTwoFactorPendingSetup,
} from '@/types/auth';

type AdminSecurityPageProps = {
    twoFactorEnabled: boolean;
    twoFactorConfirmedAt: string | null;
    pendingSetup: AdminTwoFactorPendingSetup | null;
    remainingRecoveryCodes: number;
    recoveryCodes: string[] | null;
    recentLogs: AdminActivityLogItem[];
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

export default function AdminSecurityPage({
    twoFactorEnabled,
    twoFactorConfirmedAt,
    pendingSetup,
    remainingRecoveryCodes,
    recoveryCodes,
    recentLogs,
}: AdminSecurityPageProps) {
    const { flash } = usePage().props;
    const [copiedSecret, setCopiedSecret] = useState(false);
    const [copiedCodes, setCopiedCodes] = useState(false);
    const [showDisablePassword, setShowDisablePassword] = useState(false);
    const [startingSetup, setStartingSetup] = useState(false);
    const [regenerating, setRegenerating] = useState(false);

    const confirmForm = useForm({
        code: '',
    });

    const disableForm = useForm({
        current_password: '',
        code: '',
    });

    const startTwoFactorSetup = () => {
        setStartingSetup(true);
        router.post(
            '/admin/security/two-factor',
            {},
            {
                preserveScroll: true,
                onFinish: () => setStartingSetup(false),
            },
        );
    };

    const cancelTwoFactorSetup = () => {
        router.delete('/admin/security/two-factor/pending', {
            preserveScroll: true,
        });
    };

    const handleConfirmTwoFactor = (event: FormEvent<HTMLFormElement>) => {
        event.preventDefault();
        confirmForm.post('/admin/security/two-factor/confirm', {
            preserveScroll: true,
            onSuccess: () => confirmForm.reset('code'),
        });
    };

    const handleRegenerateCodes = () => {
        setRegenerating(true);
        router.post(
            '/admin/security/two-factor/recovery-codes',
            {},
            {
                preserveScroll: true,
                onFinish: () => setRegenerating(false),
            },
        );
    };

    const handleDisableTwoFactor = (event: FormEvent<HTMLFormElement>) => {
        event.preventDefault();
        disableForm.delete('/admin/security/two-factor', {
            preserveScroll: true,
            onSuccess: () => disableForm.reset(),
            onError: () => disableForm.reset('code'),
        });
    };

    const copySecret = async () => {
        if (!pendingSetup?.secret || typeof navigator === 'undefined') {
            return;
        }

        await navigator.clipboard.writeText(pendingSetup.secret);
        setCopiedSecret(true);
        window.setTimeout(() => setCopiedSecret(false), 2000);
    };

    const copyRecoveryCodes = async () => {
        if (
            !recoveryCodes ||
            recoveryCodes.length === 0 ||
            typeof navigator === 'undefined'
        ) {
            return;
        }

        await navigator.clipboard.writeText(recoveryCodes.join('\n'));
        setCopiedCodes(true);
        window.setTimeout(() => setCopiedCodes(false), 2000);
    };

    const downloadRecoveryCodes = () => {
        if (
            !recoveryCodes ||
            recoveryCodes.length === 0 ||
            typeof window === 'undefined'
        ) {
            return;
        }

        const content = [
            'Dream2Dev Admin Two-Factor Recovery Codes',
            'Each code can be used once to sign in if your authenticator app is unavailable.',
            '',
            ...recoveryCodes,
        ].join('\n');

        const blob = new Blob([content], { type: 'text/plain;charset=utf-8' });
        const url = window.URL.createObjectURL(blob);
        const link = document.createElement('a');
        link.href = url;
        link.download = 'dream2dev-admin-recovery-codes.txt';
        link.click();
        window.URL.revokeObjectURL(url);
    };

    return (
        <AdminLayout
            title="Security & 2FA"
            heading="Security & Two-Factor Authentication"
            description="Manage TOTP authenticator enrollment, recovery codes, and recent audit activity"
        >
            <div className="space-y-6">
                {flash?.status && (
                    <Alert className="border-[#00B8F8]/35 bg-[#0070F8]/15 text-slate-100">
                        <AlertDescription>{flash.status}</AlertDescription>
                    </Alert>
                )}

                {recoveryCodes && recoveryCodes.length > 0 && (
                    <Card className="border-[#00B8F8]/45 bg-[#151729] text-white shadow-[0_0_30px_-14px_rgba(0,184,248,0.6)]">
                        <CardHeader>
                            <div className="flex flex-wrap items-center justify-between gap-3">
                                <div className="flex items-center gap-2.5">
                                    <KeyRound className="h-5 w-5 text-[#00B8F8]" />
                                    <CardTitle className="text-base text-white">
                                        Save Your Single-Use Recovery Codes
                                    </CardTitle>
                                </div>
                                <div className="flex flex-wrap items-center gap-2">
                                    <Button
                                        type="button"
                                        size="sm"
                                        variant="outline"
                                        onClick={copyRecoveryCodes}
                                        className="border-[#00B8F8]/30 bg-[#0D0D1B] text-white hover:bg-[#1D2340]"
                                    >
                                        {copiedCodes ? (
                                            <Check className="mr-1.5 h-3.5 w-3.5 text-[#00B8F8]" />
                                        ) : (
                                            <Copy className="mr-1.5 h-3.5 w-3.5" />
                                        )}
                                        {copiedCodes ? 'Copied' : 'Copy All'}
                                    </Button>
                                    <Button
                                        type="button"
                                        size="sm"
                                        variant="outline"
                                        onClick={downloadRecoveryCodes}
                                        className="border-[#00B8F8]/30 bg-[#0D0D1B] text-white hover:bg-[#1D2340]"
                                    >
                                        <Download className="mr-1.5 h-3.5 w-3.5" />
                                        Download
                                    </Button>
                                </div>
                            </div>
                            <CardDescription className="text-xs text-amber-200">
                                These codes are shown only once. Store them in
                                an offline password manager; each code becomes
                                invalid immediately after one use.
                            </CardDescription>
                        </CardHeader>
                        <CardContent>
                            <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-4">
                                {recoveryCodes.map((code) => (
                                    <div
                                        key={code}
                                        className="rounded-lg border border-[#00B8F8]/25 bg-[#0D0D1B] px-3 py-2 text-center font-mono text-xs font-semibold tracking-wider text-[#00B8F8]"
                                    >
                                        {code}
                                    </div>
                                ))}
                            </div>
                        </CardContent>
                    </Card>
                )}

                <Card className="border-[#00B8F8]/20 bg-[#151729] text-white">
                    <CardHeader>
                        <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
                            <div className="flex items-start gap-3">
                                <div
                                    className={
                                        twoFactorEnabled
                                            ? 'flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#0070F8]/20 text-[#00B8F8]'
                                            : 'flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-amber-500/15 text-amber-300'
                                    }
                                >
                                    {twoFactorEnabled ? (
                                        <ShieldCheck className="h-5 w-5" />
                                    ) : (
                                        <ShieldAlert className="h-5 w-5" />
                                    )}
                                </div>
                                <div>
                                    <div className="flex flex-wrap items-center gap-2">
                                        <CardTitle className="text-base text-white">
                                            Authenticator App (TOTP 2FA)
                                        </CardTitle>
                                        <Badge
                                            className={
                                                twoFactorEnabled
                                                    ? 'border border-[#00B8F8]/35 bg-[#0070F8]/20 text-[#00B8F8]'
                                                    : 'border border-amber-400/35 bg-amber-500/15 text-amber-200'
                                            }
                                        >
                                            {twoFactorEnabled
                                                ? 'Enabled'
                                                : 'Disabled'}
                                        </Badge>
                                    </div>
                                    <CardDescription className="mt-1 text-xs text-slate-400">
                                        {twoFactorEnabled
                                            ? `Confirmed at ${formatDateTime(twoFactorConfirmedAt)} • ${remainingRecoveryCodes} unused recovery codes remaining.`
                                            : 'Use Google Authenticator, 1Password, or any RFC 6238 TOTP app to add a second verification factor.'}
                                    </CardDescription>
                                </div>
                            </div>

                            {!twoFactorEnabled && !pendingSetup && (
                                <Button
                                    type="button"
                                    disabled={startingSetup}
                                    onClick={startTwoFactorSetup}
                                    className="shrink-0 bg-gradient-to-r from-[#00B8F8] to-[#0070F8] text-white hover:opacity-95"
                                >
                                    {startingSetup
                                        ? 'Generating secret...'
                                        : 'Enable 2FA'}
                                </Button>
                            )}
                        </div>
                    </CardHeader>

                    {!twoFactorEnabled && pendingSetup && (
                        <CardContent className="border-t border-[#00B8F8]/15 pt-6">
                            <div className="grid gap-6 md:grid-cols-[auto_1fr]">
                                <div className="flex flex-col items-center gap-3">
                                    <div
                                        aria-label="Authenticator QR Code"
                                        className="rounded-xl bg-white p-3 shadow-inner"
                                        dangerouslySetInnerHTML={{
                                            __html: pendingSetup.qr_code_svg,
                                        }}
                                    />
                                    <span className="text-[11px] text-slate-400">
                                        Scan with your authenticator app
                                    </span>
                                </div>

                                <div className="space-y-5">
                                    <div className="space-y-2">
                                        <Label className="text-xs text-slate-300">
                                            Manual Setup Key (if camera scan is
                                            unavailable)
                                        </Label>
                                        <div className="flex flex-wrap items-center gap-2">
                                            <code className="min-w-0 flex-1 rounded-lg border border-[#00B8F8]/20 bg-[#0D0D1B] px-3 py-2 font-mono text-xs break-all text-[#00B8F8]">
                                                {pendingSetup.secret}
                                            </code>
                                            <Button
                                                type="button"
                                                size="sm"
                                                variant="outline"
                                                onClick={copySecret}
                                                className="border-[#00B8F8]/25 bg-[#0D0D1B] text-white hover:bg-[#1D2340]"
                                            >
                                                {copiedSecret ? (
                                                    <Check className="mr-1.5 h-3.5 w-3.5 text-[#00B8F8]" />
                                                ) : (
                                                    <Copy className="mr-1.5 h-3.5 w-3.5" />
                                                )}
                                                {copiedSecret
                                                    ? 'Copied'
                                                    : 'Copy'}
                                            </Button>
                                        </div>
                                    </div>

                                    <form
                                        onSubmit={handleConfirmTwoFactor}
                                        className="space-y-3"
                                        noValidate
                                    >
                                        <div className="space-y-1.5">
                                            <Label
                                                htmlFor="confirm-code"
                                                className="text-slate-200"
                                            >
                                                Confirm 6-Digit Verification
                                                Code
                                            </Label>
                                            <Input
                                                id="confirm-code"
                                                name="code"
                                                inputMode="numeric"
                                                maxLength={6}
                                                autoComplete="one-time-code"
                                                placeholder="123456"
                                                value={confirmForm.data.code}
                                                onChange={(e) =>
                                                    confirmForm.setData(
                                                        'code',
                                                        e.target.value,
                                                    )
                                                }
                                                aria-invalid={Boolean(
                                                    confirmForm.errors.code,
                                                )}
                                                className="h-11 max-w-xs border-[#00B8F8]/25 bg-[#0D0D1B] font-mono text-base tracking-widest text-white placeholder:text-slate-500"
                                            />
                                            {confirmForm.errors.code && (
                                                <p className="text-xs font-medium text-red-400">
                                                    {confirmForm.errors.code}
                                                </p>
                                            )}
                                        </div>

                                        <div className="flex flex-wrap items-center gap-2.5">
                                            <Button
                                                type="submit"
                                                disabled={
                                                    confirmForm.processing
                                                }
                                                className="bg-gradient-to-r from-[#00B8F8] to-[#0070F8] text-white hover:opacity-95"
                                            >
                                                {confirmForm.processing
                                                    ? 'Confirming...'
                                                    : 'Confirm & Activate 2FA'}
                                            </Button>
                                            <Button
                                                type="button"
                                                variant="outline"
                                                onClick={cancelTwoFactorSetup}
                                                className="border-[#00B8F8]/20 bg-transparent text-slate-300 hover:bg-[#1D2340] hover:text-white"
                                            >
                                                Cancel Setup
                                            </Button>
                                        </div>
                                    </form>
                                </div>
                            </div>
                        </CardContent>
                    )}

                    {twoFactorEnabled && (
                        <CardContent className="space-y-6 border-t border-[#00B8F8]/15 pt-6">
                            <div className="flex flex-col justify-between gap-4 rounded-xl border border-[#00B8F8]/20 bg-[#0D0D1B]/70 p-4 sm:flex-row sm:items-center">
                                <div>
                                    <h4 className="text-sm font-medium text-white">
                                        Recovery Codes ({remainingRecoveryCodes}{' '}
                                        remaining)
                                    </h4>
                                    <p className="mt-1 text-xs text-slate-400">
                                        Regenerating invalidates all unused
                                        recovery codes and creates a fresh set
                                        of 8 codes.
                                    </p>
                                </div>
                                <Button
                                    type="button"
                                    variant="outline"
                                    disabled={regenerating}
                                    onClick={handleRegenerateCodes}
                                    className="shrink-0 border-[#00B8F8]/30 bg-[#151729] text-white hover:bg-[#1D2340]"
                                >
                                    <RefreshCw className="mr-2 h-3.5 w-3.5" />
                                    {regenerating
                                        ? 'Generating...'
                                        : 'Regenerate Recovery Codes'}
                                </Button>
                            </div>

                            <form
                                onSubmit={handleDisableTwoFactor}
                                className="space-y-4 rounded-xl border border-red-500/25 bg-red-500/5 p-4 sm:p-5"
                                noValidate
                            >
                                <div className="flex items-start gap-2.5">
                                    <ShieldOff className="mt-0.5 h-4 w-4 shrink-0 text-red-400" />
                                    <div>
                                        <h4 className="text-sm font-semibold text-white">
                                            Disable Two-Factor Authentication
                                        </h4>
                                        <p className="mt-0.5 text-xs text-slate-400">
                                            Requires both your current account
                                            password and a valid authenticator
                                            or recovery code.
                                        </p>
                                    </div>
                                </div>

                                <div className="grid gap-4 sm:grid-cols-2">
                                    <div className="space-y-1.5">
                                        <Label
                                            htmlFor="disable-current-password"
                                            className="text-slate-200"
                                        >
                                            Current Password
                                        </Label>
                                        <div className="relative">
                                            <Input
                                                id="disable-current-password"
                                                type={
                                                    showDisablePassword
                                                        ? 'text'
                                                        : 'password'
                                                }
                                                name="current_password"
                                                autoComplete="current-password"
                                                value={
                                                    disableForm.data
                                                        .current_password
                                                }
                                                onChange={(e) =>
                                                    disableForm.setData(
                                                        'current_password',
                                                        e.target.value,
                                                    )
                                                }
                                                aria-invalid={Boolean(
                                                    disableForm.errors
                                                        .current_password,
                                                )}
                                                className="h-10 border-[#00B8F8]/20 bg-[#0D0D1B] pr-10 text-white"
                                            />
                                            <button
                                                type="button"
                                                onClick={() =>
                                                    setShowDisablePassword(
                                                        (prev) => !prev,
                                                    )
                                                }
                                                aria-label={
                                                    showDisablePassword
                                                        ? 'Hide password'
                                                        : 'Show password'
                                                }
                                                className="absolute top-1/2 right-2.5 -translate-y-1/2 text-slate-400 hover:text-white"
                                            >
                                                {showDisablePassword ? (
                                                    <EyeOff className="h-4 w-4" />
                                                ) : (
                                                    <Eye className="h-4 w-4" />
                                                )}
                                            </button>
                                        </div>
                                        {disableForm.errors
                                            .current_password && (
                                            <p className="text-xs font-medium text-red-400">
                                                {
                                                    disableForm.errors
                                                        .current_password
                                                }
                                            </p>
                                        )}
                                    </div>

                                    <div className="space-y-1.5">
                                        <Label
                                            htmlFor="disable-code"
                                            className="text-slate-200"
                                        >
                                            Authenticator OTP or Recovery Code
                                        </Label>
                                        <Input
                                            id="disable-code"
                                            name="code"
                                            autoComplete="one-time-code"
                                            placeholder="6-digit OTP or recovery code"
                                            value={disableForm.data.code}
                                            onChange={(e) =>
                                                disableForm.setData(
                                                    'code',
                                                    e.target.value,
                                                )
                                            }
                                            aria-invalid={Boolean(
                                                disableForm.errors.code,
                                            )}
                                            className="h-10 border-[#00B8F8]/20 bg-[#0D0D1B] font-mono text-white placeholder:font-sans placeholder:text-slate-500"
                                        />
                                        {disableForm.errors.code && (
                                            <p className="text-xs font-medium text-red-400">
                                                {disableForm.errors.code}
                                            </p>
                                        )}
                                    </div>
                                </div>

                                <Button
                                    type="submit"
                                    variant="destructive"
                                    disabled={disableForm.processing}
                                    className="bg-red-600 text-white hover:bg-red-700"
                                >
                                    {disableForm.processing
                                        ? 'Verifying...'
                                        : 'Disable Two-Factor Authentication'}
                                </Button>
                            </form>
                        </CardContent>
                    )}
                </Card>

                <Card className="border-[#00B8F8]/20 bg-[#151729] text-white">
                    <CardHeader>
                        <div className="flex items-center gap-2">
                            <Activity className="h-4 w-4 text-[#00B8F8]" />
                            <CardTitle className="text-base text-white">
                                Security Audit Log
                            </CardTitle>
                        </div>
                        <CardDescription className="text-xs text-slate-400">
                            Latest administrator authentication and two-factor
                            verification events stored in MongoDB.
                        </CardDescription>
                    </CardHeader>
                    <CardContent>
                        {recentLogs.length === 0 ? (
                            <p className="text-xs text-slate-400">
                                No security audit entries recorded yet.
                            </p>
                        ) : (
                            <div className="divide-y divide-[#00B8F8]/10">
                                {recentLogs.map((log) => (
                                    <div
                                        key={log.id}
                                        className="flex flex-col justify-between gap-1.5 py-3 text-xs sm:flex-row sm:items-center"
                                    >
                                        <div className="min-w-0 space-y-0.5">
                                            <p className="font-medium text-slate-100">
                                                {log.description}
                                            </p>
                                            <p className="truncate text-slate-400">
                                                <span className="font-mono text-[#00B8F8]">
                                                    {log.action}
                                                </span>
                                                {log.admin_email
                                                    ? ` • ${log.admin_email}`
                                                    : ''}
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
                        )}
                    </CardContent>
                </Card>
            </div>
        </AdminLayout>
    );
}
