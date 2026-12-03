import { Head, router, usePage } from '@inertiajs/react';
import {
    ArrowLeft,
    ArrowRight,
    CheckCircle2,
    Eye,
    EyeOff,
    KeyRound,
    Loader2,
    Mail,
    ShieldCheck,
} from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { useState, type FormEvent } from 'react';
import { BrandLogo } from '@/components/brand/BrandLogo';
import { Alert, AlertDescription } from '@/components/ui/alert';
import { Button } from '@/components/ui/button';
import { Checkbox } from '@/components/ui/checkbox';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { cn } from '@/lib/utils';

type LoginPageProps = {
    status?: string | null;
};

type VaultStep = 'email' | 'lock' | 'unlocking';

function getXsrfToken(): string {
    const match = document.cookie.match(/(?:^|;\s*)XSRF-TOKEN=([^;]+)/);
    return match ? decodeURIComponent(match[1]) : '';
}

export default function AdminLoginPage({ status }: LoginPageProps) {
    const { flash } = usePage().props;

    const [step, setStep] = useState<VaultStep>('email');
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [remember, setRemember] = useState(false);
    const [showPassword, setShowPassword] = useState(false);
    const [processing, setProcessing] = useState(false);
    const [shakeLock, setShakeLock] = useState(false);
    const [errorMessage, setErrorMessage] = useState<string | null>(null);

    const statusMessage = status ?? flash?.status ?? null;

    const handleEmailSubmit = (event: FormEvent<HTMLFormElement>) => {
        event.preventDefault();
        setErrorMessage(null);

        const trimmed = email.trim();
        if (!trimmed || !trimmed.includes('@')) {
            setErrorMessage(
                'Please enter a valid administrator email address.',
            );
            return;
        }

        setEmail(trimmed);
        setStep('lock');
    };

    const triggerLockShake = (message: string) => {
        setErrorMessage(message);
        setShakeLock(true);
        setTimeout(() => setShakeLock(false), 550);
    };

    const handleUnlockSubmit = async (event: FormEvent<HTMLFormElement>) => {
        event.preventDefault();
        setErrorMessage(null);

        if (!password) {
            triggerLockShake('Please enter your vault password.');
            return;
        }

        setProcessing(true);

        try {
            const response = await fetch('/admin/login', {
                method: 'POST',
                credentials: 'same-origin',
                headers: {
                    'Content-Type': 'application/json',
                    Accept: 'application/json',
                    'X-XSRF-TOKEN': getXsrfToken(),
                },
                body: JSON.stringify({
                    email,
                    password,
                    remember,
                }),
            });

            if (response.redirected) {
                const targetUrl = response.url;
                setStep('unlocking');
                setTimeout(() => {
                    router.visit(targetUrl);
                }, 1250);
                return;
            }

            if (response.status === 422) {
                const payload = (await response.json().catch(() => null)) as {
                    message?: string;
                    errors?: Record<string, string[]>;
                } | null;

                const firstFieldError =
                    payload?.errors?.email?.[0] ??
                    payload?.errors?.password?.[0] ??
                    payload?.message ??
                    'The provided credentials do not match our administrator records.';

                triggerLockShake(firstFieldError);
                setPassword('');
                return;
            }

            if (response.status === 429) {
                triggerLockShake(
                    'Too many sign-in attempts. Please wait a moment and try again.',
                );
                return;
            }

            if (response.ok) {
                setStep('unlocking');
                setTimeout(() => {
                    router.visit('/admin');
                }, 1250);
                return;
            }

            triggerLockShake(
                'Unable to verify administrator credentials. Please try again.',
            );
        } catch {
            triggerLockShake('Network error while contacting the server.');
        } finally {
            setProcessing(false);
        }
    };

    const isUnlocking = step === 'unlocking';

    return (
        <>
            <Head title="Admin Vault | Dream2Dev" />
            <div className="relative flex min-h-screen flex-col justify-center overflow-x-hidden bg-[#090A0F] px-4 py-10 text-slate-100 sm:px-6">
                {/* Warm Obsidian & Champagne-Gold Vault Ambiance */}
                <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 overflow-hidden"
                >
                    <div className="absolute -top-36 left-1/2 h-[420px] w-[420px] -translate-x-1/2 rounded-full bg-amber-500/10 blur-[140px]" />
                    <div className="absolute right-0 bottom-0 h-80 w-80 rounded-full bg-emerald-500/8 blur-[130px]" />
                    <div className="absolute inset-0 bg-[radial-gradient(#ffffff0d_1px,transparent_1px)] [background-size:28px_28px] opacity-40" />
                </div>

                <div className="relative mx-auto w-full max-w-md">
                    {/* Header */}
                    <div className="mb-7 flex flex-col items-center text-center">
                        <BrandLogo
                            size="md"
                            theme="dark"
                            showText
                            showTagline
                        />
                        <div className="mt-4 inline-flex items-center gap-2 rounded-full border border-amber-400/25 bg-amber-500/10 px-3.5 py-1 text-xs font-semibold tracking-wide text-amber-300">
                            <ShieldCheck className="h-3.5 w-3.5" />
                            <span>Restricted Admin Vault</span>
                        </div>
                    </div>

                    {statusMessage && (
                        <Alert className="mb-5 border-amber-400/30 bg-amber-500/10 text-amber-100">
                            <AlertDescription>{statusMessage}</AlertDescription>
                        </Alert>
                    )}

                    <AnimatePresence mode="wait">
                        {/* STEP 1: EMAIL BLOCK + SUBMIT */}
                        {step === 'email' && (
                            <motion.div
                                key="step-email"
                                initial={{ opacity: 0, y: 18, scale: 0.98 }}
                                animate={{ opacity: 1, y: 0, scale: 1 }}
                                exit={{ opacity: 0, y: -16, scale: 0.96 }}
                                transition={{ duration: 0.3, ease: 'easeOut' }}
                                className="rounded-3xl border border-white/10 bg-[#12141C]/95 p-6 shadow-[0_28px_70px_-20px_rgba(0,0,0,0.85)] backdrop-blur-xl sm:p-8"
                            >
                                <div className="mb-6">
                                    <span className="font-mono text-[11px] font-semibold tracking-wider text-amber-400 uppercase">
                                        Step 01 • Identity
                                    </span>
                                    <h1 className="mt-1.5 text-xl font-bold tracking-tight text-white sm:text-2xl">
                                        Enter Administrator Email
                                    </h1>
                                    <p className="mt-1.5 text-sm text-slate-400">
                                        Verify your admin email to reveal the
                                        security lock.
                                    </p>
                                </div>

                                {errorMessage && (
                                    <div className="mb-4 rounded-xl border border-red-500/35 bg-red-950/40 px-3.5 py-2.5 text-xs font-medium text-red-300">
                                        {errorMessage}
                                    </div>
                                )}

                                <form
                                    onSubmit={handleEmailSubmit}
                                    className="space-y-5"
                                    noValidate
                                >
                                    <div className="space-y-2">
                                        <Label
                                            htmlFor="email"
                                            className="text-xs font-semibold tracking-wide text-slate-300 uppercase"
                                        >
                                            Admin Email
                                        </Label>
                                        <div className="relative">
                                            <Mail className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-amber-400" />
                                            <Input
                                                id="email"
                                                name="email"
                                                type="email"
                                                autoComplete="email"
                                                autoFocus
                                                required
                                                value={email}
                                                onChange={(e) => {
                                                    setErrorMessage(null);
                                                    setEmail(e.target.value);
                                                }}
                                                placeholder="admin@dream2dev.in"
                                                className="h-12 rounded-xl border-white/15 bg-[#090A0F] pl-10 text-white placeholder:text-slate-600 focus-visible:border-amber-400 focus-visible:ring-amber-400/25"
                                            />
                                        </div>
                                    </div>

                                    <Button
                                        type="submit"
                                        className="h-12 w-full rounded-xl border-0 bg-gradient-to-r from-amber-500 to-amber-600 font-semibold text-slate-950 shadow-lg shadow-amber-500/20 transition-all hover:from-amber-400 hover:to-amber-500"
                                    >
                                        Proceed to Security Lock
                                        <ArrowRight className="ml-2 h-4 w-4" />
                                    </Button>
                                </form>
                            </motion.div>
                        )}

                        {/* STEP 2 & 3: THE LOCK APPEARS + PASSWORD ON THE LOCK + KEY ANIMATION */}
                        {(step === 'lock' || step === 'unlocking') && (
                            <motion.div
                                key="step-lock"
                                initial={{ opacity: 0, scale: 0.9, y: 24 }}
                                animate={
                                    shakeLock
                                        ? {
                                              opacity: 1,
                                              scale: 1,
                                              y: 0,
                                              x: [0, -10, 10, -8, 8, -4, 4, 0],
                                          }
                                        : { opacity: 1, scale: 1, y: 0, x: 0 }
                                }
                                transition={{ duration: 0.45, ease: 'easeOut' }}
                                className="relative flex flex-col items-center pt-16"
                            >
                                {/* Padlock Shackle (Slides Up & Rotates Open on Unlock) */}
                                <motion.div
                                    animate={
                                        isUnlocking
                                            ? { y: -22, rotate: -14 }
                                            : { y: 0, rotate: 0 }
                                    }
                                    transition={{
                                        delay: isUnlocking ? 0.55 : 0,
                                        duration: 0.4,
                                        type: 'spring',
                                        stiffness: 220,
                                        damping: 16,
                                    }}
                                    className="pointer-events-none absolute top-0 left-1/2 z-0 origin-bottom-left -translate-x-1/2"
                                >
                                    <div
                                        className={cn(
                                            'h-24 w-40 rounded-t-full border-[14px] border-b-0 transition-colors duration-300',
                                            isUnlocking
                                                ? 'border-emerald-400 shadow-[0_0_28px_rgba(16,185,129,0.45)]'
                                                : 'border-slate-500/80 shadow-inner',
                                        )}
                                    />
                                </motion.div>

                                {/* Padlock Body containing Password Block */}
                                <div
                                    className={cn(
                                        'relative z-10 w-full rounded-3xl border p-6 shadow-[0_30px_80px_-20px_rgba(0,0,0,0.9)] backdrop-blur-xl transition-colors duration-500 sm:p-8',
                                        isUnlocking
                                            ? 'border-emerald-400/50 bg-[#0F1B17]/95'
                                            : 'border-amber-400/25 bg-[#141720]/95',
                                    )}
                                >
                                    {/* Keyhole + Animated Key Entry */}
                                    <div className="relative mx-auto mb-5 flex h-16 w-full items-center justify-center">
                                        {/* Center Keyhole Cylinder */}
                                        <div
                                            className={cn(
                                                'relative flex h-14 w-14 items-center justify-center rounded-full border-2 transition-colors duration-300',
                                                isUnlocking
                                                    ? 'border-emerald-400 bg-emerald-500/15 shadow-[0_0_24px_rgba(16,185,129,0.45)]'
                                                    : 'border-amber-400/40 bg-[#090A0F]',
                                            )}
                                        >
                                            {isUnlocking ? (
                                                <CheckCircle2 className="h-7 w-7 text-emerald-400" />
                                            ) : (
                                                <div className="flex flex-col items-center">
                                                    <span className="h-3 w-3 rounded-full bg-amber-400/80" />
                                                    <span className="-mt-0.5 h-4 w-1.5 rounded-b bg-amber-400/80" />
                                                </div>
                                            )}
                                        </div>

                                        {/* Animated Golden Key entering from the right & turning */}
                                        {isUnlocking && (
                                            <motion.div
                                                initial={{
                                                    x: 90,
                                                    opacity: 0,
                                                    rotate: 0,
                                                }}
                                                animate={{
                                                    x: [90, 0, 0],
                                                    opacity: [0, 1, 1],
                                                    rotate: [0, 0, 90],
                                                }}
                                                transition={{
                                                    duration: 0.75,
                                                    times: [0, 0.5, 1],
                                                    ease: 'easeInOut',
                                                }}
                                                className="pointer-events-none absolute z-20 flex items-center justify-center text-amber-400 drop-shadow-[0_0_14px_rgba(251,191,36,0.75)]"
                                            >
                                                <KeyRound className="h-9 w-9" />
                                            </motion.div>
                                        )}
                                    </div>

                                    <div className="mb-5 text-center">
                                        <p className="font-mono text-[11px] font-semibold tracking-wider text-amber-400 uppercase">
                                            {isUnlocking
                                                ? 'Key Accepted • Unlocking'
                                                : 'Step 02 • Security Lock'}
                                        </p>
                                        <h2 className="mt-1 text-lg font-bold text-white">
                                            {isUnlocking
                                                ? 'Opening Admin Dashboard...'
                                                : 'Enter Vault Password'}
                                        </h2>
                                        <p className="mt-1 truncate text-xs text-slate-400">
                                            {email}
                                        </p>
                                    </div>

                                    {errorMessage && (
                                        <div className="mb-4 rounded-xl border border-red-500/35 bg-red-950/40 px-3.5 py-2.5 text-center text-xs font-medium text-red-300">
                                            {errorMessage}
                                        </div>
                                    )}

                                    <form
                                        onSubmit={handleUnlockSubmit}
                                        className="space-y-4"
                                        noValidate
                                    >
                                        <div className="space-y-2">
                                            <Label
                                                htmlFor="password"
                                                className="text-xs font-semibold tracking-wide text-slate-300 uppercase"
                                            >
                                                Password
                                            </Label>
                                            <div className="relative">
                                                <KeyRound className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-amber-400" />
                                                <Input
                                                    id="password"
                                                    name="password"
                                                    type={
                                                        showPassword
                                                            ? 'text'
                                                            : 'password'
                                                    }
                                                    autoComplete="current-password"
                                                    autoFocus
                                                    required
                                                    disabled={
                                                        processing ||
                                                        isUnlocking
                                                    }
                                                    value={password}
                                                    onChange={(e) => {
                                                        setErrorMessage(null);
                                                        setPassword(
                                                            e.target.value,
                                                        );
                                                    }}
                                                    placeholder="••••••••••••"
                                                    className="h-12 rounded-xl border-white/15 bg-[#090A0F] pr-11 pl-10 text-white placeholder:text-slate-600 focus-visible:border-amber-400 focus-visible:ring-amber-400/25"
                                                />
                                                <button
                                                    type="button"
                                                    onClick={() =>
                                                        setShowPassword(
                                                            (prev) => !prev,
                                                        )
                                                    }
                                                    aria-label={
                                                        showPassword
                                                            ? 'Hide password'
                                                            : 'Show password'
                                                    }
                                                    className="absolute top-1/2 right-3 -translate-y-1/2 rounded-md p-1 text-slate-400 transition-colors hover:text-white"
                                                >
                                                    {showPassword ? (
                                                        <EyeOff className="h-4 w-4" />
                                                    ) : (
                                                        <Eye className="h-4 w-4" />
                                                    )}
                                                </button>
                                            </div>
                                        </div>

                                        <div className="flex items-center justify-between text-xs">
                                            <label className="flex cursor-pointer items-center gap-2 text-slate-300">
                                                <Checkbox
                                                    checked={remember}
                                                    disabled={
                                                        processing ||
                                                        isUnlocking
                                                    }
                                                    onCheckedChange={(
                                                        checked,
                                                    ) =>
                                                        setRemember(
                                                            checked === true,
                                                        )
                                                    }
                                                    className="border-white/25 data-[state=checked]:border-amber-400 data-[state=checked]:bg-amber-500 data-[state=checked]:text-slate-950"
                                                />
                                                <span>Keep me signed in</span>
                                            </label>

                                            <button
                                                type="button"
                                                disabled={
                                                    processing || isUnlocking
                                                }
                                                onClick={() => {
                                                    setPassword('');
                                                    setErrorMessage(null);
                                                    setStep('email');
                                                }}
                                                className="inline-flex items-center gap-1 font-medium text-amber-400 hover:underline disabled:opacity-50"
                                            >
                                                <ArrowLeft className="h-3 w-3" />
                                                Change email
                                            </button>
                                        </div>

                                        <Button
                                            type="submit"
                                            disabled={processing || isUnlocking}
                                            className={cn(
                                                'h-12 w-full rounded-xl border-0 font-semibold shadow-lg transition-all',
                                                isUnlocking
                                                    ? 'bg-emerald-500 text-slate-950 shadow-emerald-500/25'
                                                    : 'bg-gradient-to-r from-amber-500 to-amber-600 text-slate-950 shadow-amber-500/20 hover:from-amber-400 hover:to-amber-500',
                                            )}
                                        >
                                            {processing ? (
                                                <>
                                                    <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                                                    Verifying Key...
                                                </>
                                            ) : isUnlocking ? (
                                                <>
                                                    <CheckCircle2 className="mr-2 h-4 w-4" />
                                                    Vault Unlocked
                                                </>
                                            ) : (
                                                <>
                                                    <KeyRound className="mr-2 h-4 w-4" />
                                                    Unlock Vault
                                                </>
                                            )}
                                        </Button>
                                    </form>
                                </div>
                            </motion.div>
                        )}
                    </AnimatePresence>
                </div>
            </div>
        </>
    );
}
