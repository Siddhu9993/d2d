import { Head, useForm, usePage } from '@inertiajs/react';
import { Eye, EyeOff, Lock, Mail, ShieldCheck } from 'lucide-react';
import { useState, type FormEvent } from 'react';
import { BrandLogo } from '@/components/brand/BrandLogo';
import { Alert, AlertDescription } from '@/components/ui/alert';
import { Button } from '@/components/ui/button';
import { Checkbox } from '@/components/ui/checkbox';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';

type LoginPageProps = {
    status?: string | null;
};

export default function AdminLoginPage({ status }: LoginPageProps) {
    const { flash } = usePage().props;
    const [showPassword, setShowPassword] = useState(false);

    const { data, setData, post, processing, errors, reset } = useForm({
        email: '',
        password: '',
        remember: false,
    });

    const statusMessage = status ?? flash?.status ?? null;

    const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
        event.preventDefault();

        post('/admin/login', {
            onFinish: () => reset('password'),
        });
    };

    return (
        <>
            <Head title="Admin Sign In | Dream2Dev" />
            <div className="relative flex min-h-screen flex-col justify-center overflow-x-hidden bg-[#0D0D1B] px-4 py-10 text-white sm:px-6">
                <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 overflow-hidden"
                >
                    <div className="absolute -top-32 left-1/2 h-96 w-96 -translate-x-1/2 rounded-full bg-[#0070F8]/15 blur-3xl" />
                    <div className="absolute right-0 bottom-0 h-72 w-72 rounded-full bg-[#00B8F8]/10 blur-3xl" />
                </div>

                <div className="relative mx-auto w-full max-w-md">
                    <div className="mb-8 flex flex-col items-center text-center">
                        <BrandLogo size="lg" showText showTagline />
                        <div className="mt-4 inline-flex items-center gap-2 rounded-full border border-[#00B8F8]/25 bg-[#151729] px-3 py-1 text-xs font-medium text-[#00B8F8]">
                            <ShieldCheck className="h-3.5 w-3.5" />
                            <span>Administrator Access</span>
                        </div>
                    </div>

                    <div className="rounded-2xl border border-[#00B8F8]/20 bg-[#151729]/95 p-6 shadow-[0_24px_60px_-20px_rgba(0,0,0,0.75)] backdrop-blur sm:p-8">
                        <div className="mb-6">
                            <h1 className="text-xl font-bold tracking-tight text-white sm:text-2xl">
                                Sign in to Admin Portal
                            </h1>
                            <p className="mt-1.5 text-sm text-slate-400">
                                Authorized Dream2Dev administrators only.
                            </p>
                        </div>

                        {statusMessage && (
                            <Alert className="mb-5 border-[#00B8F8]/30 bg-[#0070F8]/10 text-slate-100">
                                <AlertDescription>
                                    {statusMessage}
                                </AlertDescription>
                            </Alert>
                        )}

                        <form
                            onSubmit={handleSubmit}
                            className="space-y-5"
                            noValidate
                        >
                            <div className="space-y-2">
                                <Label
                                    htmlFor="email"
                                    className="text-slate-200"
                                >
                                    Email Address
                                </Label>
                                <div className="relative">
                                    <Mail className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-slate-400" />
                                    <Input
                                        id="email"
                                        type="email"
                                        name="email"
                                        autoComplete="email"
                                        autoFocus
                                        required
                                        value={data.email}
                                        onChange={(e) =>
                                            setData('email', e.target.value)
                                        }
                                        placeholder="admin@dream2dev.in"
                                        aria-invalid={Boolean(errors.email)}
                                        className="h-11 border-[#00B8F8]/20 bg-[#0D0D1B] pl-10 text-white placeholder:text-slate-500 focus-visible:border-[#00B8F8] focus-visible:ring-[#00B8F8]/25"
                                    />
                                </div>
                                {errors.email && (
                                    <p className="text-xs font-medium text-red-400">
                                        {errors.email}
                                    </p>
                                )}
                            </div>

                            <div className="space-y-2">
                                <Label
                                    htmlFor="password"
                                    className="text-slate-200"
                                >
                                    Password
                                </Label>
                                <div className="relative">
                                    <Lock className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-slate-400" />
                                    <Input
                                        id="password"
                                        type={
                                            showPassword ? 'text' : 'password'
                                        }
                                        name="password"
                                        autoComplete="current-password"
                                        required
                                        value={data.password}
                                        onChange={(e) =>
                                            setData('password', e.target.value)
                                        }
                                        placeholder="Enter your password"
                                        aria-invalid={Boolean(errors.password)}
                                        className="h-11 border-[#00B8F8]/20 bg-[#0D0D1B] pr-11 pl-10 text-white placeholder:text-slate-500 focus-visible:border-[#00B8F8] focus-visible:ring-[#00B8F8]/25"
                                    />
                                    <button
                                        type="button"
                                        onClick={() =>
                                            setShowPassword((prev) => !prev)
                                        }
                                        aria-label={
                                            showPassword
                                                ? 'Hide password'
                                                : 'Show password'
                                        }
                                        className="absolute top-1/2 right-3 -translate-y-1/2 rounded-md p-1 text-slate-400 transition-colors hover:text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-[#00B8F8]"
                                    >
                                        {showPassword ? (
                                            <EyeOff className="h-4 w-4" />
                                        ) : (
                                            <Eye className="h-4 w-4" />
                                        )}
                                    </button>
                                </div>
                                {errors.password && (
                                    <p className="text-xs font-medium text-red-400">
                                        {errors.password}
                                    </p>
                                )}
                            </div>

                            <div className="flex items-center gap-2.5">
                                <Checkbox
                                    id="remember"
                                    checked={data.remember}
                                    onCheckedChange={(checked) =>
                                        setData('remember', checked === true)
                                    }
                                    className="border-[#00B8F8]/40 data-[state=checked]:border-[#0070F8] data-[state=checked]:bg-[#0070F8]"
                                />
                                <Label
                                    htmlFor="remember"
                                    className="cursor-pointer text-sm font-normal text-slate-300"
                                >
                                    Keep this device signed in
                                </Label>
                            </div>

                            <Button
                                type="submit"
                                disabled={processing}
                                className="h-11 w-full bg-gradient-to-r from-[#00B8F8] to-[#0070F8] text-sm font-semibold text-white shadow-[0_12px_30px_-10px_rgba(0,184,248,0.65)] transition-opacity hover:opacity-95 disabled:opacity-60"
                            >
                                {processing
                                    ? 'Verifying credentials...'
                                    : 'Sign In'}
                            </Button>
                        </form>
                    </div>

                    <p className="mt-6 text-center text-xs text-slate-500">
                        Protected by MongoDB session isolation, rate limiting,
                        and optional TOTP two-factor verification.
                    </p>
                </div>
            </div>
        </>
    );
}
