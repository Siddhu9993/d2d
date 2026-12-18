import { useForm, usePage } from '@inertiajs/react';
import {
    CheckCircle2,
    Clock,
    ExternalLink,
    Instagram,
    Loader2,
    Mail,
    MapPin,
    MessageCircle,
    MessageSquare,
    Phone,
    Send,
    Youtube,
} from 'lucide-react';
import { useState, type FormEvent } from 'react';
import { EnquiryForm } from '@/components/public/EnquiryForm';
import { SectionHeading } from '@/components/public/SectionHeading';
import { SeoHead } from '@/components/public/SeoHead';
import { buildWhatsAppUrl } from '@/components/public/WhatsAppFloatingButton';
import { Alert, AlertDescription } from '@/components/ui/alert';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { PublicLayout } from '@/layouts/PublicLayout';
import { cn } from '@/lib/utils';
import type { Course, SiteSettings } from '@/types';

type ContactPageProps = {
    site: SiteSettings;
    courses: Course[];
    preselectedCourseSlug?: string | null;
};

export default function ContactPage({
    site,
    courses,
    preselectedCourseSlug = null,
}: ContactPageProps) {
    const [activeTab, setActiveTab] = useState<'enquiry' | 'message'>(
        'enquiry',
    );
    const page = usePage<{ flash?: { contact_success?: string | null } }>();

    const contactForm = useForm({
        name: '',
        email: '',
        phone: '',
        subject: '',
        message: '',
        website_url: '',
    });

    const handleContactSubmit = (e: FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        contactForm.post('/contact-messages', {
            preserveScroll: true,
            onSuccess: () => contactForm.reset(),
        });
    };

    const whatsappUrl = buildWhatsAppUrl(site.whatsapp_number);

    return (
        <PublicLayout>
            <SeoHead
                title="Contact & Student Enquiry"
                description="Submit a student course enquiry or connect with Dream2Dev."
                path="/contact"
            />

            <section className="bg-[#050609] pt-12 pb-20 sm:pt-18 sm:pb-24">
                <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                    <SectionHeading
                        eyebrow="Connect With Dream2Dev"
                        title="Start Your Learning"
                        highlight="Conversation"
                        description="Have questions about a course syllabus, mentorship, or learning track? Reach out via our official channels or submit a student enquiry."
                    />

                    <div className="mt-10 grid grid-cols-1 gap-8 sm:mt-14 lg:grid-cols-12">
                        <div className="min-w-0 space-y-5 lg:col-span-5">
                            <div className="d2d-glass-card rounded-2xl p-6 sm:p-7">
                                <h2 className="text-lg font-bold text-white">
                                    Official Channels
                                </h2>
                                <p className="mt-2 text-sm leading-relaxed text-slate-400">
                                    Follow Dream2Dev for technical tutorials,
                                    track updates, and educational sessions in
                                    Marathi + English.
                                </p>

                                <div className="mt-6 space-y-3">
                                    {whatsappUrl && (
                                        <a
                                            href={whatsappUrl}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            className="flex items-center justify-between rounded-xl border border-emerald-400/30 bg-emerald-500/10 px-4 py-3 text-sm font-medium text-emerald-300 transition-colors hover:bg-emerald-500/20"
                                        >
                                            <span className="inline-flex items-center gap-3">
                                                <MessageCircle className="h-4 w-4" />
                                                WhatsApp Business
                                            </span>
                                            <ExternalLink className="h-4 w-4" />
                                        </a>
                                    )}

                                    {site.contact_phone && (
                                        <a
                                            href={`tel:${site.contact_phone}`}
                                            className="flex items-center justify-between rounded-xl border border-white/10 bg-white/[0.04] px-4 py-3 text-sm font-medium text-white transition-colors hover:border-[#00B8F8]/50 hover:bg-[#151729]"
                                        >
                                            <span className="inline-flex items-center gap-3">
                                                <Phone className="h-4 w-4 text-[#00B8F8]" />
                                                {site.contact_phone}
                                            </span>
                                        </a>
                                    )}

                                    {site.contact_email && (
                                        <a
                                            href={`mailto:${site.contact_email}`}
                                            className="flex items-center justify-between rounded-xl border border-white/10 bg-white/[0.04] px-4 py-3 text-sm font-medium text-white transition-colors hover:border-[#00B8F8]/50 hover:bg-[#151729]"
                                        >
                                            <span className="inline-flex min-w-0 items-center gap-3">
                                                <Mail className="h-4 w-4 shrink-0 text-[#00B8F8]" />
                                                <span className="truncate">
                                                    {site.contact_email}
                                                </span>
                                            </span>
                                        </a>
                                    )}

                                    <a
                                        href={
                                            site.youtube_url ??
                                            'https://www.youtube.com/@dream_2_dev'
                                        }
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="flex items-center justify-between rounded-xl border border-white/10 bg-white/[0.04] px-4 py-3 text-sm font-medium text-white transition-colors hover:border-[#00B8F8]/50 hover:bg-[#151729]"
                                    >
                                        <span className="inline-flex items-center gap-3">
                                            <Youtube className="h-4 w-4 text-[#00B8F8]" />
                                            YouTube (@dream_2_dev)
                                        </span>
                                        <ExternalLink className="h-4 w-4 text-slate-400" />
                                    </a>

                                    <a
                                        href={
                                            site.instagram_url ??
                                            'https://www.instagram.com/dream_2_dev'
                                        }
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="flex items-center justify-between rounded-xl border border-white/10 bg-white/[0.04] px-4 py-3 text-sm font-medium text-white transition-colors hover:border-[#00B8F8]/50 hover:bg-[#151729]"
                                    >
                                        <span className="inline-flex items-center gap-3">
                                            <Instagram className="h-4 w-4 text-[#00B8F8]" />
                                            Instagram (@dream_2_dev)
                                        </span>
                                        <ExternalLink className="h-4 w-4 text-slate-400" />
                                    </a>
                                </div>
                            </div>

                            <div className="d2d-glass-card rounded-2xl p-6 sm:p-7">
                                <div className="flex items-start gap-3">
                                    <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-[#00B8F8]/30 bg-[#00B8F8]/10 text-[#00B8F8]">
                                        <MessageSquare className="h-5 w-5" />
                                    </span>
                                    <div>
                                        <h3 className="text-base font-bold text-white">
                                            How Enquiries Work
                                        </h3>
                                        <p className="mt-1.5 text-sm leading-relaxed text-slate-400">
                                            Select your interested learning
                                            track and share your background so
                                            we can guide you to the right
                                            starting point.
                                        </p>
                                    </div>
                                </div>
                                <div className="mt-5 space-y-2 border-t border-white/10 pt-4 text-xs font-medium text-slate-400">
                                    <div className="flex items-center gap-2">
                                        <MapPin className="h-3.5 w-3.5 text-[#00B8F8]" />
                                        <span>
                                            {site.contact_location ||
                                                'Dream2Dev • India (Marathi + English)'}
                                        </span>
                                    </div>
                                    {site.business_hours && (
                                        <div className="flex items-center gap-2">
                                            <Clock className="h-3.5 w-3.5 text-[#00B8F8]" />
                                            <span>{site.business_hours}</span>
                                        </div>
                                    )}
                                </div>
                            </div>

                            {site.google_maps_embed_url && (
                                <div className="overflow-hidden rounded-2xl border border-white/10 bg-[#0e101c]">
                                    <iframe
                                        src={site.google_maps_embed_url}
                                        title="Dream2Dev Location"
                                        loading="lazy"
                                        className="h-56 w-full border-0"
                                        referrerPolicy="no-referrer-when-downgrade"
                                    />
                                </div>
                            )}
                        </div>

                        <div className="min-w-0 space-y-5 lg:col-span-7">
                            <div className="inline-flex rounded-xl border border-white/10 bg-[#0e101c] p-1">
                                <button
                                    type="button"
                                    onClick={() => setActiveTab('enquiry')}
                                    className={cn(
                                        'rounded-lg px-4 py-2 text-xs font-semibold transition-colors sm:text-sm',
                                        activeTab === 'enquiry'
                                            ? 'd2d-gradient-bg text-white'
                                            : 'text-slate-400 hover:text-white',
                                    )}
                                >
                                    Student Course Enquiry
                                </button>
                                <button
                                    type="button"
                                    onClick={() => setActiveTab('message')}
                                    className={cn(
                                        'rounded-lg px-4 py-2 text-xs font-semibold transition-colors sm:text-sm',
                                        activeTab === 'message'
                                            ? 'd2d-gradient-bg text-white'
                                            : 'text-slate-400 hover:text-white',
                                    )}
                                >
                                    General Message
                                </button>
                            </div>

                            {activeTab === 'enquiry' ? (
                                <EnquiryForm
                                    courses={courses}
                                    defaultCourseSlug={preselectedCourseSlug}
                                />
                            ) : (
                                <div className="d2d-glass-card rounded-2xl p-6 sm:p-8">
                                    <h2 className="text-xl font-bold text-white sm:text-2xl">
                                        Send a General Message
                                    </h2>
                                    <p className="mt-1.5 text-sm text-slate-400">
                                        For collaborations, speaking, or general
                                        questions not tied to a specific course.
                                    </p>

                                    {page.props.flash?.contact_success && (
                                        <Alert className="mt-5 border-[#00B8F8]/50 bg-[#1D2340] text-white">
                                            <CheckCircle2 className="h-4 w-4 text-[#00B8F8]" />
                                            <AlertDescription>
                                                {
                                                    page.props.flash
                                                        .contact_success
                                                }
                                            </AlertDescription>
                                        </Alert>
                                    )}

                                    <form
                                        onSubmit={handleContactSubmit}
                                        className="mt-6 space-y-4"
                                        noValidate
                                    >
                                        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                                            <div className="space-y-1.5">
                                                <Label htmlFor="cm_name">
                                                    Name
                                                </Label>
                                                <Input
                                                    id="cm_name"
                                                    value={
                                                        contactForm.data.name
                                                    }
                                                    onChange={(e) =>
                                                        contactForm.setData(
                                                            'name',
                                                            e.target.value,
                                                        )
                                                    }
                                                    placeholder="Your name"
                                                    className="h-11 border-[#00B8F8]/25 bg-[#0D0D1B] text-white"
                                                />
                                                {contactForm.errors.name && (
                                                    <p className="text-xs text-red-400">
                                                        {
                                                            contactForm.errors
                                                                .name
                                                        }
                                                    </p>
                                                )}
                                            </div>
                                            <div className="space-y-1.5">
                                                <Label htmlFor="cm_email">
                                                    Email
                                                </Label>
                                                <Input
                                                    id="cm_email"
                                                    type="email"
                                                    value={
                                                        contactForm.data.email
                                                    }
                                                    onChange={(e) =>
                                                        contactForm.setData(
                                                            'email',
                                                            e.target.value,
                                                        )
                                                    }
                                                    placeholder="you@example.com"
                                                    className="h-11 border-[#00B8F8]/25 bg-[#0D0D1B] text-white"
                                                />
                                                {contactForm.errors.email && (
                                                    <p className="text-xs text-red-400">
                                                        {
                                                            contactForm.errors
                                                                .email
                                                        }
                                                    </p>
                                                )}
                                            </div>
                                        </div>

                                        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                                            <div className="space-y-1.5">
                                                <Label htmlFor="cm_phone">
                                                    Phone (Optional)
                                                </Label>
                                                <Input
                                                    id="cm_phone"
                                                    value={
                                                        contactForm.data.phone
                                                    }
                                                    onChange={(e) =>
                                                        contactForm.setData(
                                                            'phone',
                                                            e.target.value,
                                                        )
                                                    }
                                                    placeholder="+91 ..."
                                                    className="h-11 border-[#00B8F8]/25 bg-[#0D0D1B] text-white"
                                                />
                                            </div>
                                            <div className="space-y-1.5">
                                                <Label htmlFor="cm_subject">
                                                    Subject
                                                </Label>
                                                <Input
                                                    id="cm_subject"
                                                    value={
                                                        contactForm.data.subject
                                                    }
                                                    onChange={(e) =>
                                                        contactForm.setData(
                                                            'subject',
                                                            e.target.value,
                                                        )
                                                    }
                                                    placeholder="Topic of your message"
                                                    className="h-11 border-[#00B8F8]/25 bg-[#0D0D1B] text-white"
                                                />
                                                {contactForm.errors.subject && (
                                                    <p className="text-xs text-red-400">
                                                        {
                                                            contactForm.errors
                                                                .subject
                                                        }
                                                    </p>
                                                )}
                                            </div>
                                        </div>

                                        <div className="space-y-1.5">
                                            <Label htmlFor="cm_message">
                                                Message
                                            </Label>
                                            <Textarea
                                                id="cm_message"
                                                rows={4}
                                                value={contactForm.data.message}
                                                onChange={(e) =>
                                                    contactForm.setData(
                                                        'message',
                                                        e.target.value,
                                                    )
                                                }
                                                placeholder="Write your message..."
                                                className="border-[#00B8F8]/25 bg-[#0D0D1B] text-white"
                                            />
                                            {contactForm.errors.message && (
                                                <p className="text-xs text-red-400">
                                                    {contactForm.errors.message}
                                                </p>
                                            )}
                                        </div>

                                        <Button
                                            type="submit"
                                            disabled={contactForm.processing}
                                            className="d2d-gradient-bg h-11 rounded-xl border-0 px-6 font-semibold text-white"
                                        >
                                            {contactForm.processing ? (
                                                <>
                                                    <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                                                    Sending...
                                                </>
                                            ) : (
                                                <>
                                                    <Send className="mr-2 h-4 w-4" />
                                                    Send Message
                                                </>
                                            )}
                                        </Button>
                                    </form>
                                </div>
                            )}
                        </div>
                    </div>
                </div>
            </section>
        </PublicLayout>
    );
}
