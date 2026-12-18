import { useForm, usePage } from '@inertiajs/react';
import {
    AlertCircle,
    CheckCircle2,
    Loader2,
    Send,
    ShieldCheck,
} from 'lucide-react';
import { useState, type FormEvent } from 'react';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from '@/components/ui/select';
import { Textarea } from '@/components/ui/textarea';
import type { Course, EnquirySuccessFlash } from '@/types';

type EnquiryFormProps = {
    courses: Course[];
    defaultCourseSlug?: string | null;
    defaultSourcePage?: string;
};

type FormValues = {
    full_name: string;
    phone: string;
    email: string;
    course_slug: string;
    education: string;
    experience_level: string;
    preferred_mode: string;
    preferred_contact_method: string;
    source_page: string;
    message: string;
    website_url: string;
};

export function EnquiryForm({
    courses,
    defaultCourseSlug = null,
    defaultSourcePage = 'contact',
}: EnquiryFormProps) {
    const publishedCourses = courses.filter((c) => c.is_published);
    const publishedSlugs = new Set(publishedCourses.map((c) => c.slug));

    const initialCourseSlug =
        defaultCourseSlug && publishedSlugs.has(defaultCourseSlug)
            ? defaultCourseSlug
            : '';

    const page = usePage<{
        flash?: { enquiry_success?: EnquirySuccessFlash | null };
    }>();

    const {
        data,
        setData,
        post,
        processing,
        errors,
        setError,
        clearErrors,
        reset,
    } = useForm<FormValues>({
        full_name: '',
        phone: '',
        email: '',
        course_slug: initialCourseSlug,
        education: '',
        experience_level: '',
        preferred_mode: '',
        preferred_contact_method: '',
        source_page: defaultCourseSlug ? 'course_detail' : defaultSourcePage,
        message: '',
        website_url: '',
    });

    const [serverFailure, setServerFailure] = useState<string | null>(null);
    const [submittedFlash, setSubmittedFlash] =
        useState<EnquirySuccessFlash | null>(
            page.props.flash?.enquiry_success ?? null,
        );

    const validateClient = (): boolean => {
        let valid = true;

        if (data.full_name.trim().length < 2) {
            setError('full_name', 'Please enter your full name.');
            valid = false;
        }

        const cleanedPhone = data.phone.replace(/[\s\-()]/g, '');
        if (!/^\+?[0-9]{10,15}$/.test(cleanedPhone)) {
            setError('phone', 'Enter a valid 10 to 15 digit phone number.');
            valid = false;
        }

        if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email.trim())) {
            setError('email', 'Enter a valid email address.');
            valid = false;
        }

        if (!data.course_slug || !publishedSlugs.has(data.course_slug)) {
            setError('course_slug', 'Please select a published course.');
            valid = false;
        }

        if (data.message.trim().length > 0 && data.message.trim().length < 10) {
            setError(
                'message',
                'If providing a message, please share at least 10 characters.',
            );
            valid = false;
        }

        return valid;
    };

    const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
        event.preventDefault();
        setServerFailure(null);
        setSubmittedFlash(null);
        clearErrors();

        if (data.website_url.trim() !== '') {
            return;
        }

        if (!validateClient()) {
            return;
        }

        post('/enquiries', {
            preserveScroll: true,
            onSuccess: (nextPage) => {
                const nextProps = nextPage.props as {
                    flash?: { enquiry_success?: EnquirySuccessFlash | null };
                };
                if (nextProps.flash?.enquiry_success) {
                    setSubmittedFlash(nextProps.flash.enquiry_success);
                }
                reset(
                    'full_name',
                    'phone',
                    'email',
                    'education',
                    'experience_level',
                    'preferred_mode',
                    'preferred_contact_method',
                    'message',
                    'website_url',
                );
            },
            onError: (formErrors) => {
                if (Object.keys(formErrors).length === 0) {
                    setServerFailure(
                        'Unable to submit your enquiry right now. Please try again shortly.',
                    );
                }
            },
        });
    };

    const hasValidationErrors = Object.keys(errors).length > 0;
    const activeSuccess =
        submittedFlash ?? page.props.flash?.enquiry_success ?? null;

    return (
        <div className="min-w-0 rounded-2xl border border-[#00B8F8]/25 bg-[#151729] p-5 sm:p-8">
            <div className="mb-6">
                <h2 className="text-xl font-bold text-white sm:text-2xl">
                    Student Course Enquiry
                </h2>
                <p className="mt-1.5 text-sm leading-relaxed text-slate-300">
                    Share your learning goals and the track you are interested
                    in so we can guide your next step.
                </p>
            </div>

            {(hasValidationErrors || serverFailure) && (
                <Alert className="mb-6 border-red-500/40 bg-red-950/30 text-white">
                    <AlertCircle className="h-4 w-4 text-red-400" />
                    <AlertTitle className="text-sm font-semibold text-white">
                        Unable to Submit Enquiry
                    </AlertTitle>
                    <AlertDescription className="text-xs leading-relaxed text-slate-200">
                        {serverFailure ??
                            'Please review the highlighted fields below and try again.'}
                    </AlertDescription>
                </Alert>
            )}

            {activeSuccess && !hasValidationErrors && !serverFailure && (
                <Alert className="mb-6 border-[#00B8F8]/50 bg-[#1D2340] text-white">
                    <CheckCircle2 className="h-4 w-4 text-[#00B8F8]" />
                    <AlertTitle className="text-sm font-semibold text-white">
                        Enquiry Received
                    </AlertTitle>
                    <AlertDescription className="text-xs leading-relaxed text-slate-200">
                        {activeSuccess.message}
                    </AlertDescription>
                </Alert>
            )}

            <form onSubmit={handleSubmit} noValidate className="space-y-5">
                <div className="sr-only" aria-hidden="true">
                    <label htmlFor="website_url">Website</label>
                    <input
                        id="website_url"
                        name="website_url"
                        type="text"
                        tabIndex={-1}
                        autoComplete="off"
                        value={data.website_url}
                        onChange={(e) => setData('website_url', e.target.value)}
                    />
                </div>

                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                    <div className="min-w-0 space-y-2">
                        <Label htmlFor="full_name" className="text-slate-200">
                            Full Name
                        </Label>
                        <Input
                            id="full_name"
                            name="full_name"
                            type="text"
                            autoComplete="name"
                            placeholder="Your full name"
                            value={data.full_name}
                            disabled={processing}
                            aria-invalid={Boolean(errors.full_name)}
                            aria-describedby={
                                errors.full_name ? 'full_name_error' : undefined
                            }
                            onChange={(e) => {
                                clearErrors('full_name');
                                setData('full_name', e.target.value);
                            }}
                            className="h-11 w-full border-[#00B8F8]/25 bg-[#0D0D1B] text-white placeholder:text-slate-500"
                        />
                        {errors.full_name && (
                            <p
                                id="full_name_error"
                                className="text-xs text-red-400"
                            >
                                {errors.full_name}
                            </p>
                        )}
                    </div>

                    <div className="min-w-0 space-y-2">
                        <Label htmlFor="phone" className="text-slate-200">
                            Phone Number
                        </Label>
                        <Input
                            id="phone"
                            name="phone"
                            type="tel"
                            autoComplete="tel"
                            placeholder="+91 98XXXXXXXX"
                            value={data.phone}
                            disabled={processing}
                            aria-invalid={Boolean(errors.phone)}
                            aria-describedby={
                                errors.phone ? 'phone_error' : undefined
                            }
                            onChange={(e) => {
                                clearErrors('phone');
                                setData('phone', e.target.value);
                            }}
                            className="h-11 w-full border-[#00B8F8]/25 bg-[#0D0D1B] text-white placeholder:text-slate-500"
                        />
                        {errors.phone && (
                            <p
                                id="phone_error"
                                className="text-xs text-red-400"
                            >
                                {errors.phone}
                            </p>
                        )}
                    </div>
                </div>

                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                    <div className="min-w-0 space-y-2">
                        <Label htmlFor="email" className="text-slate-200">
                            Email Address
                        </Label>
                        <Input
                            id="email"
                            name="email"
                            type="email"
                            autoComplete="email"
                            placeholder="you@example.com"
                            value={data.email}
                            disabled={processing}
                            aria-invalid={Boolean(errors.email)}
                            aria-describedby={
                                errors.email ? 'email_error' : undefined
                            }
                            onChange={(e) => {
                                clearErrors('email');
                                setData('email', e.target.value);
                            }}
                            className="h-11 w-full border-[#00B8F8]/25 bg-[#0D0D1B] text-white placeholder:text-slate-500"
                        />
                        {errors.email && (
                            <p
                                id="email_error"
                                className="text-xs text-red-400"
                            >
                                {errors.email}
                            </p>
                        )}
                    </div>

                    <div className="min-w-0 space-y-2">
                        <Label htmlFor="course_slug" className="text-slate-200">
                            Interested Course
                        </Label>
                        <Select
                            value={data.course_slug}
                            disabled={processing}
                            onValueChange={(value) => {
                                clearErrors('course_slug');
                                setData('course_slug', value);
                            }}
                        >
                            <SelectTrigger
                                id="course_slug"
                                aria-invalid={Boolean(errors.course_slug)}
                                aria-describedby={
                                    errors.course_slug
                                        ? 'course_slug_error'
                                        : undefined
                                }
                                className="h-11 w-full border-[#00B8F8]/25 bg-[#0D0D1B] text-white"
                            >
                                <SelectValue placeholder="Select a course" />
                            </SelectTrigger>
                            <SelectContent className="border-[#00B8F8]/30 bg-[#151729] text-white">
                                {publishedCourses.map((course) => (
                                    <SelectItem
                                        key={course.id}
                                        value={course.slug}
                                        className="focus:bg-[#1D2340] focus:text-[#00B8F8]"
                                    >
                                        {course.title}
                                    </SelectItem>
                                ))}
                            </SelectContent>
                        </Select>
                        {errors.course_slug && (
                            <p
                                id="course_slug_error"
                                className="text-xs text-red-400"
                            >
                                {errors.course_slug}
                            </p>
                        )}
                    </div>
                </div>

                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                    <div className="min-w-0 space-y-2">
                        <Label htmlFor="education" className="text-slate-200">
                            Current Education{' '}
                            <span className="text-xs text-slate-500">
                                (Optional)
                            </span>
                        </Label>
                        <Select
                            value={data.education}
                            disabled={processing}
                            onValueChange={(value) =>
                                setData('education', value)
                            }
                        >
                            <SelectTrigger
                                id="education"
                                className="h-11 w-full border-[#00B8F8]/25 bg-[#0D0D1B] text-white"
                            >
                                <SelectValue placeholder="Select education" />
                            </SelectTrigger>
                            <SelectContent className="border-[#00B8F8]/30 bg-[#151729] text-white">
                                {[
                                    'High School / 12th',
                                    'Undergraduate (B.Tech / BCA / B.Sc)',
                                    'Graduate',
                                    'Working Professional',
                                    'Other',
                                ].map((opt) => (
                                    <SelectItem
                                        key={opt}
                                        value={opt}
                                        className="focus:bg-[#1D2340] focus:text-[#00B8F8]"
                                    >
                                        {opt}
                                    </SelectItem>
                                ))}
                            </SelectContent>
                        </Select>
                    </div>

                    <div className="min-w-0 space-y-2">
                        <Label
                            htmlFor="experience_level"
                            className="text-slate-200"
                        >
                            Programming Experience{' '}
                            <span className="text-xs text-slate-500">
                                (Optional)
                            </span>
                        </Label>
                        <Select
                            value={data.experience_level}
                            disabled={processing}
                            onValueChange={(value) =>
                                setData('experience_level', value)
                            }
                        >
                            <SelectTrigger
                                id="experience_level"
                                className="h-11 w-full border-[#00B8F8]/25 bg-[#0D0D1B] text-white"
                            >
                                <SelectValue placeholder="Select experience" />
                            </SelectTrigger>
                            <SelectContent className="border-[#00B8F8]/30 bg-[#151729] text-white">
                                {[
                                    'Complete Beginner',
                                    'Basic Programming',
                                    'Intermediate',
                                    'Experienced Developer',
                                ].map((opt) => (
                                    <SelectItem
                                        key={opt}
                                        value={opt}
                                        className="focus:bg-[#1D2340] focus:text-[#00B8F8]"
                                    >
                                        {opt}
                                    </SelectItem>
                                ))}
                            </SelectContent>
                        </Select>
                    </div>
                </div>

                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                    <div className="min-w-0 space-y-2">
                        <Label
                            htmlFor="preferred_mode"
                            className="text-slate-200"
                        >
                            Preferred Learning Mode{' '}
                            <span className="text-xs text-slate-500">
                                (Optional)
                            </span>
                        </Label>
                        <Select
                            value={data.preferred_mode}
                            disabled={processing}
                            onValueChange={(value) =>
                                setData('preferred_mode', value)
                            }
                        >
                            <SelectTrigger
                                id="preferred_mode"
                                className="h-11 w-full border-[#00B8F8]/25 bg-[#0D0D1B] text-white"
                            >
                                <SelectValue placeholder="Select mode" />
                            </SelectTrigger>
                            <SelectContent className="border-[#00B8F8]/30 bg-[#151729] text-white">
                                {['Online', 'Offline', 'Both'].map((opt) => (
                                    <SelectItem
                                        key={opt}
                                        value={opt}
                                        className="focus:bg-[#1D2340] focus:text-[#00B8F8]"
                                    >
                                        {opt}
                                    </SelectItem>
                                ))}
                            </SelectContent>
                        </Select>
                    </div>

                    <div className="min-w-0 space-y-2">
                        <Label
                            htmlFor="preferred_contact_method"
                            className="text-slate-200"
                        >
                            Preferred Contact Method{' '}
                            <span className="text-xs text-slate-500">
                                (Optional)
                            </span>
                        </Label>
                        <Select
                            value={data.preferred_contact_method}
                            disabled={processing}
                            onValueChange={(value) =>
                                setData('preferred_contact_method', value)
                            }
                        >
                            <SelectTrigger
                                id="preferred_contact_method"
                                className="h-11 w-full border-[#00B8F8]/25 bg-[#0D0D1B] text-white"
                            >
                                <SelectValue placeholder="Select contact method" />
                            </SelectTrigger>
                            <SelectContent className="border-[#00B8F8]/30 bg-[#151729] text-white">
                                {['WhatsApp', 'Phone', 'Email'].map((opt) => (
                                    <SelectItem
                                        key={opt}
                                        value={opt}
                                        className="focus:bg-[#1D2340] focus:text-[#00B8F8]"
                                    >
                                        {opt}
                                    </SelectItem>
                                ))}
                            </SelectContent>
                        </Select>
                    </div>
                </div>

                <div className="min-w-0 space-y-2">
                    <Label htmlFor="message" className="text-slate-200">
                        Message{' '}
                        <span className="text-xs text-slate-500">
                            (Optional)
                        </span>
                    </Label>
                    <Textarea
                        id="message"
                        name="message"
                        rows={4}
                        placeholder="Tell us about your current background and what you want to learn or build..."
                        value={data.message}
                        disabled={processing}
                        aria-invalid={Boolean(errors.message)}
                        aria-describedby={
                            errors.message ? 'message_error' : undefined
                        }
                        onChange={(e) => {
                            clearErrors('message');
                            setData('message', e.target.value);
                        }}
                        className="w-full border-[#00B8F8]/25 bg-[#0D0D1B] text-white placeholder:text-slate-500"
                    />
                    {errors.message && (
                        <p id="message_error" className="text-xs text-red-400">
                            {errors.message}
                        </p>
                    )}
                </div>

                <div className="flex items-start gap-2.5 rounded-xl border border-[#00B8F8]/15 bg-[#0D0D1B]/70 px-3.5 py-3 text-xs leading-relaxed text-slate-300">
                    <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-[#00B8F8]" />
                    <p>
                        By submitting this enquiry, you consent to Dream2Dev
                        using your contact details solely to respond regarding
                        your selected course.
                    </p>
                </div>

                <Button
                    type="submit"
                    size="lg"
                    disabled={processing}
                    className="d2d-gradient-bg d2d-glow-sm h-11 w-full border-0 font-semibold text-white transition-opacity hover:opacity-95 sm:w-auto"
                >
                    {processing ? (
                        <>
                            <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                            Submitting Enquiry...
                        </>
                    ) : (
                        <>
                            <Send className="mr-2 h-4 w-4" />
                            Send Enquiry
                        </>
                    )}
                </Button>
            </form>
        </div>
    );
}
