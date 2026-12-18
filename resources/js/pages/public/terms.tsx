import { SeoHead } from '@/components/public/SeoHead';
import { SectionHeading } from '@/components/public/SectionHeading';
import { PublicLayout } from '@/layouts/PublicLayout';
import type { SiteSettings } from '@/types';

export default function TermsPage({ site }: { site: SiteSettings }) {
    return (
        <PublicLayout>
            <SeoHead
                title="Terms & Conditions — Dream2Dev"
                description="Terms and Conditions governing use of the Dream2Dev website and enquiry services."
                path="/terms-and-conditions"
            />
            <section className="bg-[#050609] pt-12 pb-20 sm:pt-18 sm:pb-24">
                <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
                    <SectionHeading
                        align="left"
                        eyebrow="Legal"
                        title="Terms &"
                        highlight="Conditions"
                        description="Guidelines for using the Dream2Dev programming education website and submitting course enquiries."
                    />

                    <div className="mt-10 space-y-6 rounded-2xl border border-white/10 bg-[#0e101c] p-6 text-sm leading-relaxed text-slate-300 sm:p-10 sm:text-base">
                        <div>
                            <h2 className="text-lg font-bold text-white">
                                1. Enquiry-Based Platform
                            </h2>
                            <p className="mt-2">
                                Dream2Dev is an enquiry-based technology
                                education website. Submitting an enquiry form
                                requests course details and guidance and does
                                not constitute automatic enrollment or fee
                                commitment.
                            </p>
                        </div>
                        <div>
                            <h2 className="text-lg font-bold text-white">
                                2. Intellectual Property
                            </h2>
                            <p className="mt-2">
                                All Dream2Dev branding, course syllabi,
                                articles, and educational video content remain
                                the intellectual property of Dream2Dev and its
                                founder.
                            </p>
                        </div>
                        <div>
                            <h2 className="text-lg font-bold text-white">
                                3. Acceptable Use
                            </h2>
                            <p className="mt-2">
                                Visitors agree not to submit automated spam,
                                abusive content, or unauthorized security probes
                                against public enquiry or admin endpoints.
                            </p>
                        </div>
                        {site.contact_email && (
                            <div>
                                <h2 className="text-lg font-bold text-white">
                                    4. Questions
                                </h2>
                                <p className="mt-2">
                                    Contact{' '}
                                    <a
                                        href={`mailto:${site.contact_email}`}
                                        className="text-[#00B8F8] hover:underline"
                                    >
                                        {site.contact_email}
                                    </a>{' '}
                                    for questions regarding these terms.
                                </p>
                            </div>
                        )}
                    </div>
                </div>
            </section>
        </PublicLayout>
    );
}
