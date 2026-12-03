import { Head, Link, useForm } from '@inertiajs/react';
import { REGEXP_ONLY_DIGITS } from 'input-otp';
import { ArrowLeft, KeyRound, ShieldCheck } from 'lucide-react';
import { useState, type FormEvent } from 'react';
import { BrandLogo } from '@/components/brand/BrandLogo';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import {
    InputOTP,
    InputOTPGroup,
    InputOTPSlot,
} from '@/components/ui/input-otp';
import { Label } from '@/components/ui/label';

type TwoFactorChallengeProps = {
    email: string;
};

export default function AdminTwoFactorChallengePage({
    email,
}: TwoFactorChallengeProps) {
    const [useRecoveryMode, setUseRecoveryMode] = useState(false);

    const { data, setData, post, processing, errors, clearErrors } = useForm({
        code: '',
        recovery_code: '',
    });

    const toggleMode = () => {
        clearErrors();
        setData({
            code: '',
            recovery_code: '',
        });
        setUseRecoveryMode((prev) => !prev);
    };

    const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
        event.preventDefault();
        post('/admin/two-factor-challenge');
    };

    return (
        <>
            <Head title="Two-Factor Verification | Dream2Dev Admin" />
            <div className="relative flex min-h-screen flex-col justify-center overflow-x-hidden bg-[#0D0D1B] px-4 py-10 text-white sm:px-6">
                <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 overflow-hidden"
                >
                    <div className="absolute -top-32 left-1/2 h-96 w-96 -translate-x-1/2 rounded-full bg-[#0070F8]/15 blur-3xl" />
                </div>

                <div className="relative mx-auto w-full max-w-md">
                    <div className="mb-8 flex flex-col items-center text-center">
                        <BrandLogo size="lg" showText showTagline />
                    </div>

                    <div className="rounded-2xl border border-[#00B8F8]/20 bg-[#151729]/95 p-6 shadow-[0_24px_60px_-20px_rgba(0,0,0,0.75)] sm:p-8">
                        <div className="mb-6 flex items-start gap-3">
                            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-[#00B8F8]/30 bg-[#0070F8]/15 text-[#00B8F8]">
                                {useRecoveryMode ? (
                                    <KeyRound className="h-5 w-5" />
                                ) : (
                                    <ShieldCheck className="h-5 w-5" />
                                )}
                            </div>
                            <div className="min-w-0">
                                <h1 className="text-lg font-bold text-white sm:text-xl">
                                    {useRecoveryMode
                                        ? 'Recovery Code Verification'
                                        : 'Two-Factor Authentication'}
                                </h1>
                                <p className="mt-1 text-xs break-all text-slate-400">
                                    Verifying sign in for{' '}
                                    <span className="text-slate-200">
                                        {email}
                                    </span>
                                </p>
                            </div>
                        </div>

                        <form
                            onSubmit={handleSubmit}
                            className="space-y-5"
                            noValidate
                        >
                            {useRecoveryMode ? (
                                <div className="space-y-2">
                                    <Label
                                        htmlFor="recovery_code"
                                        className="text-slate-200"
                                    >
                                        Single-Use Recovery Code
                                    </Label>
                                    <Input
                                        id="recovery_code"
                                        name="recovery_code"
                                        type="text"
                                        autoComplete="one-time-code"
                                        autoFocus
                                        placeholder="A1B2-C3D4"
                                        value={data.recovery_code}
                                        onChange={(e) =>
                                            setData(
                                                'recovery_code',
                                                e.target.value,
                                            )
                                        }
                                        aria-invalid={Boolean(
                                            errors.recovery_code,
                                        )}
                                        className="h-11 border-[#00B8F8]/20 bg-[#0D0D1B] font-mono tracking-wider text-white uppercase placeholder:text-slate-500 focus-visible:border-[#00B8F8]"
                                    />
                                    {errors.recovery_code && (
                                        <p className="text-xs font-medium text-red-400">
                                            {errors.recovery_code}
                                        </p>
                                    )}
                                </div>
                            ) : (
                                <div className="space-y-3">
                                    <Label className="block text-center text-slate-200">
                                        Enter the 6-digit authenticator code
                                    </Label>
                                    <div className="flex justify-center">
                                        <InputOTP
                                            maxLength={6}
                                            pattern={REGEXP_ONLY_DIGITS}
                                            value={data.code}
                                            onChange={(value) =>
                                                setData('code', value)
                                            }
                                            autoFocus
                                        >
                                            <InputOTPGroup className="gap-1.5 sm:gap-2">
                                                {[0, 1, 2, 3, 4, 5].map(
                                                    (index) => (
                                                        <InputOTPSlot
                                                            key={index}
                                                            index={index}
                                                            className="h-12 w-10 rounded-lg border border-[#00B8F8]/30 bg-[#0D0D1B] text-base font-semibold text-white sm:w-11"
                                                        />
                                                    ),
                                                )}
                                            </InputOTPGroup>
                                        </InputOTP>
                                    </div>
                                    {errors.code && (
                                        <p className="text-center text-xs font-medium text-red-400">
                                            {errors.code}
                                        </p>
                                    )}
                                </div>
                            )}

                            <Button
                                type="submit"
                                disabled={processing}
                                className="h-11 w-full bg-gradient-to-r from-[#00B8F8] to-[#0070F8] text-sm font-semibold text-white shadow-[0_12px_30px_-10px_rgba(0,184,248,0.65)] hover:opacity-95 disabled:opacity-60"
                            >
                                {processing
                                    ? 'Verifying code...'
                                    : 'Verify & Continue'}
                            </Button>
                        </form>

                        <div className="mt-5 flex flex-col items-center justify-between gap-3 border-t border-[#00B8F8]/15 pt-4 text-xs sm:flex-row">
                            <button
                                type="button"
                                onClick={toggleMode}
                                className="font-medium text-[#00B8F8] transition-colors hover:text-white"
                            >
                                {useRecoveryMode
                                    ? 'Use authenticator app code instead'
                                    : 'Use a recovery code instead'}
                            </button>

                            <Link
                                href="/admin/login"
                                className="inline-flex items-center gap-1 text-slate-400 transition-colors hover:text-white"
                            >
                                <ArrowLeft className="h-3.5 w-3.5" />
                                <span>Back to sign in</span>
                            </Link>
                        </div>
                    </div>
                </div>
            </div>
        </>
    );
}
