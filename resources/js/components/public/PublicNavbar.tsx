import { Link, usePage } from '@inertiajs/react';
import { ArrowRight, Menu } from 'lucide-react';
import { useState } from 'react';
import { BrandLogo } from '@/components/brand/BrandLogo';
import { Button } from '@/components/ui/button';
import {
    Sheet,
    SheetContent,
    SheetHeader,
    SheetTitle,
    SheetTrigger,
} from '@/components/ui/sheet';
import { cn } from '@/lib/utils';

const NAV_ITEMS = [
    { label: 'Home', href: '/' },
    { label: 'About', href: '/about' },
    { label: 'Courses', href: '/courses' },
    { label: 'Mentor', href: '/mentor' },
    { label: 'Videos', href: '/videos' },
    { label: 'Contact', href: '/contact' },
] as const;

export function PublicNavbar() {
    const { url } = usePage();
    const [mobileOpen, setMobileOpen] = useState(false);

    const isActive = (href: string): boolean => {
        if (href === '/') {
            return url === '/';
        }

        return url === href || url.startsWith(`${href}/`);
    };

    return (
        <header className="sticky top-0 z-50 w-full border-b border-white/10 bg-[#050609]/85 backdrop-blur-xl">
            <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-4 px-4 sm:h-[72px] sm:px-6 lg:px-8">
                <Link
                    href="/"
                    className="min-w-0 rounded-lg focus:outline-none focus-visible:ring-2 focus-visible:ring-[#00B8F8]"
                >
                    <BrandLogo size="sm" theme="dark" showText showTagline />
                </Link>

                <nav
                    aria-label="Primary navigation"
                    className="hidden items-center gap-1 md:flex"
                >
                    {NAV_ITEMS.map((item) => {
                        const active = isActive(item.href);

                        return (
                            <Link
                                key={item.href}
                                href={item.href}
                                className={cn(
                                    'relative rounded-lg px-3.5 py-2 text-sm font-medium transition-colors',
                                    active
                                        ? 'bg-white/10 font-semibold text-[#00B8F8]'
                                        : 'text-slate-300 hover:bg-white/5 hover:text-white',
                                )}
                            >
                                {item.label}
                                {active && (
                                    <span className="absolute right-3 bottom-0.5 left-3 h-0.5 rounded-full bg-gradient-to-r from-[#00B8F8] to-[#0070F8]" />
                                )}
                            </Link>
                        );
                    })}
                </nav>

                <div className="hidden shrink-0 items-center gap-3 md:flex">
                    <Button
                        asChild
                        className="d2d-gradient-bg d2d-glow-sm h-10 rounded-xl border-0 px-5 font-semibold text-white transition-all hover:opacity-95"
                    >
                        <Link href="/contact">
                            Enquire Now
                            <ArrowRight className="ml-1.5 h-4 w-4" />
                        </Link>
                    </Button>
                </div>

                <div className="shrink-0 md:hidden">
                    <Sheet open={mobileOpen} onOpenChange={setMobileOpen}>
                        <SheetTrigger asChild>
                            <Button
                                variant="outline"
                                size="icon"
                                aria-label="Open navigation menu"
                                aria-expanded={mobileOpen}
                                className="h-10 w-10 rounded-xl border-white/15 bg-[#0e101c] text-white hover:bg-[#151729] hover:text-[#00B8F8]"
                            >
                                <Menu className="h-5 w-5" />
                            </Button>
                        </SheetTrigger>
                        <SheetContent
                            side="right"
                            className="w-[86vw] max-w-xs border-l border-white/10 bg-[#050609] p-5 text-white"
                        >
                            <SheetHeader className="border-b border-white/10 pb-4 text-left">
                                <SheetTitle className="text-left text-white">
                                    <BrandLogo
                                        size="sm"
                                        theme="dark"
                                        showText
                                        showTagline
                                    />
                                </SheetTitle>
                            </SheetHeader>
                            <nav
                                aria-label="Mobile navigation"
                                className="mt-5 flex flex-col gap-1.5"
                            >
                                {NAV_ITEMS.map((item) => {
                                    const active = isActive(item.href);

                                    return (
                                        <Link
                                            key={item.href}
                                            href={item.href}
                                            onClick={() => setMobileOpen(false)}
                                            className={cn(
                                                'rounded-xl px-4 py-3 text-base font-medium transition-colors',
                                                active
                                                    ? 'border border-[#00B8F8]/35 bg-[#151729] font-semibold text-[#00B8F8]'
                                                    : 'text-slate-300 hover:bg-white/5 hover:text-white',
                                            )}
                                        >
                                            {item.label}
                                        </Link>
                                    );
                                })}
                                <div className="mt-4 border-t border-white/10 pt-4">
                                    <Button
                                        asChild
                                        className="d2d-gradient-bg h-11 w-full rounded-xl font-semibold text-white"
                                    >
                                        <Link
                                            href="/contact"
                                            onClick={() => setMobileOpen(false)}
                                        >
                                            Enquire Now
                                            <ArrowRight className="ml-2 h-4 w-4" />
                                        </Link>
                                    </Button>
                                </div>
                            </nav>
                        </SheetContent>
                    </Sheet>
                </div>
            </div>
        </header>
    );
}
