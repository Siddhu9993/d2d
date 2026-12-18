import { Head, Link, router, usePage } from '@inertiajs/react';
import {
    Activity,
    BookOpen,
    ChevronDown,
    ExternalLink,
    FileText,
    HelpCircle,
    Inbox,
    LayoutDashboard,
    LogOut,
    Mail,
    Menu,
    MessageSquareQuote,
    Settings,
    ShieldAlert,
    ShieldCheck,
    UserRound,
    Youtube,
} from 'lucide-react';
import { useState, type PropsWithChildren } from 'react';
import { BrandLogo } from '@/components/brand/BrandLogo';
import { Button } from '@/components/ui/button';
import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuItem,
    DropdownMenuLabel,
    DropdownMenuSeparator,
    DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import {
    Sheet,
    SheetContent,
    SheetHeader,
    SheetTitle,
    SheetTrigger,
} from '@/components/ui/sheet';
import { cn } from '@/lib/utils';

type AdminLayoutProps = PropsWithChildren<{
    title: string;
    heading?: string;
    description?: string;
}>;

const navGroups = [
    {
        heading: 'Workspace',
        items: [
            { label: 'Dashboard', href: '/admin', icon: LayoutDashboard },
            { label: 'Enquiries', href: '/admin/enquiries', icon: Inbox },
            { label: 'Messages', href: '/admin/messages', icon: Mail },
            { label: 'Courses', href: '/admin/courses', icon: BookOpen },
            { label: 'YouTube Videos', href: '/admin/videos', icon: Youtube },
        ],
    },
    {
        heading: 'Brand & Content',
        items: [
            { label: 'Technical Blog', href: '/admin/blog', icon: FileText },
            {
                label: 'Testimonials',
                href: '/admin/testimonials',
                icon: MessageSquareQuote,
            },
            { label: 'FAQs', href: '/admin/faqs', icon: HelpCircle },
            { label: 'Mentor Profile', href: '/admin/mentor', icon: UserRound },
            {
                label: 'Site & SEO Settings',
                href: '/admin/settings',
                icon: Settings,
            },
        ],
    },
    {
        heading: 'Governance',
        items: [
            {
                label: 'Activity Logs',
                href: '/admin/activity-logs',
                icon: Activity,
            },
            {
                label: 'Security & 2FA',
                href: '/admin/security',
                icon: ShieldCheck,
            },
        ],
    },
];

export function AdminLayout({
    title,
    heading,
    description,
    children,
}: AdminLayoutProps) {
    const { auth, url } = usePage().props as {
        auth: {
            admin: {
                id: string;
                name: string;
                email: string;
                role: string;
                two_factor_enabled: boolean;
                last_login_at: string | null;
            } | null;
        };
        url?: string;
    };

    const currentPath =
        typeof window !== 'undefined'
            ? window.location.pathname
            : (url ?? '/admin');
    const [mobileOpen, setMobileOpen] = useState(false);

    const admin = auth.admin;

    const handleLogout = () => {
        router.post('/admin/logout');
    };

    const renderNavContent = (onNavigate?: () => void) => (
        <div className="flex h-full flex-col justify-between overflow-y-auto">
            <div className="space-y-5">
                <div className="border-b border-[#00B8F8]/15 px-4 py-5">
                    <Link
                        href="/admin"
                        onClick={onNavigate}
                        className="inline-flex items-center"
                    >
                        <BrandLogo size="sm" showText showTagline />
                    </Link>
                    <p className="mt-2.5 text-[11px] font-semibold tracking-widest text-[#00B8F8]/80 uppercase">
                        Admin CMS
                    </p>
                </div>

                <nav aria-label="Admin navigation" className="space-y-5 px-3">
                    {navGroups.map((group) => (
                        <div key={group.heading} className="space-y-1">
                            <p className="px-3 pb-1 text-[10px] font-semibold tracking-wider text-slate-500 uppercase">
                                {group.heading}
                            </p>
                            {group.items.map((item) => {
                                const Icon = item.icon;
                                const active =
                                    item.href === '/admin'
                                        ? currentPath === '/admin'
                                        : currentPath.startsWith(item.href);

                                return (
                                    <Link
                                        key={item.href}
                                        href={item.href}
                                        onClick={onNavigate}
                                        className={cn(
                                            'flex items-center gap-3 rounded-xl px-3.5 py-2.5 text-sm font-medium transition-colors',
                                            active
                                                ? 'border border-[#00B8F8]/35 bg-[#0070F8]/15 text-white shadow-[0_0_24px_-10px_rgba(0,184,248,0.55)]'
                                                : 'border border-transparent text-slate-300 hover:border-[#00B8F8]/20 hover:bg-[#1D2340]/70 hover:text-white',
                                        )}
                                    >
                                        <Icon
                                            className={cn(
                                                'h-4 w-4 shrink-0',
                                                active
                                                    ? 'text-[#00B8F8]'
                                                    : 'text-slate-400',
                                            )}
                                        />
                                        <span>{item.label}</span>
                                    </Link>
                                );
                            })}
                        </div>
                    ))}
                </nav>
            </div>

            <div className="mt-6 border-t border-[#00B8F8]/15 p-3">
                <a
                    href="/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-between rounded-xl border border-[#00B8F8]/20 bg-[#1D2340]/50 px-3.5 py-2.5 text-xs font-medium text-slate-300 transition-colors hover:border-[#00B8F8]/40 hover:text-white"
                >
                    <span>Open Public Website</span>
                    <ExternalLink className="h-3.5 w-3.5 text-[#00B8F8]" />
                </a>
            </div>
        </div>
    );

    return (
        <>
            <Head title={`${title} | Dream2Dev Admin`} />
            <div className="min-h-screen overflow-x-hidden bg-[#0D0D1B] text-white">
                <div className="flex min-h-screen">
                    <aside className="hidden w-64 shrink-0 border-r border-[#00B8F8]/20 bg-[#151729] lg:block">
                        {renderNavContent()}
                    </aside>

                    <div className="flex min-w-0 flex-1 flex-col">
                        <header className="sticky top-0 z-30 border-b border-[#00B8F8]/20 bg-[#0D0D1B]/90 backdrop-blur-md">
                            <div className="mx-auto flex max-w-6xl items-center justify-between gap-3 px-4 py-3.5 sm:px-6">
                                <div className="flex min-w-0 items-center gap-3">
                                    <Sheet
                                        open={mobileOpen}
                                        onOpenChange={setMobileOpen}
                                    >
                                        <SheetTrigger asChild>
                                            <Button
                                                type="button"
                                                variant="outline"
                                                size="icon"
                                                aria-label="Open admin menu"
                                                className="border-[#00B8F8]/25 bg-[#151729] text-slate-200 hover:bg-[#1D2340] hover:text-white lg:hidden"
                                            >
                                                <Menu className="h-5 w-5" />
                                            </Button>
                                        </SheetTrigger>
                                        <SheetContent
                                            side="left"
                                            className="w-72 border-[#00B8F8]/20 bg-[#151729] p-0 text-white"
                                        >
                                            <SheetHeader className="sr-only">
                                                <SheetTitle>
                                                    Admin Navigation
                                                </SheetTitle>
                                            </SheetHeader>
                                            {renderNavContent(() =>
                                                setMobileOpen(false),
                                            )}
                                        </SheetContent>
                                    </Sheet>

                                    <div className="min-w-0">
                                        <h1 className="truncate text-base font-semibold text-white sm:text-lg">
                                            {heading ?? title}
                                        </h1>
                                        {description && (
                                            <p className="hidden truncate text-xs text-slate-400 sm:block">
                                                {description}
                                            </p>
                                        )}
                                    </div>
                                </div>

                                <div className="flex shrink-0 items-center gap-2.5 sm:gap-3">
                                    {admin && (
                                        <Link
                                            href="/admin/security"
                                            className={cn(
                                                'hidden items-center gap-1.5 rounded-full border px-2.5 py-1 text-xs font-medium transition-colors sm:inline-flex',
                                                admin.two_factor_enabled
                                                    ? 'border-[#00B8F8]/35 bg-[#0070F8]/15 text-[#00B8F8]'
                                                    : 'border-amber-400/35 bg-amber-500/10 text-amber-200 hover:bg-amber-500/20',
                                            )}
                                        >
                                            {admin.two_factor_enabled ? (
                                                <>
                                                    <ShieldCheck className="h-3.5 w-3.5" />
                                                    <span>2FA Protected</span>
                                                </>
                                            ) : (
                                                <>
                                                    <ShieldAlert className="h-3.5 w-3.5" />
                                                    <span>Enable 2FA</span>
                                                </>
                                            )}
                                        </Link>
                                    )}

                                    {admin && (
                                        <DropdownMenu>
                                            <DropdownMenuTrigger asChild>
                                                <Button
                                                    type="button"
                                                    variant="outline"
                                                    className="h-9 gap-2 border-[#00B8F8]/25 bg-[#151729] px-3 text-left text-slate-200 hover:bg-[#1D2340] hover:text-white"
                                                >
                                                    <span className="flex h-6 w-6 items-center justify-center rounded-full bg-gradient-to-br from-[#00B8F8] to-[#0070F8] text-xs font-bold text-white">
                                                        {admin.name
                                                            .slice(0, 1)
                                                            .toUpperCase()}
                                                    </span>
                                                    <span className="hidden max-w-36 truncate text-xs font-medium sm:inline">
                                                        {admin.name}
                                                    </span>
                                                    <ChevronDown className="h-3.5 w-3.5 text-slate-400" />
                                                </Button>
                                            </DropdownMenuTrigger>
                                            <DropdownMenuContent
                                                align="end"
                                                className="w-60 border-[#00B8F8]/25 bg-[#151729] text-slate-200"
                                            >
                                                <DropdownMenuLabel className="font-normal">
                                                    <div className="flex flex-col space-y-1">
                                                        <p className="truncate text-sm font-medium text-white">
                                                            {admin.name}
                                                        </p>
                                                        <p className="truncate text-xs text-slate-400">
                                                            {admin.email}
                                                        </p>
                                                    </div>
                                                </DropdownMenuLabel>
                                                <DropdownMenuSeparator className="bg-[#00B8F8]/15" />
                                                <DropdownMenuItem
                                                    asChild
                                                    className="cursor-pointer focus:bg-[#1D2340] focus:text-white"
                                                >
                                                    <Link href="/admin/security">
                                                        <ShieldCheck className="mr-2 h-4 w-4 text-[#00B8F8]" />
                                                        Security & 2FA
                                                    </Link>
                                                </DropdownMenuItem>
                                                <DropdownMenuSeparator className="bg-[#00B8F8]/15" />
                                                <DropdownMenuItem
                                                    onSelect={handleLogout}
                                                    className="cursor-pointer text-red-300 focus:bg-red-500/15 focus:text-red-200"
                                                >
                                                    <LogOut className="mr-2 h-4 w-4" />
                                                    Sign Out
                                                </DropdownMenuItem>
                                            </DropdownMenuContent>
                                        </DropdownMenu>
                                    )}
                                </div>
                            </div>
                        </header>

                        <main className="mx-auto w-full max-w-6xl flex-1 px-4 py-6 sm:px-6 sm:py-8">
                            {children}
                        </main>
                    </div>
                </div>
            </div>
        </>
    );
}
