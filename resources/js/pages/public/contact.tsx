import {
    ExternalLink,
    Instagram,
    Mail,
    MapPin,
    MessageSquare,
    Youtube,
} from 'lucide-react';
import { EnquiryForm } from '@/components/public/EnquiryForm';
import { SectionHeading } from '@/components/public/SectionHeading';
import { SeoHead } from '@/components/public/SeoHead';
import { PublicLayout } from '@/layouts/PublicLayout';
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
    return (
        <PublicLayout>
            <SeoHead
                title="Contact & Student Enquiry"
                description="Submit a student course enquiry or connect with Dream2Dev."
                path="/contact"
            />

            <section className="pt-12 pb-20 sm:pt-20 sm:pb-24">
                <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                    <SectionHeading
                        eyebrow="Connect With Dream2Dev"
                        title="Start Your Learning"
                        highlight="Conversation"
                        description="Have questions about a course syllabus, mentorship, or learning path? Reach out via our official channels or submit a student enquiry."
                    />

                    <div className="mt-10 grid grid-cols-1 gap-8 sm:mt-14 lg:grid-cols-12">
                        <div className="min-w-0 space-y-5 lg:col-span-5">
                            <div className="d2d-surface-card rounded-2xl p-5 sm:p-7">
                                <div className="flex items-start gap-4">
                                    <span className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-[#00B8F8]/30 bg-[#0D0D1B] text-[#00B8F8]">
                                        {site.contact_email ? (
                                            <Mail className="h-5 w-5" />
                                        ) : (
                                            <MessageSquare className="h-5 w-5" />
                                        )}
                                    </span>
                                    <div className="min-w-0">
                                        <h2 className="text-base font-bold text-white">
                                            {site.contact_email
                                                ? 'Email Us'
                                                : 'Direct Student Enquiry'}
                                        </h2>
                                        <p className="mt-1 text-sm text-slate-300">
                                            {site.contact_email
                                                ? 'For course enquiries and mentorship questions.'
                                                : 'Use the student enquiry form to share your goals and preferred course track.'}
                                        </p>
                                        {site.contact_email && (
                                            <a
                                                href={`mailto:${site.contact_email}`}
                                                className="mt-2 inline-block font-mono text-sm font-semibold break-all text-[#00B8F8] hover:underline"
                                            >
                                                {site.contact_email}
                                            </a>
                                        )}
                                    </div>
                                </div>
                            </div>

                            {site.youtube_url && (
                                <a
                                    href={site.youtube_url}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="d2d-surface-card flex items-start justify-between gap-4 rounded-2xl p-5 sm:p-7"
                                >
                                    <div className="flex min-w-0 items-start gap-4">
                                        <span className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-[#00B8F8]/30 bg-[#0D0D1B] text-[#00B8F8]">
                                            <Youtube className="h-5 w-5" />
                                        </span>
                                        <div className="min-w-0">
                                            <h2 className="text-base font-bold text-white">
                                                YouTube Channel
                                            </h2>
                                            <p className="mt-1 text-sm text-slate-300">
                                                Watch programming lectures and
                                                concept breakdowns at
                                                @dream_2_dev.
                                            </p>
                                        </div>
                                    </div>
                                    <ExternalLink className="mt-1 h-4 w-4 shrink-0 text-[#00B8F8]" />
                                </a>
                            )}

                            {site.instagram_url && (
                                <a
                                    href={site.instagram_url}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="d2d-surface-card flex items-start justify-between gap-4 rounded-2xl p-5 sm:p-7"
                                >
                                    <div className="flex min-w-0 items-start gap-4">
                                        <span className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-[#00B8F8]/30 bg-[#0D0D1B] text-[#00B8F8]">
                                            <Instagram className="h-5 w-5" />
                                        </span>
                                        <div className="min-w-0">
                                            <h2 className="text-base font-bold text-white">
                                                Instagram
                                            </h2>
                                            <p className="mt-1 text-sm text-slate-300">
                                                Follow coding insights, updates,
                                                and announcements at
                                                @dream_2_dev.
                                            </p>
                                        </div>
                                    </div>
                                    <ExternalLink className="mt-1 h-4 w-4 shrink-0 text-[#00B8F8]" />
                                </a>
                            )}

                            {site.contact_location && (
                                <div className="d2d-surface-card rounded-2xl p-5 sm:p-7">
                                    <div className="flex items-start gap-4">
                                        <span className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-[#00B8F8]/30 bg-[#0D0D1B] text-[#00B8F8]">
                                            <MapPin className="h-5 w-5" />
                                        </span>
                                        <div className="min-w-0">
                                            <h2 className="text-base font-bold text-white">
                                                Location
                                            </h2>
                                            <p className="mt-1 text-sm text-slate-300">
                                                {site.contact_location}
                                            </p>
                                        </div>
                                    </div>
                                </div>
                            )}
                        </div>

                        <div className="min-w-0 lg:col-span-7">
                            <EnquiryForm
                                courses={courses}
                                defaultCourseSlug={preselectedCourseSlug}
                            />
                        </div>
                    </div>
                </div>
            </section>
        </PublicLayout>
    );
}
