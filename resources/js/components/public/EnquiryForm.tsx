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
};

type FormValues = {
    full_name: string;
    phone: string;
    email: string;
    course_slug: string;
    message: string;
    website_url: string;
};

export function EnquiryForm({
    courses,
    defaultCourseSlug = null,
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

        if (data.message.trim().length < 10) {
            setError(
                'message',
                'Please share a short message (at least 10 characters).',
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
                reset('full_name', 'phone', 'email', 'message', 'website_url');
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
        <div className="d2d-light-card min-w-0 rounded-2xl p-6 sm:p-8">
            <div className="mb-6">
                <h2 className="text-xl font-bold text-[#111827] sm:text-2xl">
                    Student Course Enquiry
                </h2>
                <p className="mt-1.5 text-sm leading-relaxed text-[#64748B]">
                    Share your learning goals and the track you are interested
                    in so we can guide your next step.
                </p>
            </div>

            {(hasValidationErrors || serverFailure) && (
                <Alert className="mb-6 border-red-200 bg-red-50 text-[#111827]">
                    <AlertCircle className="h-4 w-4 text-red-600" />
                    <AlertTitle className="text-sm font-semibold text-red-900">
                        Unable to Submit Enquiry
                    </AlertTitle>
                    <AlertDescription className="text-xs leading-relaxed text-red-700">
                        {serverFailure ??
                            'Please review the highlighted fields below and try again.'}
                    </AlertDescription>
                </Alert>
            )}

            {activeSuccess && !hasValidationErrors && !serverFailure && (
                <Alert className="mb-6 border-[#0070F8]/30 bg-[#EAF4FF] text-[#111827]">
                    <CheckCircle2 className="h-4 w-4 text-[#0070F8]" />
                    <AlertTitle className="text-sm font-semibold text-[#111827]">
                        Enquiry Received
                    </AlertTitle>
                    <AlertDescription className="text-xs leading-relaxed text-[#475569]">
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
                        <Label
                            htmlFor="full_name"
                            className="font-medium text-[#111827]"
                        >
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
                            className="h-11 w-full rounded-xl border-[#E5EAF2] bg-[#F5F7FC] text-[#111827] placeholder:text-[#94A3B8] focus:bg-white"
                        />
                        {errors.full_name && (
                            <p
                                id="full_name_error"
                                className="text-xs text-red-600"
                            >
                                {errors.full_name}
                            </p>
                        )}
                    </div>

                    <div className="min-w-0 space-y-2">
                        <Label
                            htmlFor="phone"
                            className="font-medium text-[#111827]"
                        >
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
                            className="h-11 w-full rounded-xl border-[#E5EAF2] bg-[#F5F7FC] text-[#111827] placeholder:text-[#94A3B8] focus:bg-white"
                        />
                        {errors.phone && (
                            <p
                                id="phone_error"
                                className="text-xs text-red-600"
                            >
                                {errors.phone}
                            </p>
                        )}
                    </div>
                </div>

                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                    <div className="min-w-0 space-y-2">
                        <Label
                            htmlFor="email"
                            className="font-medium text-[#111827]"
                        >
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
                            className="h-11 w-full rounded-xl border-[#E5EAF2] bg-[#F5F7FC] text-[#111827] placeholder:text-[#94A3B8] focus:bg-white"
                        />
                        {errors.email && (
                            <p
                                id="email_error"
                                className="text-xs text-red-600"
                            >
                                {errors.email}
                            </p>
                        )}
                    </div>

                    <div className="min-w-0 space-y-2">
                        <Label
                            htmlFor="course_slug"
                            className="font-medium text-[#111827]"
                        >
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
                                className="h-11 w-full rounded-xl border-[#E5EAF2] bg-[#F5F7FC] text-[#111827]"
                            >
                                <SelectValue placeholder="Select a course" />
                            </SelectTrigger>
                            <SelectContent className="border-[#E5EAF2] bg-white text-[#111827]">
                                {publishedCourses.map((course) => (
                                    <SelectItem
                                        key={course.id}
                                        value={course.slug}
                                        className="focus:bg-[#EAF4FF] focus:text-[#0070F8]"
                                    >
                                        {course.title}
                                    </SelectItem>
                                ))}
                            </SelectContent>
                        </Select>
                        {errors.course_slug && (
                            <p
                                id="course_slug_error"
                                className="text-xs text-red-600"
                            >
                                {errors.course_slug}
                            </p>
                        )}
                    </div>
                </div>

                <div className="min-w-0 space-y-2">
                    <Label
                        htmlFor="message"
                        className="font-medium text-[#111827]"
                    >
                        Message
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
                        className="w-full rounded-xl border-[#E5EAF2] bg-[#F5F7FC] text-[#111827] placeholder:text-[#94A3B8] focus:bg-white"
                    />
                    {errors.message && (
                        <p id="message_error" className="text-xs text-red-600">
                            {errors.message}
                        </p>
                    )}
                </div>

                <div className="flex items-start gap-2.5 rounded-xl border border-[#E5EAF2] bg-[#F5F7FC] px-3.5 py-3 text-xs leading-relaxed text-[#64748B]">
                    <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-[#0070F8]" />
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
                    className="d2d-gradient-bg h-11 w-full rounded-xl border-0 px-6 font-semibold text-white shadow-sm transition-all hover:opacity-95 hover:shadow-md sm:w-auto"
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
