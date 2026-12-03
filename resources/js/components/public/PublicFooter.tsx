import { Link, usePage } from '@inertiajs/react';
import { Instagram, Mail, MapPin, MessageSquare, Youtube } from 'lucide-react';
import { BrandLogo } from '@/components/brand/BrandLogo';
import type { SharedBrand } from '@/types';

const EXPLORE_LINKS = [
    { label: 'Home', href: '/' },
    { label: 'About Dream2Dev', href: '/about' },
    { label: 'Meet the Mentor', href: '/mentor' },
    { label: 'Courses', href: '/courses' },
    { label: 'Video Lectures', href: '/videos' },
    { label: 'Student Enquiry', href: '/contact' },
] as const;

const TRACK_LINKS = [
    { label: 'Java Programming', href: '/courses/java-programming' },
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
        'Helping learners transition from foundational programming concepts to real-world software development.';

    return (
        <footer className="border-t border-[#00B8F8]/20 bg-[#0D0D1B]">
            <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 sm:py-14 lg:px-8">
                <div className="grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-12">
                    <div className="min-w-0 lg:col-span-4">
                        <Link href="/" className="inline-block max-w-full">
                            <BrandLogo size="md" showText showTagline />
                        </Link>
                        <p className="mt-4 max-w-sm text-sm leading-relaxed text-slate-300">
                            {footerText}
                        </p>
                        <div className="mt-6 flex flex-wrap items-center gap-3">
                            <a
                                href={youtubeUrl}
                                target="_blank"
                                rel="noopener noreferrer"
                                aria-label="Dream2Dev YouTube channel"
                                className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-[#00B8F8]/25 bg-[#151729] text-slate-200 transition-colors hover:border-[#00B8F8]/60 hover:bg-[#1D2340] hover:text-[#00B8F8]"
                            >
                                <Youtube className="h-4 w-4" />
                            </a>
                            <a
                                href={instagramUrl}
                                target="_blank"
                                rel="noopener noreferrer"
                                aria-label="Dream2Dev Instagram profile"
                                className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-[#00B8F8]/25 bg-[#151729] text-slate-200 transition-colors hover:border-[#00B8F8]/60 hover:bg-[#1D2340] hover:text-[#00B8F8]"
                            >
                                <Instagram className="h-4 w-4" />
                            </a>
                            {contactEmail ? (
                                <a
                                    href={`mailto:${contactEmail}`}
                                    aria-label="Email Dream2Dev"
                                    className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-[#00B8F8]/25 bg-[#151729] text-slate-200 transition-colors hover:border-[#00B8F8]/60 hover:bg-[#1D2340] hover:text-[#00B8F8]"
                                >
                                    <Mail className="h-4 w-4" />
                                </a>
                            ) : (
                                <Link
                                    href="/contact"
                                    aria-label="Contact Dream2Dev"
                                    className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-[#00B8F8]/25 bg-[#151729] text-slate-200 transition-colors hover:border-[#00B8F8]/60 hover:bg-[#1D2340] hover:text-[#00B8F8]"
                                >
                                    <MessageSquare className="h-4 w-4" />
                                </Link>
                            )}
                        </div>
                    </div>

                    <div className="min-w-0 lg:col-span-3">
                        <h3 className="text-sm font-semibold tracking-wider text-white uppercase">
                            Navigation
                        </h3>
                        <ul className="mt-4 space-y-2.5">
                            {EXPLORE_LINKS.map((item) => (
                                <li key={item.href}>
                                    <Link
                                        href={item.href}
                                        className="text-sm text-slate-300 transition-colors hover:text-[#00B8F8]"
                                    >
                                        {item.label}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </div>

                    <div className="min-w-0 lg:col-span-3">
                        <h3 className="text-sm font-semibold tracking-wider text-white uppercase">
                            Core Tracks
                        </h3>
                        <ul className="mt-4 space-y-2.5">
                            {TRACK_LINKS.map((item) => (
                                <li key={item.href}>
                                    <Link
                                        href={item.href}
                                        className="text-sm text-slate-300 transition-colors hover:text-[#00B8F8]"
                                    >
                                        {item.label}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </div>

                    <div className="min-w-0 lg:col-span-2">
                        <h3 className="text-sm font-semibold tracking-wider text-white uppercase">
                            Connect
                        </h3>
                        <ul className="mt-4 space-y-3 text-sm text-slate-300">
                            <li className="flex items-start gap-2.5">
                                <Mail className="mt-0.5 h-4 w-4 shrink-0 text-[#00B8F8]" />
                                {contactEmail ? (
                                    <a
                                        href={`mailto:${contactEmail}`}
                                        className="break-all transition-colors hover:text-[#00B8F8]"
                                    >
                                        {contactEmail}
                                    </a>
                                ) : (
                                    <Link
                                        href="/contact"
                                        className="transition-colors hover:text-[#00B8F8]"
                                    >
                                        Enquiry Form
                                    </Link>
                                )}
                            </li>
                            {brand?.contact_location && (
                                <li className="flex items-start gap-2.5">
                                    <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#00B8F8]" />
                                    <span>{brand.contact_location}</span>
                                </li>
                            )}
                        </ul>
                    </div>
                </div>

                <div className="mt-10 flex flex-col items-center justify-between gap-3 border-t border-[#00B8F8]/15 pt-7 text-center text-xs text-slate-400 sm:mt-12 sm:flex-row sm:text-left">
                    <p>
                        © {new Date().getFullYear()} Dream2Dev. Founded &amp;
                        mentored by Siddhesh Thorat.
                    </p>
                    <p className="font-medium tracking-wider text-[#00B8F8] uppercase">
                        Learn. Build. Grow.
                    </p>
                </div>
            </div>
        </footer>
    );
}
