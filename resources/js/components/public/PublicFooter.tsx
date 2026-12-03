import { Link, usePage } from '@inertiajs/react';
import { Instagram, Mail, MapPin, MessageSquare, Youtube } from 'lucide-react';
import { BrandLogo } from '@/components/brand/BrandLogo';
import type { SharedBrand } from '@/types';

const EXPLORE_LINKS = [
    { label: 'Home', href: '/' },
    { label: 'About Dream2Dev', href: '/about' },
    { label: 'Courses', href: '/courses' },
    { label: 'Meet the Mentor', href: '/mentor' },
    { label: 'Video Lectures', href: '/videos' },
    { label: 'Contact & Enquiry', href: '/contact' },
] as const;

const TRACK_LINKS = [
    { label: 'Java Programming', href: '/courses/java-programming' },
    { label: 'C and C++', href: '/courses/c-and-cpp' },
    {
        label: 'Data Structures & Algorithms',
        href: '/courses/data-structures-and-algorithms',
    },
    { label: 'Flutter Development', href: '/courses/flutter-development' },
    {
        label: 'Artificial Intelligence',
        href: '/courses/artificial-intelligence',
    },
    { label: 'System Design', href: '/courses/system-design' },
] as const;

export function PublicFooter() {
    const page = usePage<{ brand?: SharedBrand }>();
    const brand = page.props.brand;

    const contactEmail = brand?.contact_email ?? null;
    const youtubeUrl =
        brand?.youtube_url ?? 'https://www.youtube.com/@dream_2_dev';
    const instagramUrl =
        brand?.instagram_url ?? 'https://www.instagram.com/dream_2_dev';
    const footerText =
        brand?.footer_text ??
        'Helping learners build strong programming fundamentals and practical software development skills.';

    return (
        <footer className="border-t border-[#E5EAF2] bg-white">
            <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
                <div className="grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-12">
                    <div className="min-w-0 lg:col-span-4">
                        <Link href="/" className="inline-block max-w-full">
                            <BrandLogo
                                size="md"
                                theme="light"
                                showText
                                showTagline
                            />
                        </Link>
                        <p className="mt-4 max-w-sm text-sm leading-relaxed text-[#64748B]">
                            {footerText}
                        </p>
                        <div className="mt-6 flex flex-wrap items-center gap-2.5">
                            <a
                                href={youtubeUrl}
                                target="_blank"
                                rel="noopener noreferrer"
                                aria-label="Dream2Dev YouTube channel"
                                className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-[#E5EAF2] bg-[#F5F7FC] text-[#475569] transition-colors hover:border-[#0070F8]/35 hover:bg-[#EAF4FF] hover:text-[#0070F8]"
                            >
                                <Youtube className="h-4 w-4" />
                            </a>
                            <a
                                href={instagramUrl}
                                target="_blank"
                                rel="noopener noreferrer"
                                aria-label="Dream2Dev Instagram profile"
                                className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-[#E5EAF2] bg-[#F5F7FC] text-[#475569] transition-colors hover:border-[#0070F8]/35 hover:bg-[#EAF4FF] hover:text-[#0070F8]"
                            >
                                <Instagram className="h-4 w-4" />
                            </a>
                            {contactEmail ? (
                                <a
                                    href={`mailto:${contactEmail}`}
                                    aria-label="Email Dream2Dev"
                                    className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-[#E5EAF2] bg-[#F5F7FC] text-[#475569] transition-colors hover:border-[#0070F8]/35 hover:bg-[#EAF4FF] hover:text-[#0070F8]"
                                >
                                    <Mail className="h-4 w-4" />
                                </a>
                            ) : (
                                <Link
                                    href="/contact"
                                    aria-label="Contact Dream2Dev"
                                    className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-[#E5EAF2] bg-[#F5F7FC] text-[#475569] transition-colors hover:border-[#0070F8]/35 hover:bg-[#EAF4FF] hover:text-[#0070F8]"
                                >
                                    <MessageSquare className="h-4 w-4" />
                                </Link>
                            )}
                        </div>
                    </div>

                    <div className="min-w-0 lg:col-span-3">
                        <h3 className="text-xs font-semibold tracking-wider text-[#111827] uppercase">
                            Navigation
                        </h3>
                        <ul className="mt-4 space-y-2.5">
                            {EXPLORE_LINKS.map((item) => (
                                <li key={item.href}>
                                    <Link
                                        href={item.href}
                                        className="text-sm text-[#64748B] transition-colors hover:text-[#0070F8]"
                                    >
                                        {item.label}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </div>

                    <div className="min-w-0 lg:col-span-3">
                        <h3 className="text-xs font-semibold tracking-wider text-[#111827] uppercase">
                            Learning Tracks
                        </h3>
                        <ul className="mt-4 space-y-2.5">
                            {TRACK_LINKS.map((item) => (
                                <li key={item.href}>
                                    <Link
                                        href={item.href}
                                        className="text-sm text-[#64748B] transition-colors hover:text-[#0070F8]"
                                    >
                                        {item.label}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </div>

                    <div className="min-w-0 lg:col-span-2">
                        <h3 className="text-xs font-semibold tracking-wider text-[#111827] uppercase">
                            Connect
                        </h3>
                        <ul className="mt-4 space-y-3 text-sm text-[#64748B]">
                            <li className="flex items-start gap-2.5">
                                <Mail className="mt-0.5 h-4 w-4 shrink-0 text-[#0070F8]" />
                                {contactEmail ? (
                                    <a
                                        href={`mailto:${contactEmail}`}
                                        className="break-all transition-colors hover:text-[#0070F8]"
                                    >
                                        {contactEmail}
                                    </a>
                                ) : (
                                    <Link
                                        href="/contact"
                                        className="transition-colors hover:text-[#0070F8]"
                                    >
                                        Enquiry Form
                                    </Link>
                                )}
                            </li>
                            <li className="flex items-start gap-2.5">
                                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#0070F8]" />
                                <span>India (Online + Bilingual)</span>
                            </li>
                        </ul>
                    </div>
                </div>

                <div className="mt-12 flex flex-col items-center justify-between gap-3 border-t border-[#E5EAF2] pt-6 text-xs text-[#64748B] sm:flex-row">
                    <p>
                        &copy; {new Date().getFullYear()} Dream2Dev. All rights
                        reserved.
                    </p>
                    <p className="font-medium text-[#111827]">
                        Learn. Build. Grow.
                    </p>
                </div>
            </div>
        </footer>
    );
}
