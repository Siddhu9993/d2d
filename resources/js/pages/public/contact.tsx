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
                                            track and tell us your current
                                            experience level so we can guide you
                                            to the right starting point.
                                        </p>
                                    </div>
                                </div>
                                <div className="mt-5 flex items-center gap-2 border-t border-white/10 pt-4 text-xs font-medium text-slate-400">
                                    <MapPin className="h-3.5 w-3.5 text-[#00B8F8]" />
                                    <span>
                                        Dream2Dev • India (Marathi + English)
                                    </span>
                                </div>
                            </div>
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
