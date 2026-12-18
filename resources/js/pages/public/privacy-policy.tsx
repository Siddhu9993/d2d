import { SeoHead } from '@/components/public/SeoHead';
import { SectionHeading } from '@/components/public/SectionHeading';
import { PublicLayout } from '@/layouts/PublicLayout';
import type { SiteSettings } from '@/types';

export default function PrivacyPolicyPage({ site }: { site: SiteSettings }) {
    return (
        <PublicLayout>
            <SeoHead
                title="Privacy Policy — Dream2Dev"
                description="Privacy Policy explaining how Dream2Dev handles student enquiry and contact form details."
                path="/privacy-policy"
            />
            <section className="bg-[#050609] pt-12 pb-20 sm:pt-18 sm:pb-24">
                <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
                    <SectionHeading
                        align="left"
                        eyebrow="Legal"
                        title="Privacy"
                        highlight="Policy"
                        description="How Dream2Dev collects, uses, and protects information submitted through course enquiry and contact forms."
                    />

                    <div className="mt-10 space-y-6 rounded-2xl border border-white/10 bg-[#0e101c] p-6 text-sm leading-relaxed text-slate-300 sm:p-10 sm:text-base">
                        <div>
                            <h2 className="text-lg font-bold text-white">
                                1. Information We Collect
                            </h2>
                            <p className="mt-2">
                                When you submit a student course enquiry or
                                contact message on Dream2Dev, we collect the
                                contact details you provide (such as your name,
                                email address, mobile number, interested course,
                                optional learning preferences, and message).
                            </p>
                        </div>
                        <div>
                            <h2 className="text-lg font-bold text-white">
                                2. How We Use Your Information
                            </h2>
                            <p className="mt-2">
                                Your details are used solely to respond to your
                                enquiry, share syllabus and batch information,
                                and coordinate requested mentorship or follow-up
                                communication. Dream2Dev does not sell or rent
                                your personal details to third parties.
                            </p>
                        </div>
                        <div>
                            <h2 className="text-lg font-bold text-white">
                                3. Data Security &amp; Retention
                            </h2>
                            <p className="mt-2">
                                Enquiry records are stored in access-controlled
                                MongoDB databases accessible only to authorized
                                Dream2Dev administrators.
                            </p>
                        </div>
                        {site.contact_email && (
                            <div>
                                <h2 className="text-lg font-bold text-white">
                                    4. Contact
                                </h2>
                                <p className="mt-2">
                                    For privacy or data removal requests, email{' '}
                                    <a
                                        href={`mailto:${site.contact_email}`}
                                        className="text-[#00B8F8] hover:underline"
                                    >
                                        {site.contact_email}
                                    </a>
                                    .
                                </p>
                            </div>
                        )}
                    </div>
                </div>
            </section>
        </PublicLayout>
    );
}
